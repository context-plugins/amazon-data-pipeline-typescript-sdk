import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsDataPipelinePipelinesApiSchema,
  type XAmzTargetAwsDataPipelinePipelinesApi,
} from "../models/xamz-target-aws-data-pipeline-pipelines-api.js";
import {
  xAmzTargetDeletePipelineSchema,
  type XAmzTargetDeletePipeline,
} from "../models/xamz-target-delete-pipeline.js";
import {
  xAmzTargetDescribePipelinesSchema,
  type XAmzTargetDescribePipelines,
} from "../models/xamz-target-describe-pipelines.js";
import {
  xAmzTargetListPipelinesSchema,
  type XAmzTargetListPipelines,
} from "../models/xamz-target-list-pipelines.js";
import type { Servers } from "../servers.js";

export class Pipelines {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Pipeline
   *
   * @remarks
   * Creates a new, empty pipeline. Use PutPipelineDefinition to populate the pipeline. POST /
   * HTTP/1.1 Content-Type: application/x-amz-json-1.1 X-Amz-Target: DataPipeline.CreatePipeline
   * Content-Length: 91 Host: datapipeline.us-east-1.amazonaws.com X-Amz-Date: Mon, 12 Nov 2012
   * 17:49:52 GMT Authorization: AuthParams {"name": "myPipeline", "uniqueId": "123456789",
   * "description": "This is my first pipeline"} HTTP/1.1 200 x-amzn-RequestId:
   * b16911ce-0774-11e2-af6f-6bc7a6be60d9 Content-Type: application/x-amz-json-1.1 Content-Length:
   * 40 Date: Mon, 12 Nov 2012 17:50:53 GMT {"pipelineId": "df-06372391ZG65EXAMPLE"}
   *
   * @returns Success
   *
   * @throws {@link Pipelines.CreatePipelineError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDataPipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createPipeline(
    request: Pipelines.CreatePipelineRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Pipelines.CreatePipelineError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreatePipeline"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsDataPipelinePipelinesApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Pipelines.CreatePipelineError,
      },
      options,
    );
  }

  /**
   * Delete Pipeline
   *
   * @remarks
   * Deletes a pipeline, its pipeline definition, and its run history. AWS Data Pipeline attempts to
   * cancel instances associated with the pipeline that are currently being processed by task
   * runners. Deleting a pipeline cannot be undone. You cannot query or restore a deleted pipeline.
   * To temporarily pause a pipeline instead of deleting it, call SetStatus with the status set to
   * PAUSE on individual components. Components that are paused by SetStatus can be resumed. POST /
   * HTTP/1.1 Content-Type: application/x-amz-json-1.1 X-Amz-Target: DataPipeline.DeletePipeline
   * Content-Length: 50 Host: datapipeline.us-east-1.amazonaws.com X-Amz-Date: Mon, 12 Nov 2012
   * 17:49:52 GMT Authorization: AuthParams {"pipelineId": "df-06372391ZG65EXAMPLE"}
   * x-amzn-RequestId: b7a88c81-0754-11e2-af6f-6bc7a6be60d9 Content-Type: application/x-amz-json-1.1
   * Content-Length: 0 Date: Mon, 12 Nov 2012 17:50:53 GMT Unexpected response: 200, OK, undefined
   *
   * @returns Success
   *
   * @throws {@link Pipelines.DeletePipelineError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDataPipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deletePipeline(
    request: Pipelines.DeletePipelineRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Pipelines.DeletePipelineError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeletePipeline"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeletePipelineSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Pipelines.DeletePipelineError,
      },
      options,
    );
  }

  /**
   * Describe Pipelines
   *
   * @remarks
   * Retrieves metadata about one or more pipelines. The information retrieved includes the name of
   * the pipeline, the pipeline identifier, its current state, and the user account that owns the
   * pipeline. Using account credentials, you can retrieve metadata about pipelines that you or your
   * IAM users have created. If you are using an IAM user account, you can retrieve metadata about
   * only those pipelines for which you have read permissions. To retrieve the full pipeline
   * definition instead of metadata about the pipeline, call GetPipelineDefinition. POST / HTTP/1.1
   * Content-Type: application/x-amz-json-1.1 X-Amz-Target: DataPipeline.DescribePipelines
   * Content-Length: 70 Host: datapipeline.us-east-1.amazonaws.com X-Amz-Date: Mon, 12 Nov 2012
   * 17:49:52 GMT Authorization: AuthParams {"pipelineIds": ["df-08785951KAKJEXAMPLE"] }
   * x-amzn-RequestId: 02870eb7-0736-11e2-af6f-6bc7a6be60d9 Content-Type: application/x-amz-json-1.1
   * Content-Length: 767 Date: Mon, 12 Nov 2012 17:50:53 GMT {"pipelineDescriptionList": [
   * {"description": "This is my first pipeline", "fields": [ {"key": "@pipelineState",
   * "stringValue": "SCHEDULED"}, {"key": "description", "stringValue": "This is my first
   * pipeline"}, {"key": "name",
   *
   * @returns Success
   *
   * @throws {@link Pipelines.DescribePipelinesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDataPipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describePipelines(
    request: Pipelines.DescribePipelinesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Pipelines.DescribePipelinesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribePipelines"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribePipelinesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Pipelines.DescribePipelinesError,
      },
      options,
    );
  }

  /**
   * List Pipelines
   *
   * @remarks
   * Lists the pipeline identifiers for all active pipelines that you have permission to access.
   * POST / HTTP/1.1 Content-Type: application/x-amz-json-1.1 X-Amz-Target:
   * DataPipeline.ListPipelines Content-Length: 14 Host: datapipeline.us-east-1.amazonaws.com
   * X-Amz-Date: Mon, 12 Nov 2012 17:49:52 GMT Authorization: AuthParams {} Status:
   * x-amzn-RequestId: b3104dc5-0734-11e2-af6f-6bc7a6be60d9 Content-Type: application/x-amz-json-1.1
   * Content-Length: 39 Date: Mon, 12 Nov 2012 17:50:53 GMT {"PipelineIdList": [ {"id":
   * "df-08785951KAKJEXAMPLE", "name": "MyPipeline"}, {"id": "df-08662578ISYEXAMPLE", "name":
   * "MySecondPipeline"} ] }
   *
   * @returns Success
   *
   * @throws {@link Pipelines.ListPipelinesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonDataPipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listPipelines(
    request: Pipelines.ListPipelinesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Pipelines.ListPipelinesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListPipelines"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListPipelinesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Pipelines.ListPipelinesError,
      },
      options,
    );
  }
}

export namespace Pipelines {
  export type CreatePipelineRequest = {
    xAmzTarget: XAmzTargetAwsDataPipelinePipelinesApi;
  };

  export class CreatePipelineError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreatePipelineError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeletePipelineRequest = {
    xAmzTarget: XAmzTargetDeletePipeline;
  };

  export class DeletePipelineError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeletePipelineError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribePipelinesRequest = {
    xAmzTarget: XAmzTargetDescribePipelines;
  };

  export class DescribePipelinesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribePipelinesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListPipelinesRequest = {
    xAmzTarget: XAmzTargetListPipelines;
  };

  export class ListPipelinesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListPipelinesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
