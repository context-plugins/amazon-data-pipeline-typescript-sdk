import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetDeactivatePipelineSchema,
  type XAmzTargetDeactivatePipeline,
} from "../models/xamz-target-deactivate-pipeline.js";
import {
  xAmzTargetDescribeObjectsSchema,
  type XAmzTargetDescribeObjects,
} from "../models/xamz-target-describe-objects.js";
import {
  xAmzTargetQueryObjectsSchema,
  type XAmzTargetQueryObjects,
} from "../models/xamz-target-query-objects.js";
import { xAmzTargetSchema, type XAmzTarget } from "../models/xamz-target.js";
import type { Servers } from "../servers.js";

export class PipelineRuns {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Activate Pipeline
   *
   * @remarks
   * Validates the specified pipeline and starts processing pipeline tasks. If the pipeline does not
   * pass validation, activation fails. If you need to pause the pipeline to investigate an issue
   * with a component, such as a data source or script, call DeactivatePipeline. To activate a
   * finished pipeline, modify the end date for the pipeline and then activate it. POST / HTTP/1.1
   * Content-Type: application/x-amz-json-1.1 X-Amz-Target: DataPipeline.ActivatePipeline
   * Content-Length: 39 Host: datapipeline.us-east-1.amazonaws.com X-Amz-Date: Mon, 12 Nov 2012
   * 17:49:52 GMT Authorization: AuthParams {"pipelineId": "df-06372391ZG65EXAMPLE"} HTTP/1.1 200
   * x-amzn-RequestId: ee19d5bf-074e-11e2-af6f-6bc7a6be60d9 Content-Type: application/x-amz-json-1.1
   * Content-Length: 2 Date: Mon, 12 Nov 2012 17:50:53 GMT {}
   *
   * @returns Success
   *
   * @throws {@link PipelineRuns.ActivatePipeline2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDataPipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  activatePipeline2(
    request: PipelineRuns.ActivatePipeline2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, PipelineRuns.ActivatePipeline2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ActivatePipeline"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: PipelineRuns.ActivatePipeline2Error,
      },
      options,
    );
  }

  /**
   * Deactivate Pipeline
   *
   * @remarks
   * Deactivates the specified running pipeline. The pipeline is set to the DEACTIVATING state until
   * the deactivation process completes. To resume a deactivated pipeline, use ActivatePipeline. By
   * default, the pipeline resumes from the last completed execution. Optionally, you can specify
   * the date and time to resume the pipeline.
   *
   * @returns Success
   *
   * @throws {@link PipelineRuns.DeactivatePipeline2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDataPipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deactivatePipeline2(
    request: PipelineRuns.DeactivatePipeline2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, PipelineRuns.DeactivatePipeline2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeactivatePipeline"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeactivatePipelineSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: PipelineRuns.DeactivatePipeline2Error,
      },
      options,
    );
  }

  /**
   * Describe Objects
   *
   * @remarks
   * Gets the object definitions for a set of objects associated with the pipeline. Object
   * definitions are composed of a set of fields that define the properties of the object. POST /
   * HTTP/1.1 Content-Type: application/x-amz-json-1.1 X-Amz-Target: DataPipeline.DescribeObjects
   * Content-Length: 98 Host: datapipeline.us-east-1.amazonaws.com X-Amz-Date: Mon, 12 Nov 2012
   * 17:49:52 GMT Authorization: AuthParams {"pipelineId": "df-06372391ZG65EXAMPLE", "objectIds":
   * ["Schedule"], "evaluateExpressions": true} x-amzn-RequestId:
   * 4c18ea5d-0777-11e2-8a14-21bb8a1f50ef Content-Type: application/x-amz-json-1.1 Content-Length:
   * 1488 Date: Mon, 12 Nov 2012 17:50:53 GMT {"hasMoreResults": false, "pipelineObjects": [
   * {"fields": [ {"key": "startDateTime", "stringValue": "2012-12-12T00:00:00"}, {"key": "parent",
   * "refValue": "Default"}, {"key": "@sphere", "stringValue": "COMPONENT"}, {"key": "type",
   * "stringValue": "Schedule"}, {"key": "period", "stringValue": "1 hour"}, {"key": "endDateTime",
   * "stringValue": "2012-12-21T18:00:00"}, {"key": "@version", "stringValue": "1"}, {"key":
   * "@status", "stringValue": "PENDING"}, {"key": "@pipelineId", "stringValue":
   * "df-06372391ZG65EXAMPLE"} ], "id": "Schedule", "name": "Sch
   *
   * @returns Success
   *
   * @throws {@link PipelineRuns.DescribeObjectsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDataPipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeObjects(
    request: PipelineRuns.DescribeObjectsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, PipelineRuns.DescribeObjectsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeObjects"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeObjectsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: PipelineRuns.DescribeObjectsError,
      },
      options,
    );
  }

  /**
   * Query Objects
   *
   * @remarks
   * Queries the specified pipeline for the names of objects that match the specified set of
   * conditions. POST / HTTP/1.1 Content-Type: application/x-amz-json-1.1 X-Amz-Target:
   * DataPipeline.QueryObjects Content-Length: 123 Host: datapipeline.us-east-1.amazonaws.com
   * X-Amz-Date: Mon, 12 Nov 2012 17:49:52 GMT Authorization: AuthParams {"pipelineId":
   * "df-06372391ZG65EXAMPLE", "query": {"selectors": [ ] }, "sphere": "INSTANCE", "marker": "",
   * "limit": 10} x-amzn-RequestId: 14d704c1-0775-11e2-af6f-6bc7a6be60d9 Content-Type:
   * application/x-amz-json-1.1 Content-Length: 72 Date: Mon, 12 Nov 2012 17:50:53 GMT
   * {"hasMoreResults": false, "ids": ["@SayHello_1_2012-09-25T17:00:00"] }
   *
   * @returns Success
   *
   * @throws {@link PipelineRuns.QueryObjects2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDataPipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  queryObjects2(
    request: PipelineRuns.QueryObjects2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, PipelineRuns.QueryObjects2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#QueryObjects"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetQueryObjectsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: PipelineRuns.QueryObjects2Error,
      },
      options,
    );
  }
}

export namespace PipelineRuns {
  export type ActivatePipeline2Request = {
    xAmzTarget: XAmzTarget;
  };

  export class ActivatePipeline2Error extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ActivatePipeline2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeactivatePipeline2Request = {
    xAmzTarget: XAmzTargetDeactivatePipeline;
  };

  export class DeactivatePipeline2Error extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeactivatePipeline2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeObjectsRequest = {
    xAmzTarget: XAmzTargetDescribeObjects;
  };

  export class DescribeObjectsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeObjectsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type QueryObjects2Request = {
    xAmzTarget: XAmzTargetQueryObjects;
  };

  export class QueryObjects2Error extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<QueryObjects2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
