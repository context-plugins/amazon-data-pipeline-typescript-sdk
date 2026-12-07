import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Operations } from "./resources/operations.js";
import { PipelineObjects } from "./resources/pipeline-objects.js";
import { PipelineRuns } from "./resources/pipeline-runs.js";
import { Pipelines } from "./resources/pipelines.js";
import { Tags } from "./resources/tags.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for AWS Data Pipeline. 9 operation(s).
 */
export class AmazonDataPipelineClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #operations?: Operations;
  #pipelineObjects?: PipelineObjects;
  #pipelineRuns?: PipelineRuns;
  #pipelines?: Pipelines;
  #tags?: Tags;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_DATA_PIPELINE_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonDataPipelineClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get pipelineObjects(): PipelineObjects {
    return (this.#pipelineObjects ??= new PipelineObjects(this.#rawClient, this.#servers, this.#auth));
  }

  get pipelineRuns(): PipelineRuns {
    return (this.#pipelineRuns ??= new PipelineRuns(this.#rawClient, this.#servers, this.#auth));
  }

  get pipelines(): Pipelines {
    return (this.#pipelines ??= new Pipelines(this.#rawClient, this.#servers, this.#auth));
  }

  get tags(): Tags {
    return (this.#tags ??= new Tags(this.#rawClient, this.#servers, this.#auth));
  }
}
