/**
 * PodmanClient — top-level entry point for the Podman TypeScript SDK.
 *
 * @example
 * ```ts
 * import { PodmanClient } from "podman-client";
 *
 * const client = new PodmanClient();
 * const containers = await client.containers.list({ all: true });
 * await client.close();
 * ```
 */

import { join } from "node:path";
import process from "node:process";
import { APIClient } from "./api/client";
import { ArtifactsManager } from "./domain/artifacts";
import { PodmanConfig } from "./domain/config";
import { ContainersManager } from "./domain/containers";
import { EventsManager } from "./domain/events";
import { ImagesManager } from "./domain/images";
import { KubeManager } from "./domain/kube";
import { ManifestsManager } from "./domain/manifests";
import { NetworksManager } from "./domain/networks";
import { PodsManager } from "./domain/pods";
import { QuadletsManager } from "./domain/quadlets";
import { SecretsManager } from "./domain/secrets";
import { SystemManager } from "./domain/system";
import { VolumesManager } from "./domain/volumes";

export interface PodmanClientOptions {
	/** Full URL to Podman service. Defaults to local Unix socket. */
	baseUrl?: string;
	/** Named connection from containers.conf / podman-connections.json. */
	connection?: string;
	/** API version override. Default: "v5.0.0" */
	version?: string;
	/** Request timeout in milliseconds. */
	timeout?: number;
	/** Path to SSH identity file (for ssh:// connections). */
	identity?: string;
}

function defaultSocketPath(): string {
	const uid = process.getuid?.() ?? 0;
	if (uid === 0) return "http+unix:///run/podman/podman.sock";
	const xdgRuntime = process.env.XDG_RUNTIME_DIR ?? `/run/user/${uid}`;
	return `http+unix://${join(xdgRuntime, "podman", "podman.sock")}`;
}

export class PodmanClient {
	readonly api: APIClient;

	private _containers?: ContainersManager;
	private _images?: ImagesManager;
	private _networks?: NetworksManager;
	private _volumes?: VolumesManager;
	private _pods?: PodsManager;
	private _secrets?: SecretsManager;
	private _manifests?: ManifestsManager;
	private _quadlets?: QuadletsManager;
	private _events?: EventsManager;
	private _system?: SystemManager;
	private _kube?: KubeManager;
	private _artifacts?: ArtifactsManager;

	constructor(options: PodmanClientOptions = {}) {
		let baseUrl = options.baseUrl;

		if (!baseUrl) {
			if (options.connection) {
				const config = new PodmanConfig();
				const svc = config.services[options.connection];
				if (!svc)
					throw new Error(
						`Connection '${options.connection}' not found in containers.conf`,
					);
				baseUrl = svc.url.toString();
			} else {
				// Check active service from config
				const config = new PodmanConfig();
				const active = config.activeService;
				if (active?.isMachine) {
					baseUrl = active.url.toString();
				} else {
					baseUrl = defaultSocketPath();
				}
			}
		}

		this.api = new APIClient({
			baseUrl,
			version: options.version,
			timeout: options.timeout,
		});
	}

	/** Create a PodmanClient from environment variables (CONTAINER_HOST or DOCKER_HOST). */
	static fromEnv(
		options: Omit<PodmanClientOptions, "baseUrl"> = {},
	): PodmanClient {
		const baseUrl =
			process.env.CONTAINER_HOST ??
			process.env.DOCKER_HOST ??
			defaultSocketPath();
		return new PodmanClient({ ...options, baseUrl });
	}

	get containers(): ContainersManager {
		this._containers ??= new ContainersManager(this.api);
		(
			this._containers as unknown as { podmanClient?: PodmanClient }
		).podmanClient = this;
		return this._containers;
	}

	get images(): ImagesManager {
		this._images ??= new ImagesManager(this.api);
		return this._images;
	}

	get networks(): NetworksManager {
		this._networks ??= new NetworksManager(this.api);
		return this._networks;
	}

	get volumes(): VolumesManager {
		this._volumes ??= new VolumesManager(this.api);
		return this._volumes;
	}

	get pods(): PodsManager {
		this._pods ??= new PodsManager(this.api);
		return this._pods;
	}

	get secrets(): SecretsManager {
		this._secrets ??= new SecretsManager(this.api);
		return this._secrets;
	}

	get manifests(): ManifestsManager {
		this._manifests ??= new ManifestsManager(this.api);
		return this._manifests;
	}

	get quadlets(): QuadletsManager {
		this._quadlets ??= new QuadletsManager(this.api);
		return this._quadlets;
	}

	get events(): EventsManager {
		this._events ??= new EventsManager(this.api);
		return this._events;
	}

	get system(): SystemManager {
		this._system ??= new SystemManager(this.api);
		return this._system;
	}

	get kube(): KubeManager {
		this._kube ??= new KubeManager(this.api);
		return this._kube;
	}

	get artifacts(): ArtifactsManager {
		this._artifacts ??= new ArtifactsManager(this.api);
		return this._artifacts;
	}

	get ping(): Promise<boolean> {
		return this.system.ping();
	}
	get version(): Promise<Record<string, unknown>> {
		return this.system.version();
	}
	get info(): Promise<Record<string, unknown>> {
		return this.system.info();
	}
	get df(): Promise<Record<string, unknown>> {
		return this.system.df();
	}

	close(): void {
		// no-op — Bun fetch has no persistent pool to drain implement later
	}

	[Symbol.dispose](): void {
		this.close();
	}
}

/** Alias for Docker SDK compatibility. */
export const DockerClient = PodmanClient;

/** Shorthand factory — mirrors Python's `from_env()`. */
export function fromEnv(
	options?: Omit<PodmanClientOptions, "baseUrl">,
): PodmanClient {
	return PodmanClient.fromEnv(options);
}
