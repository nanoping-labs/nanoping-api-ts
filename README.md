# NanoPing API for TypeScript

A typed client for the REST API of a [NanoPing](https://nanoping.com) node. It
covers every method of the API, with helpers for flows that take more than one
call, such as joining a hub. It has no dependencies and runs in Node.js 22 or
later and in the browser.

This repository is generated from the NanoPing sources on every release, and
its version matches the NanoPing release it was made from. Changes made here
are overwritten by the next release.

## Install

```bash
npm install @nanoping/api
```

## Use

```typescript
import { NanopingClient } from "@nanoping/api";

const client = new NanopingClient({ baseUrl: "http://127.0.0.1:10565" });
```

A failed call throws an `ApiError`, whose `code` says why, such as
`Code.NotFound`.

## Examples

`examples` holds the program the
[HTTP REST guide](https://docs.nanoping.com/api/http-rest) is made from. It
joins a node to a hub and manages pipelines on both. Start the two nodes as the
comment in `examples/main.ts` describes, then run

```bash
npm install
npm run build
node examples/main.ts --client http://127.0.0.1:10565 --server http://127.0.0.1:10566
```

Running TypeScript directly needs Node.js 22.18 or later.

The API is documented at https://docs.nanoping.com/api/reference.
