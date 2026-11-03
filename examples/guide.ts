// The code of the HTTP REST guide in the NanoPing docs. Each step of the guide
// is one function, and run runs them in order.
import {
  ApiError,
  Code,
  NanopingClient,
  answerJoinRequests,
  joinHub,
  type HubNode,
} from "@nanoping/api";
import { pipelineConfig } from "./pipeline_config.ts";

// Addresses of the two nodes the guide uses: a client node that joins the hub,
// and the node hosting the hub server.
export interface Addresses {
  // REST API of the client node, e.g. "http://127.0.0.1:10565".
  client: string;
  // REST API of the hub server node, e.g. "http://127.0.0.1:10566".
  server: string;
  // HTTP address of the hub server node, e.g. "http://127.0.0.1:8769".
  serverHttp: string;
}

type Output = (line: string) => void;

// Names the client node and gives it metadata that other nodes on the hub can
// filter on.
export async function setNodeInformation(client: NanopingClient, out: Output) {
  const { nodeId } = await client.hubClient.getLocalNodeId();

  const { node } = await client.hubClient.setNode({
    nodeId,
    name: "My NanoPing Client",
    metadata: {
      items: {
        type: { stringValue: "my-type" },
        location: { stringValue: "Denmark, Aalborg" },
      },
    },
  });

  out(`Named node ${node?.id} "${node?.name}"`);
}

// Prints the connection state of the client node every time it changes, until
// the signal aborts.
export function watchConnectionState(client: NanopingClient, out: Output, signal: AbortSignal) {
  const states = client.hubClient.streamConnectionState({}, { signal });
  (async () => {
    for await (const { state } of states) {
      out(`Connection state: ${state}`);
    }
  })().catch(() => {});
}

// Accepts every node that asks to join the hub server, until the signal
// aborts.
export async function acceptJoinRequests(server: NanopingClient, signal: AbortSignal) {
  await answerJoinRequests(server, () => true, { signal });
}

// Joins the client node to the hub server. The call waits until the hub server
// accepted or rejected the request. A node that already is part of the hub
// stays so.
export async function joinTheHub(client: NanopingClient, serverHttpAddress: string, out: Output) {
  try {
    await joinHub(client, serverHttpAddress);
    out("Joined the hub");
  } catch (error) {
    if (error instanceof ApiError && error.code === Code.AlreadyExists) {
      out("Already part of the hub");
      return;
    }
    if (error instanceof ApiError && error.code === Code.Unauthenticated) {
      throw new Error("The hub server rejected the node");
    }
    throw error;
  }
}

// Prints the nodes on the hub: all of them, the ones with metadata "type" set
// to "my-type", and the ones running pipelines.
export async function printNodes(client: NanopingClient, out: Output) {
  const all = await client.hubServer.getNodes();
  out("All nodes:");
  for (const node of all.nodes ?? []) {
    out(`  ${node.name}`);
  }

  const myType = await client.hubServer.getNodes({
    metadataFilters: { type: { stringValue: "my-type" } },
  });
  out("Nodes with type my-type:");
  for (const node of myType.nodes ?? []) {
    out(`  ${node.name}`);
  }

  out("Nodes running pipelines:");
  for (const node of await pipelineNodes(client)) {
    out(`  ${node.name}`);
  }
}

// Returns the nodes on the hub that run pipelines.
export async function pipelineNodes(client: NanopingClient): Promise<HubNode[]> {
  const { nodes } = await client.hubServer.getNodes({ serviceFilters: ["PIPELINES"] });
  return nodes ?? [];
}

// Prints an event every time a pipeline on the node is created, updated or
// deleted, until the signal aborts. It returns once the stream is ready, so no
// change made after it returns is missed.
export async function watchPipelines(client: NanopingClient, node: HubNode, out: Output, signal: AbortSignal) {
  const events = client.pipelines.streamPipelines({ nodeId: node.id }, { signal });
  await events.ready;

  (async () => {
    for await (const event of events) {
      if (event.create) {
        out(`  Event on ${node.name}: created "${event.create.pipeline?.name}"`);
      } else if (event.update) {
        out(`  Event on ${node.name}: updated "${event.update.pipeline?.name}"`);
      } else if (event.delete) {
        out(`  Event on ${node.name}: deleted "${event.delete.pipeline?.name}"`);
      }
    }
  })().catch(() => {});
}

// Creates a pipeline on the node, renames it, reads it back and deletes it
// again.
export async function managePipeline(client: NanopingClient, nodeId: string, out: Output) {
  const { pipeline } = await client.pipelines.createPipeline({
    nodeId,
    name: "My First Pipeline",
    jsonConfig: pipelineConfig,
    restartPolicy: { onFailure: { maxRestarts: 3 } },
    defaultLoggingLevel: "DEBUG",
  });
  out(`  Created "${pipeline?.name}"`);

  // An update replaces every setting, so send the current ones along with the
  // new name.
  const updated = await client.pipelines.updatePipeline({
    nodeId,
    id: pipeline?.id,
    name: "My Renamed Pipeline",
    jsonConfig: pipeline?.jsonConfig,
    restartPolicy: pipeline?.restartPolicy,
    startupPolicy: pipeline?.startupPolicy,
    defaultLoggingLevel: pipeline?.defaultLoggingLevel,
    instructionsTimeout: pipeline?.instructionsTimeout,
  });
  out(`  Renamed to "${updated.pipeline?.name}"`);

  const fetched = await client.pipelines.getPipelineById({ nodeId, id: pipeline?.id });
  out(`  Read back "${fetched.pipeline?.name}"`);

  await client.pipelines.deletePipeline({ nodeId, id: pipeline?.id });
  out(`  Deleted "${fetched.pipeline?.name}"`);
}

// Connects to both nodes and runs every step of the guide.
export async function run(addresses: Addresses, out: Output) {
  const client = new NanopingClient({ baseUrl: addresses.client });
  const server = new NanopingClient({ baseUrl: addresses.server });

  const stop = new AbortController();
  try {
    watchConnectionState(client, out, stop.signal);
    await setNodeInformation(client, out);

    acceptJoinRequests(server, stop.signal).catch(() => {});
    await joinTheHub(client, addresses.serverHttp, out);

    await printNodes(client, out);

    for (const node of await pipelineNodes(client)) {
      out(`Managing a pipeline on ${node.name}`);
      await watchPipelines(client, node, out, stop.signal);
      await managePipeline(client, node.id!, out);
    }
  } finally {
    stop.abort();
  }
}
