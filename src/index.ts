/** podman-ts — TypeScript/Bun bindings for the Podman RESTful API (libpod). */

export const VERSION = "5.8.0";

export type { APIClientOptions, RequestConfig } from "./api/client";
// ── Low-level API client ──────────────────────────────────────────────────────
export { APIClient, APIResponse } from "./api/client";
// ── API utilities ─────────────────────────────────────────────────────────────
export {
	demuxOutput,
	encodeAuthHeader,
	parseRepository,
	prepareBody,
	prepareFilters,
	prepareTimestamp,
} from "./api/utils";
export {
	COMPATIBLE_VERSION,
	DEFAULT_CHUNK_SIZE,
	VERSION as API_VERSION,
} from "./api/versions";
export type { PodmanClientOptions } from "./client";
// ── Client ────────────────────────────────────────────────────────────────────
export { DockerClient, fromEnv, PodmanClient } from "./client";
export type {
	ArtifactAddOptions,
	ArtifactPullOptions,
} from "./domain/artifacts";
// ── Domain: Artifacts ─────────────────────────────────────────────────────────
export { Artifact, ArtifactsManager } from "./domain/artifacts";
export type { ServiceConnectionAttrs } from "./domain/config";
// ── Domain: Config ────────────────────────────────────────────────────────────
export { PodmanConfig, ServiceConnection } from "./domain/config";
export type {
	ContainerCreateOptions,
	ContainerListOptions,
	LogOptions,
	RunOptions,
} from "./domain/containers";
// ── Domain: Containers ────────────────────────────────────────────────────────
export { Container, ContainersManager } from "./domain/containers";
export type { EventsListOptions } from "./domain/events";
// ── Domain: Events ────────────────────────────────────────────────────────────
export { EventsManager } from "./domain/events";
export { ExecInstance } from "./domain/exec";
export type {
	BuildOptions,
	ImageListOptions,
	ImagePullOptions,
	ImagePushOptions,
	ImageSearchOptions,
} from "./domain/images";
// ── Domain: Images ────────────────────────────────────────────────────────────
export { Image, ImagesManager } from "./domain/images";
export type { IPAMConfigOptions, IPAMPoolOptions } from "./domain/ipam";
// ── Domain: IPAM ─────────────────────────────────────────────────────────────
export { IPAMConfig, IPAMPool } from "./domain/ipam";
// ── Domain: JSON stream ───────────────────────────────────────────────────────
export { jsonStream, lineStream } from "./domain/json_stream";
export type {
	GenerateKubeOptions,
	GenerateSystemdOptions,
	KubeApplyOptions,
	PlayKubeOptions,
} from "./domain/kube";
// ── Domain: Kube ──────────────────────────────────────────────────────────────
export { KubeManager } from "./domain/kube";
// ── Base classes ──────────────────────────────────────────────────────────────
export { Manager, PodmanResource } from "./domain/manager";
// ── Domain: Manifests ─────────────────────────────────────────────────────────
export { Manifest, ManifestsManager } from "./domain/manifests";
export type {
	NetworkCreateOptions,
	NetworkListOptions,
} from "./domain/networks";
// ── Domain: Networks ─────────────────────────────────────────────────────────
export { Network, NetworksManager } from "./domain/networks";
export type { PodListOptions } from "./domain/pods";
// ── Domain: Pods ──────────────────────────────────────────────────────────────
export { Pod, PodsManager } from "./domain/pods";
export type { QuadletDeleteOptions, QuadletFileItem } from "./domain/quadlets";
// ── Domain: Quadlets ──────────────────────────────────────────────────────────
export { Quadlet, QuadletsManager } from "./domain/quadlets";
// ── Domain: Registry data ─────────────────────────────────────────────────────
export { RegistryData } from "./domain/registry_data";
export type { SecretCreateOptions } from "./domain/secrets";
// ── Domain: Secrets ───────────────────────────────────────────────────────────
export { Secret, SecretsManager } from "./domain/secrets";
export type { LoginOptions } from "./domain/system";
// ── Domain: System ────────────────────────────────────────────────────────────
export { SystemManager } from "./domain/system";
export type { VolumeCreateOptions, VolumeListOptions } from "./domain/volumes";
// ── Domain: Volumes ───────────────────────────────────────────────────────────
export { Volume, VolumesManager } from "./domain/volumes";
// ── Errors ────────────────────────────────────────────────────────────────────
export {
	APIError,
	BuildError,
	ContainerError,
	ImageNotFound,
	InvalidArgument,
	NotFound,
	PodmanError,
	StreamParseError,
} from "./errors";
