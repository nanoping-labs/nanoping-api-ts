// Generated from the gRPC bridge protos and HTTP rules. Do not edit.

import { type BidiStream, type CallOptions, type ClientOptions, type ServerStream, Transport } from "./runtime.ts";

/**
 * Connection state between a node and its hub server.
 */
export type ConnectionState = "UNAUTHENTICATED" | "DISCONNECTED" | "CONNECTED";

/**
 * Services a node can offer.
 */
export type NodeService = "HUB_SERVER" | "RESOURCES" | "LOGGING" | "PIPELINES";

/**
 * Severity of a log message, from the most verbose to the most severe.
 */
export type Level = "STATE" | "DEBUG" | "INFO" | "WARNING" | "ERROR" | "FATAL";

/**
 * How the value of a metric changes over time.
 */
export type Kind = "GAUGE" | "COUNTER";

/**
 * The role of a node in a network.
 */
export type NodeType = "NODE_TYPE_CLIENT" | "NODE_TYPE_RELAY";

/**
 * Whether the node can run a pipeline configuration.
 */
export type ConfigCompatability = "COMPATIBLE" | "INCOMPATIBLE";

/**
 * Request for authenticateByRequest.
 */
export interface AuthenticateByRequestRequest {
  /**
   * HTTP or HTTPS address of the hub server. Example: `http://127.0.0.1:8769`
   */
  hubServerAddress?: string;
}

/**
 * Response for authenticateByRequest. Empty on success.
 */
export interface AuthenticateByRequestResponse {
}

/**
 * An answer to an authentication by request, sent by the caller.
 */
export interface AuthenticationByRequestAnswer {
  /**
   * Id of the request being answered, as received in the request.
   */
  requestId?: string;
  /**
   * True to accept the request, false to reject it.
   */
  accept?: boolean;
}

/**
 * An authentication by request from a node that wants to authenticate with the hub server.
 */
export interface AuthenticationByRequestRequest {
  /**
   * Information about the node asking to authenticate.
   */
  node?: HubNode;
  /**
   * Id of the request, used when answering it.
   */
  requestId?: string;
}

/**
 * A carrier a node receives every time it joins a new network. Every setting is optional.
 */
export interface DefaultNetworkCarrier {
  /**
   * Address the carrier uses.
   */
  address?: DefaultNetworkCarrierAddress;
  /**
   * Name of the network interface the carrier uses. Example: `eth0`
   */
  interface?: string;
  /**
   * Bandwidth priority of the carrier. Example: `100`
   */
  bandwidthPriority?: number;
}

/**
 * Address of a default network carrier.
 */
export interface DefaultNetworkCarrierAddress {
  /**
   * IP address of the carrier. Example: `192.168.1.20`
   */
  ip?: string;
  /**
   * Port of the carrier. Example: `3425`
   */
  port?: number;
  /**
   * IP address the carrier is reachable at from outside, for example behind NAT. Example: `203.0.113.10`
   */
  externalIp?: string;
}

/**
 * A list of default network carriers.
 */
export interface DefaultNetworkCarriers {
  /**
   * The default network carriers.
   */
  carriers?: DefaultNetworkCarrier[];
}

/**
 * Request for disconnect.
 */
export interface DisconnectRequest {
}

/**
 * Response for disconnect.
 */
export interface DisconnectResponse {
}

/**
 * Request for getDefaultNetworkCarriers.
 */
export interface GetDefaultNetworkCarriersRequest {
  /**
   * Id of the node to read the default network carriers from.
   */
  nodeId?: string;
}

/**
 * Response for getDefaultNetworkCarriers.
 */
export interface GetDefaultNetworkCarriersResponse {
  /**
   * The default network carriers of the node. Empty when none are configured.
   */
  carriers?: DefaultNetworkCarrier[];
}

/**
 * Request for getLocalNodeId.
 */
export interface GetLocalNodeIdRequest {
}

/**
 * Response for getLocalNodeId.
 */
export interface GetLocalNodeIdResponse {
  /**
   * Id of the node hosting the API.
   */
  nodeId?: string;
  /**
   * True if the node holds a sign-in to a hub server. It may still be disconnected from it at the moment.
   */
  isAuthenticated?: boolean;
}

/**
 * Request for getNode.
 */
export interface GetNodeRequest {
  /**
   * Id of the node to get information about, for example the id returned by getLocalNodeId.
   */
  nodeId?: string;
}

/**
 * Response for getNode.
 */
export interface GetNodeResponse {
  /**
   * Information about the node.
   */
  node?: HubNode;
}

/**
 * Filters for listing the nodes of the hub server. All given filters must match for a node to be included.
 */
export interface GetNodesRequest {
  /**
   * Metadata filters keyed by metadata key. A node is included only if it has every key with an equal value of the same type. Leave empty to not filter by metadata.
   */
  metadataFilters?: Record<string, NodeMetadataItem>;
  /**
   * Service filters. A node is included only if it offers every listed service. Leave empty to not filter by service.
   */
  serviceFilters?: NodeService[];
}

/**
 * Response for getNodes.
 */
export interface GetNodesResponse {
  /**
   * The nodes matching the filters.
   */
  nodes?: HubNode[];
}

/**
 * Information about a node.
 */
export interface HubNode {
  /**
   * Unique id of the node.
   */
  id?: string;
  /**
   * Human readable name of the node.
   */
  name?: string;
  /**
   * Whether the node is currently online and connected to the hub server.
   */
  online?: boolean;
  /**
   * Services offered by the node.
   */
  services?: NodeService[];
  /**
   * Metadata of the node.
   */
  metadata?: NodeMetadata;
}

/**
 * User defined key/value metadata attached to a node.
 */
export interface NodeMetadata {
  /**
   * Metadata items keyed by name.
   */
  items?: Record<string, NodeMetadataItem>;
}

/**
 * A single metadata value of a node. Set exactly one of the value fields.
 */
export interface NodeMetadataItem {
  /**
   * Raw bytes value.
   */
  bytesValue?: string;
  /**
   * Text value.
   */
  stringValue?: string;
  /**
   * Signed 64-bit integer value.
   */
  intValue?: string;
  /**
   * Unsigned 64-bit integer value.
   */
  uintValue?: string;
  /**
   * 64-bit floating point value.
   */
  doubleValue?: number;
  /**
   * 32-bit floating point value.
   */
  floatValue?: number;
  /**
   * Boolean value.
   */
  boolValue?: boolean;
}

/**
 * Request for removeNode.
 */
export interface RemoveNodeRequest {
  /**
   * Id of the node to remove.
   */
  nodeId?: string;
}

/**
 * Response for removeNode.
 */
export interface RemoveNodeResponse {
}

/**
 * Request for setDefaultNetworkCarriers.
 */
export interface SetDefaultNetworkCarriersRequest {
  /**
   * Id of the node to set the default network carriers on.
   */
  nodeId?: string;
  /**
   * The new default network carriers, replacing the current ones. Leave unset to remove all default carriers.
   */
  carriers?: DefaultNetworkCarriers;
}

/**
 * Response for setDefaultNetworkCarriers.
 */
export interface SetDefaultNetworkCarriersResponse {
}

/**
 * Request for setNode.
 */
export interface SetNodeRequest {
  /**
   * Id of the node to change.
   */
  nodeId?: string;
  /**
   * New name of the node. Example: `edge-node-1`
   */
  name?: string;
  /**
   * New metadata of the node. Replaces all existing metadata, so leaving it empty removes the metadata.
   */
  metadata?: NodeMetadata;
}

/**
 * Response for setNode.
 */
export interface SetNodeResponse {
  /**
   * The node information after the change.
   */
  node?: HubNode;
}

/**
 * Request for streamConnectionState.
 */
export interface StreamConnectionStateRequest {
}

/**
 * A connection state update.
 */
export interface StreamConnectionStateResponse {
  /**
   * The current connection state.
   */
  state?: ConnectionState;
}

/**
 * The nodes of the hub server when the stream opened.
 */
export interface StreamNodesInitialResponse {
  /**
   * The nodes matching the filters.
   */
  nodes?: HubNode[];
}

/**
 * A message on the streamNodes stream.
 */
export interface StreamNodesResponse {
  /**
   * Sent once as the first message, with the nodes matching the filters when the stream opened.
   */
  initialResponse?: StreamNodesInitialResponse;
  /**
   * Sent for every later change to a node.
   */
  updateResponse?: StreamNodesUpdateResponse;
}

/**
 * A change to a single node. Exactly one field is set, telling what changed.
 */
export interface StreamNodesUpdateResponse {
  /**
   * The node connected to the hub server.
   */
  connectedNode?: HubNode;
  /**
   * The node disconnected from the hub server.
   */
  disconnectedNode?: HubNode;
  /**
   * The node was authenticated with the hub server.
   */
  authenticatedNode?: HubNode;
  /**
   * The node was deauthenticated and removed from the hub server.
   */
  deauthenticatedNode?: HubNode;
  /**
   * The node's metadata changed.
   */
  updatedMetadataNode?: HubNode;
  /**
   * The node's name changed.
   */
  updatedNameNode?: HubNode;
}

/**
 * Selects the node's application log file. Takes no parameters.
 */
export interface DownloadAppLogFileRequest {
}

/**
 * One message of a log file download: either a piece of the file or an error.
 */
export interface DownloadLogFileChunk {
  /**
   * Why the file could not be read, for example because it does not exist. No more chunks follow.
   */
  error?: string;
  /**
   * The next piece of the file.
   */
  fileChunk?: LogFileChunk;
}

/**
 * Downloads one log file from a node.
 */
export interface DownloadLogFileRequest {
  /**
   * ID of the node that holds the log file.
   */
  nodeId?: string;
  /**
   * Download the node's application log.
   */
  appLogFileRequest?: DownloadAppLogFileRequest;
  /**
   * Download the log of a pipeline run.
   */
  pipelineRunLogFileRequest?: DownloadPipelineRunLogFileRequest;
  /**
   * Download the log of a network.
   */
  networkLogFileRequest?: DownloadNetworkLogFileRequest;
  /**
   * Download the log of a network instance.
   */
  networkInstanceLogFileRequest?: DownloadNetworkInstanceLogFileRequest;
}

/**
 * Selects the log file of a network instance.
 */
export interface DownloadNetworkInstanceLogFileRequest {
  /**
   * ID of the network instance. Must not be empty.
   */
  networkInstanceId?: string;
}

/**
 * Selects the log file of a network.
 */
export interface DownloadNetworkLogFileRequest {
  /**
   * ID of the network. Must not be empty.
   */
  networkId?: string;
}

/**
 * Selects the log file of a pipeline run.
 */
export interface DownloadPipelineRunLogFileRequest {
  /**
   * ID of the pipeline run. Must not be empty.
   */
  pipelineRunId?: string;
}

/**
 * A piece of a log file.
 */
export interface LogFileChunk {
  /**
   * Raw file bytes, up to 64 KiB per chunk.
   */
  content?: string;
}

/**
 * A single log entry.
 */
export interface Message {
  /**
   * When the entry was logged.
   */
  timestamp?: string;
  /**
   * Severity of the entry.
   */
  level?: Level;
  /**
   * The log text. Holds the whole raw line when no message could be extracted from it.
   */
  message?: string;
  /**
   * The raw log line when it is valid JSON, so structured fields can be read from it. Empty otherwise.
   */
  data?: string;
}

/**
 * A batch of log entries, oldest first.
 */
export interface Messages {
  /**
   * The log entries.
   */
  messages?: Message[];
}

/**
 * Selects the node's application log. Takes no parameters.
 */
export interface OpenAppLogStreamRequest {
}

/**
 * Opens a stream of log messages from one log on a node.
 */
export interface LoggingOpenLogStreamRequest {
  /**
   * ID of the node whose log to stream.
   */
  nodeId?: string;
  /**
   * Stream options. When unset, only new entries are sent.
   */
  options?: Options;
  /**
   * Stream the node's application log.
   */
  appLogStreamRequest?: OpenAppLogStreamRequest;
  /**
   * Stream the log of a pipeline run.
   */
  pipelineRunLogStreamRequest?: OpenPipelineRunLogStreamRequest;
  /**
   * Stream the log of a network.
   */
  networkLogStreamRequest?: LoggingOpenNetworkLogStreamRequest;
  /**
   * Stream the log of a network instance.
   */
  networkInstanceLogStreamRequest?: LoggingOpenNetworkInstanceLogStreamRequest;
}

/**
 * Selects the log of a network instance.
 */
export interface LoggingOpenNetworkInstanceLogStreamRequest {
  /**
   * ID of the network instance. Must not be empty.
   */
  networkInstanceId?: string;
}

/**
 * Selects the log of a network.
 */
export interface LoggingOpenNetworkLogStreamRequest {
  /**
   * ID of the network. Must not be empty.
   */
  networkId?: string;
}

/**
 * Selects the log of a pipeline run.
 */
export interface OpenPipelineRunLogStreamRequest {
  /**
   * ID of the pipeline run. Must not be empty.
   */
  pipelineRunId?: string;
}

/**
 * Options for opening a log stream.
 */
export interface Options {
  /**
   * The number of entries.
   */
  lines?: string;
}

/**
 * A metric holding a true or false value.
 */
export interface BoolMetric {
  /**
   * The value. Unset when the metric has no value in this sample.
   */
  value?: boolean;
  /**
   * Human-readable description of what the metric measures.
   */
  description?: string;
  /**
   * The unit. Unset when the value has no unit.
   */
  unit?: string;
}

/**
 * A group of related metrics, such as the memory metrics of a node.
 */
export interface Collection {
  /**
   * Path identifying the collection, for example `/system/memory`.
   */
  path?: string;
  /**
   * The metrics in the collection, keyed by metric name.
   */
  metrics?: Record<string, Metric>;
}

/**
 * A metric whose value never changes, such as the CPU architecture.
 */
export interface Constant {
  /**
   * An unsigned integer value.
   */
  uint64?: string;
  /**
   * A signed integer value.
   */
  int64?: string;
  /**
   * A floating-point value.
   */
  float64?: number;
  /**
   * A true or false value.
   */
  boolean?: boolean;
  /**
   * A text value.
   */
  string?: string;
  /**
   * Human-readable description of what the constant describes.
   */
  description?: string;
  /**
   * The unit. Unset when the value has no unit.
   */
  unit?: string;
}

/**
 * A metric holding one value out of a fixed set of named values.
 */
export interface Enum8Metric {
  /**
   * The index. Unset when the metric has no value in this sample.
   */
  value?: number;
  /**
   * Human-readable description of what the metric measures.
   */
  description?: string;
  /**
   * The values the metric can take, keyed by index.
   */
  values?: Record<string, Enum8Metric_EnumValue>;
  /**
   * The unit. Unset when the value has no unit.
   */
  unit?: string;
}

/**
 * A named value the metric can take.
 */
export interface Enum8Metric_EnumValue {
  /**
   * Name of the value.
   */
  name?: string;
  /**
   * The description.
   */
  description?: string;
}

/**
 * A metric holding a 32-bit floating-point value.
 */
export interface Float32Metric {
  /**
   * The value. Unset when the metric has no value in this sample.
   */
  value?: number;
  /**
   * Human-readable description of what the metric measures.
   */
  description?: string;
  /**
   * Whether the value can only increase or can also decrease.
   */
  kind?: Kind;
  /**
   * The unit, for example `bytes` or `percent`. Unset when the value has no unit.
   */
  unit?: string;
  /**
   * The minimum. Unset when there is no known lower bound.
   */
  min?: number;
  /**
   * The maximum. Unset when there is no known upper bound.
   */
  max?: number;
}

/**
 * A metric holding a 64-bit floating-point value.
 */
export interface Float64Metric {
  /**
   * The value. Unset when the metric has no value in this sample.
   */
  value?: number;
  /**
   * Human-readable description of what the metric measures.
   */
  description?: string;
  /**
   * Whether the value can only increase or can also decrease.
   */
  kind?: Kind;
  /**
   * The unit, for example `bytes` or `percent`. Unset when the value has no unit.
   */
  unit?: string;
  /**
   * The minimum. Unset when there is no known lower bound.
   */
  min?: number;
  /**
   * The maximum. Unset when there is no known upper bound.
   */
  max?: number;
}

/**
 * A metric holding a signed 32-bit integer value.
 */
export interface Int32Metric {
  /**
   * The value. Unset when the metric has no value in this sample.
   */
  value?: number;
  /**
   * Human-readable description of what the metric measures.
   */
  description?: string;
  /**
   * Whether the value can only increase or can also decrease.
   */
  kind?: Kind;
  /**
   * The unit, for example `bytes` or `percent`. Unset when the value has no unit.
   */
  unit?: string;
  /**
   * The minimum. Unset when there is no known lower bound.
   */
  min?: number;
  /**
   * The maximum. Unset when there is no known upper bound.
   */
  max?: number;
}

/**
 * A metric holding a signed 64-bit integer value.
 */
export interface Int64Metric {
  /**
   * The value. Unset when the metric has no value in this sample.
   */
  value?: string;
  /**
   * Human-readable description of what the metric measures.
   */
  description?: string;
  /**
   * Whether the value can only increase or can also decrease.
   */
  kind?: Kind;
  /**
   * The unit, for example `bytes` or `percent`. Unset when the value has no unit.
   */
  unit?: string;
  /**
   * The minimum. Unset when there is no known lower bound.
   */
  min?: string;
  /**
   * The maximum. Unset when there is no known upper bound.
   */
  max?: string;
}

/**
 * A single metric. Exactly one of the fields is set, depending on the metric's type.
 */
export interface Metric {
  /**
   * A metric with a fixed value.
   */
  constant?: Constant;
  /**
   * An unsigned 64-bit integer metric.
   */
  uint64?: UInt64Metric;
  /**
   * A signed 64-bit integer metric.
   */
  int64?: Int64Metric;
  /**
   * An unsigned 32-bit integer metric.
   */
  uint32?: UInt32Metric;
  /**
   * A signed 32-bit integer metric.
   */
  int32?: Int32Metric;
  /**
   * A 64-bit floating-point metric.
   */
  float64?: Float64Metric;
  /**
   * A 32-bit floating-point metric.
   */
  float32?: Float32Metric;
  /**
   * A true or false metric.
   */
  boolean?: BoolMetric;
  /**
   * A metric with one of a fixed set of named values.
   */
  enum8?: Enum8Metric;
}

/**
 * A metric holding an unsigned 32-bit integer value.
 */
export interface UInt32Metric {
  /**
   * The value. Unset when the metric has no value in this sample.
   */
  value?: number;
  /**
   * Human-readable description of what the metric measures.
   */
  description?: string;
  /**
   * Whether the value can only increase or can also decrease.
   */
  kind?: Kind;
  /**
   * The unit, for example `bytes` or `percent`. Unset when the value has no unit.
   */
  unit?: string;
  /**
   * The minimum. Unset when there is no known lower bound.
   */
  min?: number;
  /**
   * The maximum. Unset when there is no known upper bound.
   */
  max?: number;
}

/**
 * A metric holding an unsigned 64-bit integer value.
 */
export interface UInt64Metric {
  /**
   * The value. Unset when the metric has no value in this sample.
   */
  value?: string;
  /**
   * Human-readable description of what the metric measures.
   */
  description?: string;
  /**
   * Whether the value can only increase or can also decrease.
   */
  kind?: Kind;
  /**
   * The unit, for example `bytes` or `percent`. Unset when the value has no unit.
   */
  unit?: string;
  /**
   * The minimum. Unset when there is no known lower bound.
   */
  min?: string;
  /**
   * The maximum. Unset when there is no known upper bound.
   */
  max?: string;
}

/**
 * The address of a carrier.
 */
export interface Address {
  /**
   * The IP address. Example: `192.168.1.20`
   */
  ip?: string;
  /**
   * The port. Example: `3425`
   */
  port?: number;
  /**
   * The external IP address of the carrier. Example: `203.0.113.10`
   */
  externalIp?: string;
}

/**
 * A network blueprint.
 */
export interface Blueprint {
  /**
   * The name of the blueprint.
   */
  name?: string;
  /**
   * The template that renders a pipeline configuration. Placeholders such as `{{ .node.ip }}` are filled in with network and node parameters.
   */
  template?: string;
  /**
   * Whether the blueprint is read-only. The built-in blueprints are read-only and cannot be updated or deleted.
   */
  readOnly?: boolean;
}

/**
 * The editable fields of a blueprint.
 */
export interface BlueprintWrite {
  /**
   * The name of the blueprint. Example: `UDP relay`
   */
  name?: string;
  /**
   * The template that renders a pipeline configuration. Placeholders such as `{{ .node.ip }}` are filled in with network and node parameters.
   */
  template?: string;
}

/**
 * A connection a node uses to carry network traffic.
 */
export interface Carrier {
  /**
   * The IP address and port of the carrier.
   */
  address?: Address;
  /**
   * The name of the network interface to use. Example: `eth0`
   */
  interface?: string;
  /**
   * The bandwidth priority of the carrier.
   */
  bandwidthPriority?: number;
}

/**
 * Request to create a blueprint.
 */
export interface CreateBlueprintRequest {
  /**
   * The blueprint to create. Required.
   */
  blueprint?: BlueprintWrite;
}

/**
 * The created blueprint.
 */
export interface CreateBlueprintResponse {
  /**
   * The generated ID of the blueprint.
   */
  id?: string;
  /**
   * The created blueprint.
   */
  blueprint?: Blueprint;
}

/**
 * Request to create a network.
 */
export interface CreateNetworkRequest {
  /**
   * The network to create. Required.
   */
  network?: Network;
}

/**
 * The created network.
 */
export interface CreateNetworkResponse {
  /**
   * The generated ID of the network.
   */
  id?: string;
  /**
   * The created network.
   */
  network?: Network;
}

/**
 * Request to delete a blueprint.
 */
export interface DeleteBlueprintRequest {
  /**
   * The ID of the blueprint to delete.
   */
  id?: string;
}

/**
 * Empty response to a blueprint deletion.
 */
export interface DeleteBlueprintResponse {
}

/**
 * Request to delete a network.
 */
export interface DeleteNetworkRequest {
  /**
   * The ID of the network to delete.
   */
  id?: string;
}

/**
 * Empty response to a network deletion.
 */
export interface DeleteNetworkResponse {
}

/**
 * Request for a single blueprint.
 */
export interface GetBlueprintRequest {
  /**
   * The ID of the blueprint to fetch.
   */
  id?: string;
}

/**
 * A blueprint and its ID.
 */
export interface GetBlueprintResponse {
  /**
   * The ID of the blueprint.
   */
  id?: string;
  /**
   * The blueprint.
   */
  blueprint?: Blueprint;
}

/**
 * Request for all blueprints.
 */
export interface GetBlueprintsRequest {
}

/**
 * All blueprints.
 */
export interface GetBlueprintsResponse {
  /**
   * The blueprints with their IDs.
   */
  blueprints?: GetBlueprintResponse[];
}

/**
 * Request for the network instances on a node.
 */
export interface GetNetworkInstancesRequest {
  /**
   * The ID of the node to fetch network instances from.
   */
  nodeId?: string;
}

/**
 * The network instances on a node.
 */
export interface GetNetworkInstancesResponse {
  /**
   * The network instances of the node.
   */
  networkInstances?: NetworkInstance[];
}

/**
 * Request for the network instance pipelines on a node. Leave a filter unset to not filter on it.
 */
export interface GetNetworkPipelinesRequest {
  /**
   * The ID of the node to fetch network instance pipelines from.
   */
  nodeId?: string;
  /**
   * Only return pipelines belonging to this network ID.
   */
  optionalNetworkId?: string;
  /**
   * Only return pipelines belonging to this network instance ID.
   */
  optionalInstanceId?: string;
  /**
   * Only return pipelines generated from this blueprint ID.
   */
  optionalBlueprintId?: string;
}

/**
 * The matching network instance pipelines.
 */
export interface GetNetworkPipelinesResponse {
  /**
   * The network instance pipelines.
   */
  networkPipelines?: NetworkPipeline[];
}

/**
 * Request for a single network.
 */
export interface GetNetworkRequest {
  /**
   * The ID of the network to fetch.
   */
  id?: string;
}

/**
 * A network and its ID.
 */
export interface GetNetworkResponse {
  /**
   * The ID of the network.
   */
  id?: string;
  /**
   * The network.
   */
  network?: Network;
}

/**
 * Request for all networks.
 */
export interface GetNetworksRequest {
}

/**
 * All networks.
 */
export interface GetNetworksResponse {
  /**
   * The networks with their IDs.
   */
  networks?: GetNetworkResponse[];
}

/**
 * A virtual network connecting nodes through a central relay node.
 */
export interface Network {
  /**
   * The name of the network. Must not be empty. Example: `Office network`
   */
  name?: string;
  /**
   * The IPv4 subnet, in CIDR notation, that node IP addresses are assigned from. Example: `100.65.254.0/24`
   */
  subnetCidr?: string;
  /**
   * The blueprints used to generate the network's pipelines.
   */
  blueprints?: NetworkBlueprints;
  /**
   * Parameters available to the network's blueprints, as a JSON object. May be empty. Example: `{ "raft_timeout": 9000, "loss_emulation_percentage": 1 }`
   */
  parameters?: string;
  /**
   * The node ID of the relay node. On a hub of your own it must be the node that keeps the networks. On the cloud hub it can be any node on the hub, and is empty until one is chosen. Once set, it cannot be cleared.
   */
  relayNodeId?: string;
  /**
   * The nodes in the network, each with its assigned IP address and carriers.
   */
  nodes?: NetworksNode[];
}

/**
 * The blueprint IDs used for each role in a network. A blueprint left unset falls back to the default blueprint for that role configured on the networks node.
 */
export interface NetworkBlueprints {
  /**
   * ID of the blueprint deployed to the relay node.
   */
  relayBlueprint?: string;
  /**
   * ID of the blueprint deployed to the relay node once for every client in the network.
   */
  relayClientBlueprint?: string;
  /**
   * ID of the blueprint deployed to every node in the network.
   */
  clientBlueprint?: string;
}

/**
 * A network's instance on one node.
 */
export interface NetworkInstance {
  /**
   * The ID of the network instance.
   */
  id?: string;
  /**
   * The ID of the network the instance belongs to.
   */
  networkId?: string;
  /**
   * The name of the network the instance belongs to.
   */
  networkName?: string;
  /**
   * The IDs of the pipelines managed by the network instance.
   */
  pipelineIds?: string[];
}

/**
 * A batch of network instance log messages.
 */
export interface NetworkInstanceLogStreamMessages {
  /**
   * The log messages.
   */
  messages?: Message[];
}

/**
 * A batch of network log messages.
 */
export interface NetworkLogStreamMessages {
  /**
   * The log messages.
   */
  messages?: Message[];
}

/**
 * A pipeline generated for a network instance from one of the network's blueprints.
 */
export interface NetworkPipeline {
  /**
   * The ID of this network instance pipeline record. Not the same as `pipeline_id`.
   */
  id?: string;
  /**
   * The ID of the network the pipeline belongs to.
   */
  networkId?: string;
  /**
   * The ID of the network instance the pipeline belongs to.
   */
  instanceId?: string;
  /**
   * The ID of the blueprint the pipeline was generated from.
   */
  blueprintId?: string;
  /**
   * The ID of the pipeline on the node.
   */
  pipelineId?: string;
  /**
   * The name of the pipeline.
   */
  pipelineName?: string;
  /**
   * Whether the pipeline is enabled, meaning it should be running.
   */
  enabled?: boolean;
}

/**
 * A node's membership in a network.
 */
export interface NetworksNode {
  /**
   * The ID of the node.
   */
  nodeId?: string;
  /**
   * The node's IP address in the network. Must be unique within the network and cannot be changed. Example: `100.65.254.2`
   */
  nodeIp?: string;
  /**
   * The carriers the node uses in the network. Each carrier of the relay node needs an `address`; each carrier of a client needs an `address` or an `interface`.
   */
  carriers?: Carrier[];
  /**
   * The node's role, derived from the network's `relay_node_id`. Cannot be changed directly.
   */
  type?: NodeType;
  /**
   * Parameters for this node available to the blueprints, as a JSON object. May be empty.
   */
  parameters?: string;
}

/**
 * Request to stream the log of a network instance.
 */
export interface NetworksOpenNetworkInstanceLogStreamRequest {
  /**
   * The ID of the node the network instance runs on.
   */
  nodeId?: string;
  /**
   * The ID of the network instance whose log to stream.
   */
  networkInstanceId?: string;
  /**
   * Log stream options, such as how many past lines to send first.
   */
  options?: Options;
}

/**
 * Request to stream the log of a network.
 */
export interface NetworksOpenNetworkLogStreamRequest {
  /**
   * The ID of the network whose log to stream.
   */
  networkId?: string;
  /**
   * Log stream options, such as how many past lines to send first.
   */
  options?: Options;
}

/**
 * Sent when a network instance is created.
 */
export interface StreamNetworkInstanceCreateEvent {
  /**
   * The created network instance.
   */
  networkInstance?: NetworkInstance;
}

/**
 * Sent when a network instance is deleted.
 */
export interface StreamNetworkInstanceDeleteEvent {
  /**
   * The deleted network instance.
   */
  networkInstance?: NetworkInstance;
}

/**
 * A change to a network instance.
 */
export interface StreamNetworkInstanceEvent {
  /**
   * A network instance was created.
   */
  create?: StreamNetworkInstanceCreateEvent;
  /**
   * A network instance was updated.
   */
  update?: StreamNetworkInstanceUpdateEvent;
  /**
   * A network instance was deleted.
   */
  delete?: StreamNetworkInstanceDeleteEvent;
}

/**
 * Sent when a network instance or one of its pipelines is updated.
 */
export interface StreamNetworkInstanceUpdateEvent {
  /**
   * The network instance after the update.
   */
  networkInstance?: NetworkInstance;
}

/**
 * Request to stream network instance changes on a node.
 */
export interface StreamNetworkInstancesRequest {
  /**
   * The ID of the node to stream network instances from.
   */
  nodeId?: string;
}

/**
 * Sent when a network instance pipeline is created.
 */
export interface StreamNetworkPipelineCreateEvent {
  /**
   * The created pipeline.
   */
  networkPipeline?: NetworkPipeline;
}

/**
 * Sent when a network instance pipeline is deleted.
 */
export interface StreamNetworkPipelineDeleteEvent {
  /**
   * The deleted pipeline.
   */
  networkPipeline?: NetworkPipeline;
}

/**
 * A change to a network instance pipeline.
 */
export interface StreamNetworkPipelineEvent {
  /**
   * A pipeline was created.
   */
  create?: StreamNetworkPipelineCreateEvent;
  /**
   * A pipeline was updated.
   */
  update?: StreamNetworkPipelineUpdateEvent;
  /**
   * A pipeline was deleted.
   */
  delete?: StreamNetworkPipelineDeleteEvent;
}

/**
 * Sent when a network instance pipeline is updated.
 */
export interface StreamNetworkPipelineUpdateEvent {
  /**
   * The pipeline after the update.
   */
  networkPipeline?: NetworkPipeline;
}

/**
 * Request to stream network instance pipeline changes on a node.
 */
export interface StreamNetworkPipelinesRequest {
  /**
   * The ID of the node to stream network instance pipelines from.
   */
  nodeId?: string;
}

/**
 * Sent when a network is created.
 */
export interface StreamNetworksCreateEvent {
  /**
   * The created network.
   */
  network?: Network;
}

/**
 * Sent when a network is deleted.
 */
export interface StreamNetworksDeleteEvent {
  /**
   * The deleted network.
   */
  network?: Network;
}

/**
 * A change to a network.
 */
export interface StreamNetworksEvent {
  /**
   * A network was created.
   */
  create?: StreamNetworksCreateEvent;
  /**
   * A network was updated.
   */
  update?: StreamNetworksUpdateEvent;
  /**
   * A network was deleted.
   */
  delete?: StreamNetworksDeleteEvent;
}

/**
 * Request to stream network changes.
 */
export interface StreamNetworksRequest {
}

/**
 * Sent when a network is updated.
 */
export interface StreamNetworksUpdateEvent {
  /**
   * The network after the update.
   */
  network?: Network;
}

/**
 * Request to toggle a network instance pipeline. Set exactly one of `optional_pipeline_id` and `optional_instance_pipeline_id`.
 */
export interface ToggleNetworkPipelineRequest {
  /**
   * The ID of the node the pipeline runs on.
   */
  nodeId?: string;
  /**
   * The pipeline's `pipeline_id`.
   */
  optionalPipelineId?: string;
  /**
   * The pipeline's `id`.
   */
  optionalInstancePipelineId?: string;
}

/**
 * Empty response to a pipeline toggle.
 */
export interface ToggleNetworkPipelineResponse {
}

/**
 * Request to update a blueprint.
 */
export interface UpdateBlueprintRequest {
  /**
   * The ID of the blueprint to update.
   */
  id?: string;
  /**
   * The new name and template. Required.
   */
  blueprint?: BlueprintWrite;
}

/**
 * The updated blueprint.
 */
export interface UpdateBlueprintResponse {
  /**
   * The ID of the blueprint.
   */
  id?: string;
  /**
   * The blueprint after the update.
   */
  blueprint?: Blueprint;
}

/**
 * Request to update a network.
 */
export interface UpdateNetworkRequest {
  /**
   * The ID of the network to update.
   */
  id?: string;
  /**
   * The new settings of the network. Required. All fields replace the current values, except `nodes`: leave it empty to keep the nodes unchanged, or list every current node to edit their carriers and parameters.
   */
  network?: Network;
}

/**
 * The updated network.
 */
export interface UpdateNetworkResponse {
  /**
   * The ID of the network.
   */
  id?: string;
  /**
   * The network after the update.
   */
  network?: Network;
}

/**
 * Request to create a pipeline.
 */
export interface CreatePipelineRequest {
  /**
   * ID of the node to create the pipeline on.
   */
  nodeId?: string;
  /**
   * Name of the pipeline. Example: `UDP tunnel`
   */
  name?: string;
  /**
   * The pipeline configuration as a JSON string.
   */
  jsonConfig?: string;
  /**
   * The restart policy of the pipeline. Leave unset to never restart.
   */
  restartPolicy?: RestartPolicy;
  /**
   * The startup policy of the pipeline. Leave unset to start it manually only.
   */
  startupPolicy?: StartupPolicy;
  /**
   * The default logging level.
   */
  defaultLoggingLevel?: Level;
  /**
   * ID of the related node.
   */
  nodeReferenceId?: string;
  /**
   * The timeout in seconds. Must be greater than 0. Example: `30`
   */
  instructionsTimeout?: number;
  /**
   * Zero indexed CPU thread number. Must be lower than the node's thread count.
   */
  cpuPin?: number;
  /**
   * True to run the pinned thread in performance mode.
   */
  performanceMode?: boolean;
}

/**
 * The created pipeline.
 */
export interface CreatePipelineResponse {
  /**
   * The new pipeline, including its generated `id`.
   */
  pipeline?: Pipeline;
}

/**
 * Request to delete a pipeline.
 */
export interface DeletePipelineRequest {
  /**
   * ID of the node that hosts the pipeline.
   */
  nodeId?: string;
  /**
   * ID of the pipeline to delete.
   */
  id?: string;
}

/**
 * Empty response, returned when the pipeline is deleted.
 */
export interface DeletePipelineResponse {
}

/**
 * Request to get a pipeline by its ID.
 */
export interface GetPipelineByIdRequest {
  /**
   * ID of the node that hosts the pipeline.
   */
  nodeId?: string;
  /**
   * ID of the pipeline.
   */
  id?: string;
}

/**
 * The requested pipeline.
 */
export interface GetPipelineByIdResponse {
  /**
   * The pipeline with the given ID.
   */
  pipeline?: Pipeline;
}

/**
 * Request to get a pipeline by its name.
 */
export interface GetPipelineByNameRequest {
  /**
   * ID of the node that hosts the pipeline.
   */
  nodeId?: string;
  /**
   * Exact name of the pipeline. Example: `UDP tunnel`
   */
  name?: string;
}

/**
 * The requested pipeline.
 */
export interface GetPipelineByNameResponse {
  /**
   * The pipeline with the given name.
   */
  pipeline?: Pipeline;
}

/**
 * Request to get the pipeline that a run belongs to.
 */
export interface GetPipelineByRunIdRequest {
  /**
   * ID of the node that hosts the pipeline.
   */
  nodeId?: string;
  /**
   * ID of the run.
   */
  id?: string;
}

/**
 * The pipeline that the run belongs to.
 */
export interface GetPipelineByRunIdResponse {
  /**
   * The pipeline of the given run.
   */
  pipeline?: Pipeline;
}

/**
 * Request to list all pipelines.
 */
export interface GetPipelinesRequest {
  /**
   * ID of the node to list the pipelines of.
   */
  nodeId?: string;
}

/**
 * All pipelines on the node.
 */
export interface GetPipelinesResponse {
  /**
   * The pipelines, in no particular order.
   */
  pipelines?: Pipeline[];
}

/**
 * The value of one KPI defined in the pipeline configuration.
 */
export interface Kpi {
  /**
   * ID of the KPI.
   */
  id?: string;
  /**
   * Path of the KPI field this value was evaluated for, such as `value`.
   */
  field?: string;
  /**
   * The KPI could not be evaluated. Holds the error message.
   */
  error?: string;
  /**
   * The KPI expression evaluated to no value.
   */
  noneValue?: boolean;
  /**
   * A metric the KPI uses could not be resolved. Holds the reason.
   */
  unresolved?: string;
  /**
   * A text value.
   */
  stringValue?: string;
  /**
   * An unsigned 64-bit integer value.
   */
  uint64Value?: string;
  /**
   * A signed 64-bit integer value.
   */
  int64Value?: string;
  /**
   * An unsigned 32-bit integer value.
   */
  uint32Value?: number;
  /**
   * A signed 32-bit integer value.
   */
  int32Value?: number;
  /**
   * A 64-bit floating point value.
   */
  float64Value?: number;
  /**
   * A 32-bit floating point value.
   */
  float32Value?: number;
  /**
   * A boolean value.
   */
  boolValue?: boolean;
  /**
   * An 8-bit enum value, as its number.
   */
  enum8Value?: number;
}

/**
 * The history of one field of a KPI.
 */
export interface KpiFieldHistory {
  /**
   * ID of the KPI.
   */
  id?: string;
  /**
   * Path of the KPI field, such as `expression`. The history of a Value To Text Conditions KPI has the field `condition`, with the index of the first condition that held, or none when none did.
   */
  field?: string;
  /**
   * The numbers the field was evaluated to, per bucket, oldest first. Buckets without any are left out.
   */
  buckets?: KpiHistoryBucket[];
  /**
   * The values that are not numbers, such as text, true or false, none and errors, oldest first. The values of a KPI shown as text are all spans, numbers too.
   */
  spans?: KpiHistorySpan[];
}

/**
 * The KPI history of a pipeline run, split into buckets of time.
 */
export interface KpiHistory {
  /**
   * How long each bucket is, in milliseconds. Buckets start at multiples of it, counted from 1970.
   */
  bucketWidthMs?: string;
  /**
   * How often the KPIs were evaluated, in milliseconds.
   */
  pollIntervalMs?: number;
  /**
   * The history of each KPI field.
   */
  fields?: KpiFieldHistory[];
}

/**
 * The numbers a KPI field was evaluated to within one bucket.
 */
export interface KpiHistoryBucket {
  /**
   * When the bucket starts.
   */
  start?: string;
  /**
   * How many numbers the bucket holds.
   */
  count?: number;
  /**
   * The sum of the numbers, for their average.
   */
  sum?: number;
  /**
   * The lowest number.
   */
  min?: KpiHistoryPoint;
  /**
   * The highest number.
   */
  max?: KpiHistoryPoint;
  /**
   * The first number.
   */
  first?: KpiHistoryPoint;
  /**
   * The last number.
   */
  last?: KpiHistoryPoint;
}

/**
 * A number a KPI field was evaluated to.
 */
export interface KpiHistoryPoint {
  /**
   * When it was evaluated.
   */
  time?: string;
  /**
   * The number.
   */
  value?: number;
}

/**
 * A stretch of time over which a KPI field was evaluated to values other than numbers, or to the values of a KPI shown as text.
 */
export interface KpiHistorySpan {
  /**
   * When the span starts.
   */
  start?: string;
  /**
   * When the last value of the span stopped holding, one poll interval after it was evaluated.
   */
  end?: string;
  /**
   * The value over the whole span, when it did not change. Its id and field are left empty.
   */
  value?: Kpi;
  /**
   * When the value changed within the span: how many times each value was evaluated, in the order they first came up.
   */
  counts?: KpiHistoryValueCount[];
  /**
   * How many times the value changed within the span.
   */
  changes?: number;
}

/**
 * How many times a KPI field was evaluated to a value within a span.
 */
export interface KpiHistoryValueCount {
  /**
   * The value. Its id and field are left empty.
   */
  value?: Kpi;
  /**
   * How many times it was evaluated.
   */
  count?: number;
}

/**
 * A batch of log messages from a pipeline run.
 */
export interface LogStreamMessages {
  /**
   * The log messages.
   */
  messages?: Message[];
}

/**
 * Request to stream the logs of a pipeline run.
 */
export interface PipelineOpenLogStreamRequest {
  /**
   * ID of the node that hosts the run.
   */
  nodeId?: string;
  /**
   * ID of the run to stream logs from.
   */
  runId?: string;
  /**
   * Stream options, such as how many past lines to send first. Leave unset to receive only new messages.
   */
  options?: Options;
}

/**
 * Request to stream the telemetry of a pipeline run.
 */
export interface OpenTelemetryStreamRequest {
  /**
   * ID of the node that hosts the run.
   */
  nodeId?: string;
  /**
   * ID of the run to stream telemetry from.
   */
  runId?: string;
  /**
   * Send the KPIs the node has recorded for the run before the live telemetry, split into buckets of time. The node keeps them for 24 hours by default, or as long as `pipelines.kpiHistoryRetentionMinutes` says. A run that has stopped only has its history sent.
   */
  includeKpiHistory?: boolean;
  /**
   * From when to send the KPI history. Unset starts with the oldest the node keeps.
   */
  kpiHistoryStart?: string;
  /**
   * Until when to send the KPI history. Unset goes on to the latest.
   */
  kpiHistoryEnd?: string;
  /**
   * The most buckets to split the KPI history into. 0 uses the default of 600, and more than 10000 are not sent.
   */
  kpiHistoryMaxBuckets?: number;
}

/**
 * A pipeline is an executable composition of network components.
 */
export interface Pipeline {
  /**
   * ID of the pipeline.
   */
  id?: string;
  /**
   * Name of the pipeline.
   */
  name?: string;
  /**
   * Whether the pipeline is started.
   */
  started?: boolean;
  /**
   * ID of the current run.
   */
  currentRun?: string;
  /**
   * The pipeline configuration as a pretty-printed JSON string.
   */
  jsonConfig?: string;
  /**
   * Whether the node can run the configuration. Read-only.
   */
  configCompatability?: ConfigCompatability;
  /**
   * The restart policy of the pipeline.
   */
  restartPolicy?: RestartPolicy;
  /**
   * The startup policy of the pipeline.
   */
  startupPolicy?: StartupPolicy;
  /**
   * The default logging level of the pipeline.
   */
  defaultLoggingLevel?: Level;
  /**
   * ID of the related node.
   */
  nodeReferenceId?: string;
  /**
   * Time in seconds before a pipeline instruction is considered timed out.
   */
  instructionsTimeout?: number;
  /**
   * Zero indexed CPU thread number.
   */
  cpuPin?: number;
  /**
   * Whether the pinned CPU thread runs in performance mode.
   */
  performanceMode?: boolean;
}

/**
 * Decides whether a pipeline is restarted when its run ends. Unset means never.
 */
export interface RestartPolicy {
  /**
   * Never restart the pipeline.
   */
  never?: RestartPolicyNever;
  /**
   * Restart the pipeline each time its run ends.
   */
  always?: RestartPolicyAlways;
  /**
   * Restart the pipeline only when its run fails.
   */
  onFailure?: RestartPolicyOnFailure;
}

/**
 * Restart the pipeline each time its run ends.
 */
export interface RestartPolicyAlways {
  /**
   * Maximum number of restarts. 0 means restart without limit.
   */
  maxRestarts?: number;
}

/**
 * Never restart the pipeline when its run ends.
 */
export interface RestartPolicyNever {
}

/**
 * Restart the pipeline only when its run fails unexpectedly with a non-zero exit code.
 */
export interface RestartPolicyOnFailure {
  /**
   * Maximum number of restarts. 0 means restart without limit.
   */
  maxRestarts?: number;
}

/**
 * Request to start a pipeline.
 */
export interface StartPipelineRequest {
  /**
   * ID of the node that hosts the pipeline.
   */
  nodeId?: string;
  /**
   * ID of the pipeline.
   */
  id?: string;
  /**
   * Exact name of the pipeline. Fails if more than one pipeline has this name. Example: `UDP tunnel`
   */
  name?: string;
}

/**
 * The run created by starting the pipeline.
 */
export interface StartPipelineResponse {
  /**
   * ID of the new run.
   */
  runId?: string;
}

/**
 * Decides whether a pipeline starts by itself when the node's application starts. Unset means manual.
 */
export interface StartupPolicy {
  /**
   * Only start the pipeline when asked to.
   */
  manual?: StartupPolicyManual;
  /**
   * Start the pipeline automatically when the application starts.
   */
  auto?: StartupPolicyAuto;
}

/**
 * Start the pipeline automatically when the application starts.
 */
export interface StartupPolicyAuto {
}

/**
 * Do not start the pipeline automatically when the application starts.
 */
export interface StartupPolicyManual {
}

/**
 * Request to stop a pipeline.
 */
export interface StopPipelineRequest {
  /**
   * ID of the node that hosts the pipeline.
   */
  nodeId?: string;
  /**
   * ID of the pipeline.
   */
  id?: string;
  /**
   * Exact name of the pipeline. Fails if more than one pipeline has this name. Example: `UDP tunnel`
   */
  name?: string;
  /**
   * ID of the pipeline's current run.
   */
  runId?: string;
}

/**
 * Empty response, returned when the stop is requested.
 */
export interface StopPipelineResponse {
}

/**
 * A pipeline was created.
 */
export interface StreamPipelinesCreateEvent {
  /**
   * The created pipeline.
   */
  pipeline?: Pipeline;
}

/**
 * A pipeline was deleted.
 */
export interface StreamPipelinesDeleteEvent {
  /**
   * The deleted pipeline, as it was before deletion.
   */
  pipeline?: Pipeline;
}

/**
 * A single change to a pipeline.
 */
export interface StreamPipelinesEvent {
  /**
   * Sent when a pipeline is created.
   */
  create?: StreamPipelinesCreateEvent;
  /**
   * Sent when a pipeline is changed, started or stopped.
   */
  update?: StreamPipelinesUpdateEvent;
  /**
   * Sent when a pipeline is deleted.
   */
  delete?: StreamPipelinesDeleteEvent;
}

/**
 * Request to stream pipeline changes.
 */
export interface StreamPipelinesRequest {
  /**
   * ID of the node to stream pipeline changes from.
   */
  nodeId?: string;
}

/**
 * A pipeline was changed, started or stopped.
 */
export interface StreamPipelinesUpdateEvent {
  /**
   * The pipeline after the change.
   */
  pipeline?: Pipeline;
}

/**
 * One telemetry sample of a pipeline run.
 */
export interface TelemetrySample {
  /**
   * The metrics of the run.
   */
  metricCollections?: Collection[];
  /**
   * The KPI values of the run.
   */
  kpis?: Kpi[];
  /**
   * When the sample was taken.
   */
  timestamp?: string;
  /**
   * A part of the KPI history of the run, when it was asked for. The history is sent in parts before the live samples, in samples with no metrics, KPIs or timestamp. A field can be split over parts, and its buckets and spans then carry on in the next part. The live samples leave out the KPIs the history already holds.
   */
  kpiHistory?: KpiHistory;
  /**
   * Set on the last part of the KPI history. Live samples follow it. Sent with an empty history when the run has none.
   */
  kpiHistoryComplete?: boolean;
}

/**
 * Request to update a pipeline. All settings are replaced, so send the full set of values you want to keep.
 */
export interface UpdatePipelineRequest {
  /**
   * ID of the node that hosts the pipeline.
   */
  nodeId?: string;
  /**
   * ID of the pipeline to update.
   */
  id?: string;
  /**
   * New name of the pipeline. Example: `UDP tunnel`
   */
  name?: string;
  /**
   * New pipeline configuration as a JSON string.
   */
  jsonConfig?: string;
  /**
   * New restart policy of the pipeline. Unset means never restart.
   */
  restartPolicy?: RestartPolicy;
  /**
   * New startup policy of the pipeline. Unset means start manually only.
   */
  startupPolicy?: StartupPolicy;
  /**
   * New default logging level of the pipeline. Unset means `STATE`, not the `INFO` default used on create.
   */
  defaultLoggingLevel?: Level;
  /**
   * New time in seconds before a pipeline instruction is considered timed out. Must be greater than 0. Example: `30`
   */
  instructionsTimeout?: number;
  /**
   * Zero indexed CPU thread number. Must be lower than the node's thread count.
   */
  cpuPin?: number;
  /**
   * True to run the pinned thread in performance mode.
   */
  performanceMode?: boolean;
  /**
   * ID of the related node.
   */
  nodeReferenceId?: string;
  /**
   * If true and the pipeline is running, the pipeline is restarted when the new configuration cannot be applied to the current run. The call then returns once the new run is running.
   */
  forceRestart?: boolean;
}

/**
 * The updated pipeline.
 */
export interface UpdatePipelineResponse {
  /**
   * The pipeline after the update.
   */
  pipeline?: Pipeline;
}

/**
 * Traffic between two endpoints on one interface, tracked in both directions. A flow is dropped once it closes or has been idle for a while.
 */
export interface Flow {
  /**
   * Name of the interface the flow was captured on.
   */
  interface?: string;
  /**
   * `TCP`, `UDP`, `ICMP`, or the IP protocol number for any other protocol.
   */
  protocol?: string;
  /**
   * IP address of the side that opened the flow, as far as the node can tell.
   */
  sourceIp?: string;
  /**
   * Port on the source side. Zero for protocols without ports.
   */
  sourcePort?: number;
  /**
   * IP address of the side the flow was opened towards.
   */
  destinationIp?: string;
  /**
   * Port on the destination side. Zero for protocols without ports.
   */
  destinationPort?: number;
  /**
   * Total bytes sent from source to destination.
   */
  sentBytes?: string;
  /**
   * Total packets sent from source to destination.
   */
  sentPackets?: string;
  /**
   * Total bytes sent from destination to source.
   */
  receivedBytes?: string;
  /**
   * Total packets sent from destination to source.
   */
  receivedPackets?: string;
  /**
   * Current throughput over both directions, in bits per second.
   */
  bitsPerSecond?: string;
  /**
   * When the first packet of the flow was captured.
   */
  firstSeen?: string;
  /**
   * When the latest packet of the flow was captured.
   */
  lastSeen?: string;
}

/**
 * The network flows of a node at one point in time.
 */
export interface FlowsSample {
  /**
   * When the snapshot was taken.
   */
  timestamp?: string;
  /**
   * Every flow the node currently tracks. Empty when none have been captured.
   */
  flows?: Flow[];
}

/**
 * The resource metrics of a node at one point in time.
 */
export interface MetricsSample {
  /**
   * When the sample was taken.
   */
  timestamp?: string;
  /**
   * The metrics, grouped into collections such as `/system/memory` and `/system/disk`.
   */
  collections?: Collection[];
}

/**
 * Opens a stream of network flow snapshots.
 */
export interface OpenFlowsStreamRequest {
  /**
   * ID of the node to read flows from.
   */
  nodeId?: string;
}

/**
 * Opens a stream of resource metrics.
 */
export interface OpenMetricsStreamRequest {
  /**
   * ID of the node to read metrics from.
   */
  nodeId?: string;
}

/**
 * A blueprint is a template that generates the pipeline configuration a node runs in a network. It uses [Go template syntax](https://pkg.go.dev/text/template), and placeholders such as the node's IP address and carriers are filled in for each node. Every network uses three blueprints: one for the relay node, one the relay runs for every client, and one for every client node. The built-in blueprints are read-only; create your own to change how networks carry traffic. Blueprints are kept by the hub's network service, which keeps its networks, and calls wait until it is connected.
 */
export class BlueprintsClient {
  private readonly transport: Transport;

  constructor(transport: Transport) {
    this.transport = transport;
  }

  /**
   * Get a single blueprint.
   */
  getBlueprint(request: GetBlueprintRequest = {}, options?: CallOptions): Promise<GetBlueprintResponse> {
    return this.transport.unary<GetBlueprintResponse>([{ method: "GET", path: "/v1/blueprints/{id}", body: "", pathParams: [["id", "id"]] }], request, options);
  }

  /**
   * Get all blueprints, including the built-in read-only ones.
   */
  getBlueprints(request: GetBlueprintsRequest = {}, options?: CallOptions): Promise<GetBlueprintsResponse> {
    return this.transport.unary<GetBlueprintsResponse>([{ method: "GET", path: "/v1/blueprints", body: "", pathParams: [] }], request, options);
  }

  /**
   * Create a blueprint and return it.
   */
  createBlueprint(request: CreateBlueprintRequest = {}, options?: CallOptions): Promise<CreateBlueprintResponse> {
    return this.transport.unary<CreateBlueprintResponse>([{ method: "POST", path: "/v1/blueprints", body: "blueprint", pathParams: [] }], request, options);
  }

  /**
   * Replace a blueprint and return the updated blueprint. Networks using the blueprint have their pipelines regenerated. Fails with a permission error for read-only blueprints.
   */
  updateBlueprint(request: UpdateBlueprintRequest = {}, options?: CallOptions): Promise<UpdateBlueprintResponse> {
    return this.transport.unary<UpdateBlueprintResponse>([{ method: "PUT", path: "/v1/blueprints/{id}", body: "blueprint", pathParams: [["id", "id"]] }], request, options);
  }

  /**
   * Delete a blueprint. Fails with a permission error for read-only blueprints.
   */
  deleteBlueprint(request: DeleteBlueprintRequest = {}, options?: CallOptions): Promise<DeleteBlueprintResponse> {
    return this.transport.unary<DeleteBlueprintResponse>([{ method: "DELETE", path: "/v1/blueprints/{id}", body: "", pathParams: [["id", "id"]] }], request, options);
  }
}

/**
 * Settings stored in the configuration of a node. Use this service to read and change them on any node, such as the carriers a node uses by default when it joins a network.
 */
export class ConfigServiceClient {
  private readonly transport: Transport;

  constructor(transport: Transport) {
    this.transport = transport;
  }

  /**
   * Get the default network carriers of a node. These are the carriers the node receives every time it joins a new network. Returns an empty list when none are configured.
   */
  getDefaultNetworkCarriers(request: GetDefaultNetworkCarriersRequest = {}, options?: CallOptions): Promise<GetDefaultNetworkCarriersResponse> {
    return this.transport.unary<GetDefaultNetworkCarriersResponse>([{ method: "GET", path: "/v1/nodes/{node_id}/default-network-carriers", body: "", pathParams: [["node_id", "nodeId"]] }], request, options);
  }

  /**
   * Replace the default network carriers of a node. The new carriers apply to networks the node joins afterwards.
   */
  setDefaultNetworkCarriers(request: SetDefaultNetworkCarriersRequest = {}, options?: CallOptions): Promise<SetDefaultNetworkCarriersResponse> {
    return this.transport.unary<SetDefaultNetworkCarriersResponse>([{ method: "PUT", path: "/v1/nodes/{node_id}/default-network-carriers", body: "carriers", pathParams: [["node_id", "nodeId"]] }], request, options);
  }
}

/**
 * The hub client is the part of every node that connects it to a hub server, the control plane that lets connected nodes find and manage each other. Use this service to sign the node hosting the API in to a hub server, disconnect it, follow its connection state, and read or change the details of nodes.
 */
export class HubClientServiceClient {
  private readonly transport: Transport;

  constructor(transport: Transport) {
    this.transport = transport;
  }

  /**
   * Get the ID of the node hosting the API, and whether it is authenticated with a hub server.
   */
  getLocalNodeId(request: GetLocalNodeIdRequest = {}, options?: CallOptions): Promise<GetLocalNodeIdResponse> {
    return this.transport.unary<GetLocalNodeIdResponse>([{ method: "GET", path: "/v1/hub-client/local-node-id", body: "", pathParams: [] }], request, options);
  }

  /**
   * Get the details of a node. Fails with Unavailable when the node cannot be reached.
   */
  getNode(request: GetNodeRequest = {}, options?: CallOptions): Promise<GetNodeResponse> {
    return this.transport.unary<GetNodeResponse>([{ method: "GET", path: "/v1/nodes/{node_id}", body: "", pathParams: [["node_id", "nodeId"]] }], request, options);
  }

  /**
   * Change the details of a node, replacing the current values. Fails with PermissionDenied when the node's configuration comes from a config file.
   */
  setNode(request: SetNodeRequest = {}, options?: CallOptions): Promise<SetNodeResponse> {
    return this.transport.unary<SetNodeResponse>([{ method: "PUT", path: "/v1/nodes/{node_id}", body: "*", pathParams: [["node_id", "nodeId"]] }], request, options);
  }

  /**
   * Ask a hub server to authenticate the node hosting the API, and wait for the hub server to accept or reject the request. On success the node stays authenticated, also after a restart. Fails with AlreadyExists if the node is already authenticated, Unauthenticated if the request was rejected, DeadlineExceeded if the hub server did not answer in time, Unavailable if the hub server could not be reached, and NotFound if the hub server does not accept authentication by request.
   */
  authenticateByRequest(request: AuthenticateByRequestRequest = {}, options?: CallOptions): Promise<AuthenticateByRequestResponse> {
    return this.transport.unary<AuthenticateByRequestResponse>([{ method: "POST", path: "/v1/hub-client/authenticate-by-request", body: "*", pathParams: [] }], request, options);
  }

  /**
   * Disconnect the node hosting the API from its hub server. The node always leaves, even if the hub server could not remove it from its list of nodes.
   */
  disconnect(request: DisconnectRequest = {}, options?: CallOptions): Promise<DisconnectResponse> {
    return this.transport.unary<DisconnectResponse>([{ method: "POST", path: "/v1/hub-client/disconnect", body: "*", pathParams: [] }], request, options);
  }

  /**
   * Stream the connection state between the node hosting the API and its hub server. The current state is sent first, then a new message every time the state changes. The stream stays open until the caller closes it.
   */
  streamConnectionState(request: StreamConnectionStateRequest = {}, options?: CallOptions): ServerStream<StreamConnectionStateResponse> {
    return this.transport.serverStream<StreamConnectionStateResponse>([{ method: "GET", path: "/v1/streams/hub-client/connection-state", body: "", pathParams: [] }], request, options);
  }
}

/**
 * A hub server is the control plane of a NanoPing setup: nodes authenticate with it, and every node on the same hub can find and manage the others. Use this service to list the nodes on the hub, follow them as they come and go, remove nodes, and approve or reject nodes that ask to join. The node hosting the API must host the hub server or be authenticated with one, otherwise calls fail with FailedPrecondition.
 */
export class HubServerServiceClient {
  private readonly transport: Transport;

  constructor(transport: Transport) {
    this.transport = transport;
  }

  /**
   * Get the nodes authenticated with the hub server, optionally filtered.
   */
  getNodes(request: GetNodesRequest = {}, options?: CallOptions): Promise<GetNodesResponse> {
    return this.transport.unary<GetNodesResponse>([{ method: "GET", path: "/v1/nodes", body: "", pathParams: [] }, { method: "POST", path: "/v1/nodes/search", body: "*", pathParams: [] }], request, options);
  }

  /**
   * Remove a node from the hub server. This disconnects the node from the hub server and removes it from its networks.
   */
  removeNode(request: RemoveNodeRequest = {}, options?: CallOptions): Promise<RemoveNodeResponse> {
    return this.transport.unary<RemoveNodeResponse>([{ method: "DELETE", path: "/v1/nodes/{node_id}", body: "", pathParams: [["node_id", "nodeId"]] }], request, options);
  }

  /**
   * Stream the nodes authenticated with the hub server. The matching nodes are sent first, followed by an update every time a node is authenticated, deauthenticated, connects, disconnects or changes its details. Updates are not filtered. The stream stays open until the caller closes it.
   */
  streamNodes(request: GetNodesRequest = {}, options?: CallOptions): ServerStream<StreamNodesResponse> {
    return this.transport.serverStream<StreamNodesResponse>([{ method: "GET", path: "/v1/streams/nodes", body: "", pathParams: [] }, { method: "POST", path: "/v1/streams/nodes", body: "*", pathParams: [] }], request, options);
  }

  /**
   * Receive the authentication requests sent to the hub server on the node hosting the API, and accept or reject each one. Nothing is sent when the stream opens. A request is sent each time a node asks to authenticate, and the caller answers it by sending an answer for that request.
   */
  authenticationByRequests(options?: CallOptions): BidiStream<AuthenticationByRequestAnswer, AuthenticationByRequestRequest> {
    return this.transport.bidiStream<AuthenticationByRequestAnswer, AuthenticationByRequestRequest>([{ method: "POST", path: "/v1/streams/hub-server/authentication-requests", body: "*", pathParams: [] }][0], options);
  }
}

/**
 * Every node keeps logs: its application log, and a log for each pipeline run, network and network instance. Use this service to follow a log live or to download a complete log file, from any node.
 */
export class LoggingServiceClient {
  private readonly transport: Transport;

  constructor(transport: Transport) {
    this.transport = transport;
  }

  /**
   * Stream the log messages of one log on a node. The requested number of past entries is sent first, then new entries as they are written. Fails with an invalid argument error when the node is invalid or no log is chosen, and ends with an error when the log cannot be read or the node loses its connection.
   */
  openLogStream(request: LoggingOpenLogStreamRequest = {}, options?: CallOptions): ServerStream<Messages> {
    return this.transport.serverStream<Messages>([{ method: "POST", path: "/v1/streams/nodes/{node_id}/logs", body: "*", pathParams: [["node_id", "nodeId"]] }], request, options);
  }

  /**
   * Download one complete log file from a node as a series of chunks. Join the chunks in order to get the file. The stream ends when the whole file has been sent, or after an error chunk when the file could not be read.
   */
  downloadLogFile(request: DownloadLogFileRequest = {}, options?: CallOptions): Promise<string> {
    return this.transport.text([{ method: "GET", path: "/v1/nodes/{node_id}/log-file", body: "", pathParams: [["node_id", "nodeId"]] }], request, options);
  }
}

/**
 * A network instance is a network's presence on one node: the pipelines generated for that node from the network's blueprints. Instances are created, updated and removed automatically when their network changes, so they cannot be managed directly. Use this service to see which networks a node takes part in, follow its network pipelines, turn them on or off, and read their logs. The node needs pipelines enabled.
 */
export class NetworkInstancesClient {
  private readonly transport: Transport;

  constructor(transport: Transport) {
    this.transport = transport;
  }

  /**
   * Get all network instances on a node, each with its pipelines.
   */
  getNetworkInstances(request: GetNetworkInstancesRequest = {}, options?: CallOptions): Promise<GetNetworkInstancesResponse> {
    return this.transport.unary<GetNetworkInstancesResponse>([{ method: "GET", path: "/v1/nodes/{node_id}/network-instances", body: "", pathParams: [["node_id", "nodeId"]] }], request, options);
  }

  /**
   * Stream changes to the network instances on a node. Nothing is sent when the stream opens; an event is sent each time an instance is created, updated or deleted, and an update is also sent when one of its pipelines changes. The stream ends if the connection to the node is lost.
   */
  streamNetworkInstances(request: StreamNetworkInstancesRequest = {}, options?: CallOptions): ServerStream<StreamNetworkInstanceEvent> {
    return this.transport.serverStream<StreamNetworkInstanceEvent>([{ method: "GET", path: "/v1/streams/nodes/{node_id}/network-instances", body: "", pathParams: [["node_id", "nodeId"]] }], request, options);
  }

  /**
   * Get the network instance pipelines on a node, optionally filtered. A pipeline must match every filter that is set.
   */
  getNetworkPipelines(request: GetNetworkPipelinesRequest = {}, options?: CallOptions): Promise<GetNetworkPipelinesResponse> {
    return this.transport.unary<GetNetworkPipelinesResponse>([{ method: "GET", path: "/v1/nodes/{node_id}/network-pipelines", body: "", pathParams: [["node_id", "nodeId"]] }], request, options);
  }

  /**
   * Stream changes to the network instance pipelines on a node. Nothing is sent when the stream opens; an event is sent each time a pipeline is created, updated or deleted. The stream ends if the connection to the node is lost.
   */
  streamNetworkPipelines(request: StreamNetworkPipelinesRequest = {}, options?: CallOptions): ServerStream<StreamNetworkPipelineEvent> {
    return this.transport.serverStream<StreamNetworkPipelineEvent>([{ method: "GET", path: "/v1/streams/nodes/{node_id}/network-pipelines", body: "", pathParams: [["node_id", "nodeId"]] }], request, options);
  }

  /**
   * Enable or disable a network instance pipeline on a node, which starts or stops the pipeline. Each call flips the current state. Fails with a not found error if no matching pipeline exists.
   */
  toggleNetworkPipeline(request: ToggleNetworkPipelineRequest = {}, options?: CallOptions): Promise<ToggleNetworkPipelineResponse> {
    return this.transport.unary<ToggleNetworkPipelineResponse>([{ method: "POST", path: "/v1/nodes/{node_id}/network-pipelines/toggle", body: "*", pathParams: [["node_id", "nodeId"]] }], request, options);
  }

  /**
   * Stream the log messages of a network instance on a node. The requested number of past lines is sent first, then new messages as they are logged, until the connection to the node is lost.
   */
  openLogStream(request: NetworksOpenNetworkInstanceLogStreamRequest = {}, options?: CallOptions): ServerStream<NetworkInstanceLogStreamMessages> {
    return this.transport.serverStream<NetworkInstanceLogStreamMessages>([{ method: "GET", path: "/v1/streams/nodes/{node_id}/network-instances/{network_instance_id}/logs", body: "", pathParams: [["node_id", "nodeId"], ["network_instance_id", "networkInstanceId"]] }], request, options);
  }
}

/**
 * A network is a virtual network that connects nodes as if they shared a local network, giving each node its own IP address. All traffic flows through a central relay node. When a network is created or changed, the pipelines each node needs are generated from the network's blueprints and deployed automatically. Use this service to create and change networks and to follow their changes and logs. Networks are kept by the hub's network service: on the cloud hub its own, under the node ID `networks`, and on a hub of your own the node that has networks enabled (the one with the lowest ID if several do). Calls wait until it is connected.
 */
export class NetworksClient {
  private readonly transport: Transport;

  constructor(transport: Transport) {
    this.transport = transport;
  }

  /**
   * Get a single network.
   */
  getNetwork(request: GetNetworkRequest = {}, options?: CallOptions): Promise<GetNetworkResponse> {
    return this.transport.unary<GetNetworkResponse>([{ method: "GET", path: "/v1/networks/{id}", body: "", pathParams: [["id", "id"]] }], request, options);
  }

  /**
   * Get all networks.
   */
  getNetworks(request: GetNetworksRequest = {}, options?: CallOptions): Promise<GetNetworksResponse> {
    return this.transport.unary<GetNetworksResponse>([{ method: "GET", path: "/v1/networks", body: "", pathParams: [] }], request, options);
  }

  /**
   * Create a network and return it. Every connected node is added to the network automatically and assigned the first free IP address in its subnet, so nodes given in the request are ignored.
   */
  createNetwork(request: CreateNetworkRequest = {}, options?: CallOptions): Promise<CreateNetworkResponse> {
    return this.transport.unary<CreateNetworkResponse>([{ method: "POST", path: "/v1/networks", body: "network", pathParams: [] }], request, options);
  }

  /**
   * Replace the settings of an existing network and return the updated network. Nodes cannot be added or removed, and their IP address and role cannot be changed.
   */
  updateNetwork(request: UpdateNetworkRequest = {}, options?: CallOptions): Promise<UpdateNetworkResponse> {
    return this.transport.unary<UpdateNetworkResponse>([{ method: "PUT", path: "/v1/networks/{id}", body: "network", pathParams: [["id", "id"]] }], request, options);
  }

  /**
   * Delete a network.
   */
  deleteNetwork(request: DeleteNetworkRequest = {}, options?: CallOptions): Promise<DeleteNetworkResponse> {
    return this.transport.unary<DeleteNetworkResponse>([{ method: "DELETE", path: "/v1/networks/{id}", body: "", pathParams: [["id", "id"]] }], request, options);
  }

  /**
   * Stream changes to networks. Nothing is sent when the stream opens; an event is sent each time a network is created, updated or deleted. The stream ends if the connection to the networks node is lost.
   */
  streamNetworks(request: StreamNetworksRequest = {}, options?: CallOptions): ServerStream<StreamNetworksEvent> {
    return this.transport.serverStream<StreamNetworksEvent>([{ method: "GET", path: "/v1/streams/networks", body: "", pathParams: [] }], request, options);
  }

  /**
   * Stream the log messages of a network. The requested number of past lines is sent first, then new messages as they are logged, until the connection to the networks node is lost.
   */
  openLogStream(request: NetworksOpenNetworkLogStreamRequest = {}, options?: CallOptions): ServerStream<NetworkLogStreamMessages> {
    return this.transport.serverStream<NetworkLogStreamMessages>([{ method: "GET", path: "/v1/streams/networks/{network_id}/logs", body: "", pathParams: [["network_id", "networkId"]] }], request, options);
  }
}

/**
 * A pipeline is the configuration a node runs to move traffic, connecting components such as UDP sockets, TUN interfaces and error correction encoders into a data flow. Each start of a pipeline creates a new run, with its own logs and telemetry. Use this service to create, change, start and stop pipelines on any node, and to follow their changes, logs and telemetry.
 */
export class PipelinesServiceClient {
  private readonly transport: Transport;

  constructor(transport: Transport) {
    this.transport = transport;
  }

  /**
   * Lists all pipelines on the node.
   */
  getPipelines(request: GetPipelinesRequest = {}, options?: CallOptions): Promise<GetPipelinesResponse> {
    return this.transport.unary<GetPipelinesResponse>([{ method: "GET", path: "/v1/nodes/{node_id}/pipelines", body: "", pathParams: [["node_id", "nodeId"]] }], request, options);
  }

  /**
   * Get one pipeline. Fails with a not found error if it does not exist.
   */
  getPipelineById(request: GetPipelineByIdRequest = {}, options?: CallOptions): Promise<GetPipelineByIdResponse> {
    return this.transport.unary<GetPipelineByIdResponse>([{ method: "GET", path: "/v1/nodes/{node_id}/pipelines/{id}", body: "", pathParams: [["node_id", "nodeId"], ["id", "id"]] }], request, options);
  }

  /**
   * Get one pipeline by name. Fails with a not found error if no pipeline, or more than one, has that name.
   */
  getPipelineByName(request: GetPipelineByNameRequest = {}, options?: CallOptions): Promise<GetPipelineByNameResponse> {
    return this.transport.unary<GetPipelineByNameResponse>([{ method: "GET", path: "/v1/nodes/{node_id}/pipelines-by-name/{name}", body: "", pathParams: [["node_id", "nodeId"], ["name", "name"]] }], request, options);
  }

  /**
   * Get the pipeline that a run belongs to. An unknown run fails with a timeout error.
   */
  getPipelineByRunId(request: GetPipelineByRunIdRequest = {}, options?: CallOptions): Promise<GetPipelineByRunIdResponse> {
    return this.transport.unary<GetPipelineByRunIdResponse>([{ method: "GET", path: "/v1/nodes/{node_id}/pipeline-runs/{id}", body: "", pathParams: [["node_id", "nodeId"], ["id", "id"]] }], request, options);
  }

  /**
   * Create a pipeline from a JSON configuration and return it. The pipeline is not started. Fails with an invalid argument error if the configuration is invalid or the CPU pin is not a thread of the node.
   */
  createPipeline(request: CreatePipelineRequest = {}, options?: CallOptions): Promise<CreatePipelineResponse> {
    return this.transport.unary<CreatePipelineResponse>([{ method: "POST", path: "/v1/nodes/{node_id}/pipelines", body: "*", pathParams: [["node_id", "nodeId"]] }], request, options);
  }

  /**
   * Replace the settings of a pipeline and return the updated pipeline. If the pipeline is running and its configuration changed, the new configuration is applied to the current run. If that is not possible, the call fails because the pipeline is running, unless a restart is forced.
   */
  updatePipeline(request: UpdatePipelineRequest = {}, options?: CallOptions): Promise<UpdatePipelineResponse> {
    return this.transport.unary<UpdatePipelineResponse>([{ method: "PUT", path: "/v1/nodes/{node_id}/pipelines/{id}", body: "*", pathParams: [["node_id", "nodeId"], ["id", "id"]] }], request, options);
  }

  /**
   * Delete a pipeline. Fails with a not found error if it does not exist.
   */
  deletePipeline(request: DeletePipelineRequest = {}, options?: CallOptions): Promise<DeletePipelineResponse> {
    return this.transport.unary<DeletePipelineResponse>([{ method: "DELETE", path: "/v1/nodes/{node_id}/pipelines/{id}", body: "", pathParams: [["node_id", "nodeId"], ["id", "id"]] }], request, options);
  }

  /**
   * Start a pipeline and return its new run once it is running. Fails if the pipeline is unknown, already started, or does not reach the running state within 10 seconds.
   */
  startPipeline(request: StartPipelineRequest = {}, options?: CallOptions): Promise<StartPipelineResponse> {
    return this.transport.unary<StartPipelineResponse>([{ method: "POST", path: "/v1/nodes/{node_id}/pipelines/{id}/start", body: "", pathParams: [["node_id", "nodeId"], ["id", "id"]] }, { method: "POST", path: "/v1/nodes/{node_id}/pipelines-by-name/{name}/start", body: "", pathParams: [["node_id", "nodeId"], ["name", "name"]] }], request, options);
  }

  /**
   * Stop a pipeline, found by its ID, its name or its current run. Returns once the stop is requested, without waiting for the run to end. Fails if the pipeline is unknown or already stopped.
   */
  stopPipeline(request: StopPipelineRequest = {}, options?: CallOptions): Promise<StopPipelineResponse> {
    return this.transport.unary<StopPipelineResponse>([{ method: "POST", path: "/v1/nodes/{node_id}/pipelines/{id}/stop", body: "", pathParams: [["node_id", "nodeId"], ["id", "id"]] }, { method: "POST", path: "/v1/nodes/{node_id}/pipelines-by-name/{name}/stop", body: "", pathParams: [["node_id", "nodeId"], ["name", "name"]] }, { method: "POST", path: "/v1/nodes/{node_id}/pipeline-runs/{run_id}/stop", body: "", pathParams: [["node_id", "nodeId"], ["run_id", "runId"]] }], request, options);
  }

  /**
   * Stream changes to the pipelines of a node. Nothing is sent when the stream opens, so get the pipelines first for the current list. An event is sent each time a pipeline is created, updated or deleted, and when a pipeline starts or stops.
   */
  streamPipelines(request: StreamPipelinesRequest = {}, options?: CallOptions): ServerStream<StreamPipelinesEvent> {
    return this.transport.serverStream<StreamPipelinesEvent>([{ method: "GET", path: "/v1/streams/nodes/{node_id}/pipelines", body: "", pathParams: [["node_id", "nodeId"]] }], request, options);
  }

  /**
   * Stream the log messages of a pipeline run. The requested number of past lines is sent first, then new messages as they are logged.
   */
  openLogStream(request: PipelineOpenLogStreamRequest = {}, options?: CallOptions): ServerStream<LogStreamMessages> {
    return this.transport.serverStream<LogStreamMessages>([{ method: "GET", path: "/v1/streams/nodes/{node_id}/pipeline-runs/{run_id}/logs", body: "", pathParams: [["node_id", "nodeId"], ["run_id", "runId"]] }], request, options);
  }

  /**
   * Streams telemetry samples (metrics and KPI values) of a pipeline run at regular intervals while the run is active. When the KPI history is asked for, the KPIs the node has recorded for the run are sent first, oldest first, in samples that hold only history, and the last of them is marked complete. The stream ends with an error when the run stops, when the run is unknown, or when the node disconnects.
   */
  openTelemetryStream(request: OpenTelemetryStreamRequest = {}, options?: CallOptions): ServerStream<TelemetrySample> {
    return this.transport.serverStream<TelemetrySample>([{ method: "GET", path: "/v1/streams/nodes/{node_id}/pipeline-runs/{run_id}/telemetry", body: "", pathParams: [["node_id", "nodeId"], ["run_id", "runId"]] }], request, options);
  }
}

/**
 * Live system information of a node: resource metrics such as CPU, memory, storage and network interface usage, and the network flows crossing its interfaces. Use this service to monitor the health and traffic of any node.
 */
export class ResourcesServiceClient {
  private readonly transport: Transport;

  constructor(transport: Transport) {
    this.transport = transport;
  }

  /**
   * Stream the resource metrics of a node, such as CPU, memory, disk and network interface usage. A sample of the current metrics is sent when the stream opens. The stream stays open until the client closes it, and ends with an error if the node loses its connection.
   */
  openMetricsStream(request: OpenMetricsStreamRequest = {}, options?: CallOptions): ServerStream<MetricsSample> {
    return this.transport.serverStream<MetricsSample>([{ method: "GET", path: "/v1/streams/nodes/{node_id}/metrics", body: "", pathParams: [["node_id", "nodeId"]] }], request, options);
  }

  /**
   * Stream a snapshot of the network flows crossing the interfaces of a node, about once a second, starting right away. The node only captures packets while someone watches its flows, so the first samples may be empty or incomplete.
   */
  openFlowsStream(request: OpenFlowsStreamRequest = {}, options?: CallOptions): ServerStream<FlowsSample> {
    return this.transport.serverStream<FlowsSample>([{ method: "GET", path: "/v1/streams/nodes/{node_id}/flows", body: "", pathParams: [["node_id", "nodeId"]] }], request, options);
  }
}

/**
 * A client for the REST API of a node.
 */
export class NanopingClient {
  readonly blueprints: BlueprintsClient;
  readonly config: ConfigServiceClient;
  readonly hubClient: HubClientServiceClient;
  readonly hubServer: HubServerServiceClient;
  readonly logging: LoggingServiceClient;
  readonly networkInstances: NetworkInstancesClient;
  readonly networks: NetworksClient;
  readonly pipelines: PipelinesServiceClient;
  readonly resources: ResourcesServiceClient;

  constructor(options: ClientOptions) {
    const transport = new Transport(options);
    this.blueprints = new BlueprintsClient(transport);
    this.config = new ConfigServiceClient(transport);
    this.hubClient = new HubClientServiceClient(transport);
    this.hubServer = new HubServerServiceClient(transport);
    this.logging = new LoggingServiceClient(transport);
    this.networkInstances = new NetworkInstancesClient(transport);
    this.networks = new NetworksClient(transport);
    this.pipelines = new PipelinesServiceClient(transport);
    this.resources = new ResourcesServiceClient(transport);
  }
}
