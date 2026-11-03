// Runs the HTTP REST guide of the NanoPing docs against two nodes.
//
// Start the client node with
//
//   np up --rest-api 127.0.0.1:10565
//
// and the hub server node with `np -c config.yaml up`, where config.yaml is
//
//   node:
//     name: My Server
//   http:
//     address: 127.0.0.1:8769
//   hubServer:
//     authenticationByRequest:
//       timeout: 5m
//   restApi:
//     address: 127.0.0.1:10566
//   pipelines: {}
//
// Then run `node main.ts`.
import { parseArgs } from "node:util";
import { run } from "./guide.ts";

const { values } = parseArgs({
  options: {
    client: { type: "string", default: "http://127.0.0.1:10565" },
    server: { type: "string", default: "http://127.0.0.1:10566" },
    "server-http": { type: "string", default: "http://127.0.0.1:8769" },
  },
});

try {
  await run({ client: values.client, server: values.server, serverHttp: values["server-http"] }, console.log);
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
}
