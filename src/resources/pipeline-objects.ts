import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsDataPipelinePipelineObjectsApiSchema,
  type XAmzTargetAwsDataPipelinePipelineObjectsApi,
} from "../models/xamz-target-aws-data-pipeline-pipeline-objects-api.js";
import {
  xAmzTargetPutPipelineDefinitionSchema,
  type XAmzTargetPutPipelineDefinition,
} from "../models/xamz-target-put-pipeline-definition.js";
import {
  xAmzTargetValidatePipelineDefinitionSchema,
  type XAmzTargetValidatePipelineDefinition,
} from "../models/xamz-target-validate-pipeline-definition.js";
import type { Servers } from "../servers.js";

export class PipelineObjects {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Pipeline Definition
   *
   * @remarks
   * Gets the definition of the specified pipeline. You can call GetPipelineDefinition to retrieve
   * the pipeline definition that you provided using PutPipelineDefinition. POST / HTTP/1.1
   * Content-Type: application/x-amz-json-1.1 X-Amz-Target: DataPipeline.GetPipelineDefinition
   * Content-Length: 40 Host: datapipeline.us-east-1.amazonaws.com X-Amz-Date: Mon, 12 Nov 2012
   * 17:49:52 GMT Authorization: AuthParams {"pipelineId": "df-06372391ZG65EXAMPLE"}
   * x-amzn-RequestId: e28309e5-0776-11e2-8a14-21bb8a1f50ef Content-Type: application/x-amz-json-1.1
   * Content-Length: 890 Date: Mon, 12 Nov 2012 17:50:53 GMT {"pipelineObjects": [ {"fields": [
   * {"key": "workerGroup", "stringValue": "workerGroup"} ], "id": "Default", "name": "Default"},
   * {"fields": [ {"key": "startDateTime", "stringValue": "2012-09-25T17:00:00"}, {"key": "type",
   * "stringValue": "Schedule"}, {"key": "period", "stringValue": "1 hour"}, {"key": "endDateTime",
   * "stringValue": "2012-09-25T18:00:00"} ], "id": "Schedule", "name": "Schedule"}, {"fields": [
   * {"key": "schedule", "refValue": "Schedule"}, {"key": "command", "stringValue": "echo hello"},
   * {"key": "parent", "refValue": "Default"}, {"key": "type", "stringValue":
   * "ShellCommandActivity"} ], "id
   *
   * @returns Success
   *
   * @throws {@link PipelineObjects.GetPipelineDefinitionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDataPipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getPipelineDefinition(
    request: PipelineObjects.GetPipelineDefinitionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, PipelineObjects.GetPipelineDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetPipelineDefinition"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsDataPipelinePipelineObjectsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: PipelineObjects.GetPipelineDefinitionError,
      },
      options,
    );
  }

  /**
   * Put Pipeline Definition
   *
   * @remarks
   * Adds tasks, schedules, and preconditions to the specified pipeline. You can use
   * PutPipelineDefinition to populate a new pipeline. PutPipelineDefinition also validates the
   * configuration as it adds it to the pipeline. Changes to the pipeline are saved unless one of
   * the following three validation errors exists in the pipeline. An object is missing a name or
   * identifier field. A string or reference field is empty. The number of objects in the pipeline
   * exceeds the maximum allowed objects. The pipeline is in a FINISHED state. Pipeline object
   * definitions are passed to the PutPipelineDefinition action and returned by the
   * GetPipelineDefinition action. Example 1 This example sets an valid pipeline configuration and
   * returns success. POST / HTTP/1.1 Content-Type: application/x-amz-json-1.1 X-Amz-Target:
   * DataPipeline.PutPipelineDefinition Content-Length: 914 Host:
   * datapipeline.us-east-1.amazonaws.com X-Amz-Date: Mon, 12 Nov 2012 17:49:52 GMT Authorization:
   * AuthParams {"pipelineId": "df-0937003356ZJEXAMPLE", "pipelineObjects": [ {"id": "Default",
   * "name": "Default", "fields": [ {"key": "workerGroup", "stringValue": "workerGroup"} ] }, {"id":
   * "Schedule", "name": "Schedule", "fields": [ {"key": "sta
   *
   * @returns Success
   *
   * @throws {@link PipelineObjects.PutPipelineDefinitionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDataPipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putPipelineDefinition(
    request: PipelineObjects.PutPipelineDefinitionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, PipelineObjects.PutPipelineDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutPipelineDefinition"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutPipelineDefinitionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: PipelineObjects.PutPipelineDefinitionError,
      },
      options,
    );
  }

  /**
   * Validate Pipeline Definition
   *
   * @remarks
   * Validates the specified pipeline definition to ensure that it is well formed and can be run
   * without error. Example 1 This example sets an valid pipeline configuration and returns success.
   * POST / HTTP/1.1 Content-Type: application/x-amz-json-1.1 X-Amz-Target:
   * DataPipeline.ValidatePipelineDefinition Content-Length: 936 Host:
   * datapipeline.us-east-1.amazonaws.com X-Amz-Date: Mon, 12 Nov 2012 17:49:52 GMT Authorization:
   * AuthParams {"pipelineId": "df-06372391ZG65EXAMPLE", "pipelineObjects": [ {"id": "Default",
   * "name": "Default", "fields": [ {"key": "workerGroup", "stringValue": "MyworkerGroup"} ] },
   * {"id": "Schedule", "name": "Schedule", "fields": [ {"key": "startDateTime", "stringValue":
   * "2012-09-25T17:00:00"}, {"key": "type", "stringValue": "Schedule"}, {"key": "period",
   * "stringValue": "1 hour"}, {"key": "endDateTime", "stringValue": "2012-09-25T18:00:00"} ] },
   * {"id": "SayHello", "name": "SayHello", "fields": [ {"key": "type", "stringValue":
   * "ShellCommandActivity"}, {"key": "command", "stringValue": "echo hello"}, {"key": "parent",
   * "refValue": "Default"}, {"key": "schedule", "refValue": "Schedule"} ] } ] } x-amzn-RequestId:
   * 92c9f347-0776-11e2-8a14-21bb8a1f50ef Content-Type: application
   *
   * @returns Success
   *
   * @throws {@link PipelineObjects.ValidatePipelineDefinitionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDataPipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  validatePipelineDefinition(
    request: PipelineObjects.ValidatePipelineDefinitionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, PipelineObjects.ValidatePipelineDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ValidatePipelineDefinition"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetValidatePipelineDefinitionSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: PipelineObjects.ValidatePipelineDefinitionError,
      },
      options,
    );
  }
}

export namespace PipelineObjects {
  export type GetPipelineDefinitionRequest = {
    xAmzTarget: XAmzTargetAwsDataPipelinePipelineObjectsApi;
  };

  export class GetPipelineDefinitionError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetPipelineDefinitionError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutPipelineDefinitionRequest = {
    xAmzTarget: XAmzTargetPutPipelineDefinition;
  };

  export class PutPipelineDefinitionError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutPipelineDefinitionError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ValidatePipelineDefinitionRequest = {
    xAmzTarget: XAmzTargetValidatePipelineDefinition;
  };

  export class ValidatePipelineDefinitionError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ValidatePipelineDefinitionError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
