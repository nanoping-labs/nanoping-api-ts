import type { AuthenticationByRequestRequest, Message, NanopingClient } from "./generated.ts";
import type { CallOptions } from "./runtime.ts";

/**
 * Joins the hub server at `hubServerAddress` with the node hosting the API.
 * Resolves once the hub server approved the node. Throws an ApiError with
 * Code.Unauthenticated when the request was rejected, Code.DeadlineExceeded
 * when nobody answered in time and Code.AlreadyExists when the node already is
 * part of a hub.
 */
export async function joinHub(client: NanopingClient, hubServerAddress: string, options?: CallOptions) {
  await client.hubClient.authenticateByRequest({ hubServerAddress }, options);
}

/**
 * Answers the nodes that ask to join the hub server hosted by the node hosting
 * the API. `decide` is called for every request and returns whether the node
 * may join. Runs until `options.signal` aborts or the stream fails.
 */
export async function answerJoinRequests(
  client: NanopingClient,
  decide: (request: AuthenticationByRequestRequest) => boolean | Promise<boolean>,
  options?: CallOptions,
) {
  const stream = client.hubServer.authenticationByRequests(options);
  for await (const request of stream) {
    await stream.send({ requestId: request.requestId, accept: await decide(request) });
  }
}

/**
 * Starts a pipeline and follows the log of the new run from its first line.
 * Yields each log message until the log stream ends, `options.signal` aborts
 * or the loop stops, which closes the stream.
 */
export async function* runPipeline(
  client: NanopingClient,
  nodeId: string,
  pipelineId: string,
  options?: CallOptions,
): AsyncGenerator<Message> {
  const { runId } = await client.pipelines.startPipeline({ nodeId, id: pipelineId }, options);
  const everyLine = { lines: "9223372036854775807" };
  for await (const batch of client.pipelines.openLogStream({ nodeId, runId, options: everyLine }, options)) {
    yield* batch.messages ?? [];
  }
}
