// The status codes an API error can carry.
export const Code = {
  OK: 0,
  Canceled: 1,
  Unknown: 2,
  InvalidArgument: 3,
  DeadlineExceeded: 4,
  NotFound: 5,
  AlreadyExists: 6,
  PermissionDenied: 7,
  ResourceExhausted: 8,
  FailedPrecondition: 9,
  Aborted: 10,
  OutOfRange: 11,
  Unimplemented: 12,
  Internal: 13,
  Unavailable: 14,
  DataLoss: 15,
  Unauthenticated: 16,
} as const;

export type Code = (typeof Code)[keyof typeof Code];

// A call that failed. `code` says why, and `status` is the HTTP status of the
// response, or 0 when the error arrived on a stream.
export class ApiError extends Error {
  readonly code: number;
  readonly status: number;

  constructor(code: number, message: string, status = 0) {
    super(message);
    this.name = "ApiError";
    this.code = code;
    this.status = status;
  }
}

export interface ClientOptions {
  // Address of the REST API, e.g. "http://127.0.0.1:10565".
  baseUrl: string;
  // Headers sent with every request.
  headers?: Record<string, string>;
  fetch?: typeof fetch;
}

export interface CallOptions {
  signal?: AbortSignal;
}

// One REST binding of a method. `pathParams` pairs each path parameter with
// the request field it is read from, and `body` is "*" for the whole request,
// the name of one request field, or "" for no body.
export interface Route {
  method: string;
  path: string;
  body: string;
  pathParams: [param: string, field: string][];
}

type Request = Record<string, unknown>;

type Status = { code?: number; message?: string };

function isSet(value: unknown): boolean {
  return value !== undefined && value !== null && value !== "";
}

// Maps and lists of messages cannot be sent in a query string.
function needsBody(request: Request, pathFields: Set<string>): boolean {
  return Object.entries(request).some(
    ([field, value]) =>
      !pathFields.has(field) &&
      typeof value === "object" &&
      value !== null &&
      (!Array.isArray(value) || value.some((item) => typeof item === "object")),
  );
}

// Picks the first route whose path parameters are all set, preferring one
// that sends the whole request as the body when the request needs a body.
function selectRoute(routes: Route[], request: Request): Route {
  const usable = routes.filter((route) => route.pathParams.every(([, field]) => isSet(request[field])));
  const withBody = usable.find(
    (route) => route.body === "*" && needsBody(request, new Set(route.pathParams.map(([, field]) => field))),
  );
  return withBody ?? usable[0] ?? routes[0];
}

function appendQuery(query: URLSearchParams, prefix: string, value: unknown) {
  if (value === undefined || value === null) {
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item) => appendQuery(query, prefix, item));
  } else if (typeof value === "object") {
    for (const [key, item] of Object.entries(value)) {
      appendQuery(query, `${prefix}.${key}`, item);
    }
  } else {
    query.append(prefix, String(value));
  }
}

async function errorFromResponse(response: Response): Promise<ApiError> {
  try {
    const status = (await response.json()) as Status;
    return new ApiError(status.code ?? Code.Unknown, status.message ?? response.statusText, response.status);
  } catch {
    return new ApiError(Code.Unknown, response.statusText, response.status);
  }
}

function errorFromStatus(status: Status): ApiError {
  return new ApiError(status.code ?? Code.Unknown, status.message ?? "stream failed");
}

export class Transport {
  private readonly options: ClientOptions;
  private readonly baseUrl: string;
  private readonly fetch: typeof fetch;

  constructor(options: ClientOptions) {
    this.options = options;
    this.baseUrl = options.baseUrl.replace(/\/+$/, "");
    this.fetch = options.fetch ?? globalThis.fetch.bind(globalThis);
  }

  private url(route: Route, request: Request, websocket = false): string {
    const pathFields = new Set(route.pathParams.map(([, field]) => field));
    let path = route.path;
    for (const [param, field] of route.pathParams) {
      path = path.replace(`{${param}}`, encodeURIComponent(String(request[field] ?? "")));
    }

    const query = new URLSearchParams();
    if (route.body !== "*") {
      for (const [field, value] of Object.entries(request)) {
        if (!pathFields.has(field) && field !== route.body) {
          appendQuery(query, field, value);
        }
      }
    }

    const base = websocket ? this.baseUrl.replace(/^http/, "ws") : this.baseUrl;
    const search = query.toString();
    return base + path + (search ? `?${search}` : "");
  }

  private body(route: Route, request: Request): string | undefined {
    if (route.body === "") {
      return undefined;
    }
    if (route.body !== "*") {
      return JSON.stringify(request[route.body] ?? {});
    }
    const pathFields = new Set(route.pathParams.map(([, field]) => field));
    return JSON.stringify(Object.fromEntries(Object.entries(request).filter(([field]) => !pathFields.has(field))));
  }

  private async send(routes: Route[], request: Request, options: CallOptions | undefined, accept: string) {
    const route = selectRoute(routes, request);
    const body = this.body(route, request);
    const response = await this.fetch(this.url(route, request), {
      method: route.method,
      headers: {
        Accept: accept,
        ...(body === undefined ? {} : { "Content-Type": "application/json" }),
        ...this.options.headers,
      },
      body,
      signal: options?.signal,
    });
    if (!response.ok) {
      throw await errorFromResponse(response);
    }
    return response;
  }

  async unary<T>(routes: Route[], request: object, options?: CallOptions): Promise<T> {
    const response = await this.send(routes, request as Request, options, "application/json");
    return (await response.json()) as T;
  }

  async text(routes: Route[], request: object, options?: CallOptions): Promise<string> {
    const response = await this.send(routes, request as Request, options, "text/plain");
    return await response.text();
  }

  serverStream<T>(routes: Route[], request: object, options?: CallOptions): ServerStream<T> {
    return new ServerStream<T>(this.send(routes, request as Request, options, "text/event-stream"));
  }

  bidiStream<Req, Res>(route: Route, options?: CallOptions): BidiStream<Req, Res> {
    return new BidiStream<Req, Res>(this.url(route, {}, true), options);
  }
}

// A stream of server-sent events. It opens right away; `ready` resolves once
// the stream is ready and no later message can be missed, and rejects with an
// ApiError when it could not be opened. Read the messages with `for await`:
// the loop ends when the stream ends and throws an ApiError when it fails.
export class ServerStream<T> implements AsyncIterable<T> {
  readonly ready: Promise<void>;
  private readonly response: Promise<Response>;

  constructor(response: Promise<Response>) {
    this.response = response;
    this.ready = response.then(() => undefined);
    this.ready.catch(() => {});
  }

  async *[Symbol.asyncIterator](): AsyncGenerator<T> {
    const response = await this.response;
    const reader = response.body!.pipeThrough(new TextDecoderStream()).getReader();
    let buffer = "";
    try {
      for (;;) {
        const { value, done } = await reader.read();
        if (done) {
          return;
        }
        buffer += value;
        const events = buffer.split("\n\n");
        buffer = events.pop()!;
        for (const event of events) {
          let name = "";
          let data = "";
          for (const line of event.split("\n")) {
            if (line.startsWith("event: ")) {
              name = line.slice("event: ".length);
            } else if (line.startsWith("data: ")) {
              data += line.slice("data: ".length);
            }
          }
          if (!data) {
            continue;
          }
          if (name === "error") {
            throw errorFromStatus(JSON.parse(data));
          }
          yield JSON.parse(data) as T;
        }
      }
    } finally {
      reader.releaseLock();
      await response.body!.cancel().catch(() => {});
    }
  }
}

// A stream in both directions over a WebSocket. Send requests with `send` and
// read responses with `for await`. The loop ends when the stream closes and
// throws an ApiError when the stream fails.
export class BidiStream<Req, Res> implements AsyncIterable<Res> {
  private readonly socket: WebSocket;
  private readonly opened: Promise<void>;
  private readonly received: Res[] = [];
  private waiting?: () => void;
  private failure?: Error;
  private closed = false;

  constructor(url: string, options?: CallOptions) {
    this.socket = new WebSocket(url);
    this.opened = new Promise((resolve, reject) => {
      this.socket.addEventListener("open", () => resolve(), { once: true });
      this.socket.addEventListener("error", () => reject(new ApiError(Code.Unavailable, "could not open stream")), {
        once: true,
      });
    });
    this.opened.catch(() => {});

    this.socket.addEventListener("message", (event) => {
      const message = JSON.parse(String(event.data)) as { result?: Res; error?: Status };
      if (message.error) {
        this.failure = errorFromStatus(message.error);
      } else if (message.result !== undefined) {
        this.received.push(message.result);
      }
      this.wake();
    });
    this.socket.addEventListener("close", () => {
      this.closed = true;
      this.wake();
    });
    this.socket.addEventListener("error", () => {
      this.failure ??= new ApiError(Code.Unavailable, "stream failed");
      this.wake();
    });
    options?.signal?.addEventListener("abort", () => this.close(), { once: true });
  }

  private wake() {
    this.waiting?.();
    this.waiting = undefined;
  }

  async send(request: Req): Promise<void> {
    await this.opened;
    this.socket.send(JSON.stringify(request));
  }

  close() {
    this.socket.close();
  }

  async *[Symbol.asyncIterator](): AsyncGenerator<Res> {
    try {
      for (;;) {
        const next = this.received.shift();
        if (next !== undefined) {
          yield next;
          continue;
        }
        if (this.failure) {
          throw this.failure;
        }
        if (this.closed) {
          return;
        }
        await new Promise<void>((resolve) => (this.waiting = resolve));
      }
    } finally {
      this.close();
    }
  }
}
