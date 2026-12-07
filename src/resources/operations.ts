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
  xAmzTargetEvaluateExpressionSchema,
  type XAmzTargetEvaluateExpression,
} from "../models/xamz-target-evaluate-expression.js";
import {
  xAmzTargetPollForTaskSchema,
  type XAmzTargetPollForTask,
} from "../models/xamz-target-poll-for-task.js";
import {
  xAmzTargetQueryObjectsSchema,
  type XAmzTargetQueryObjects,
} from "../models/xamz-target-query-objects.js";
import {
  xAmzTargetReportTaskProgressSchema,
  type XAmzTargetReportTaskProgress,
} from "../models/xamz-target-report-task-progress.js";
import {
  xAmzTargetReportTaskRunnerHeartbeatSchema,
  type XAmzTargetReportTaskRunnerHeartbeat,
} from "../models/xamz-target-report-task-runner-heartbeat.js";
import { xAmzTargetSetStatusSchema, type XAmzTargetSetStatus } from "../models/xamz-target-set-status.js";
import {
  xAmzTargetSetTaskStatusSchema,
  type XAmzTargetSetTaskStatus,
} from "../models/xamz-target-set-task-status.js";
import { xAmzTargetSchema, type XAmzTarget } from "../models/xamz-target.js";
import type { Servers } from "../servers.js";

export class Operations {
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
   * @throws {@link Operations.ActivatePipelineError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDataPipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  activatePipeline(
    request: Operations.ActivatePipelineRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ActivatePipelineError> {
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
        errorFactory: Operations.ActivatePipelineError,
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
   * @throws {@link Operations.DeactivatePipelineError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDataPipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deactivatePipeline(
    request: Operations.DeactivatePipelineRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DeactivatePipelineError> {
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
        errorFactory: Operations.DeactivatePipelineError,
      },
      options,
    );
  }

  /**
   * Evaluate Expression
   *
   * @remarks
   * Task runners call EvaluateExpression to evaluate a string in the context of the specified
   * object. For example, a task runner can evaluate SQL queries stored in Amazon S3. POST /
   * HTTP/1.1 Content-Type: application/x-amz-json-1.1 X-Amz-Target: DataPipeline.DescribePipelines
   * Content-Length: 164 Host: datapipeline.us-east-1.amazonaws.com X-Amz-Date: Mon, 12 Nov 2012
   * 17:49:52 GMT Authorization: AuthParams {"pipelineId": "df-08785951KAKJEXAMPLE", "objectId":
   * "Schedule", "expression": "Transform started at #{startDateTime} and finished at
   * #{endDateTime}"} x-amzn-RequestId: 02870eb7-0736-11e2-af6f-6bc7a6be60d9 Content-Type:
   * application/x-amz-json-1.1 Content-Length: 103 Date: Mon, 12 Nov 2012 17:50:53 GMT
   * {"evaluatedExpression": "Transform started at 2012-12-12T00:00:00 and finished at
   * 2012-12-21T18:00:00"}
   *
   * @returns Success
   *
   * @throws {@link Operations.EvaluateExpressionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDataPipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  evaluateExpression(
    request: Operations.EvaluateExpressionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.EvaluateExpressionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#EvaluateExpression"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetEvaluateExpressionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.EvaluateExpressionError,
      },
      options,
    );
  }

  /**
   * Poll For Task
   *
   * @remarks
   * Task runners call PollForTask to receive a task to perform from AWS Data Pipeline. The task
   * runner specifies which tasks it can perform by setting a value for the workerGroup parameter.
   * The task returned can come from any of the pipelines that match the workerGroup value passed in
   * by the task runner and that was launched using the IAM user credentials specified by the task
   * runner. If tasks are ready in the work queue, PollForTask returns a response immediately. If no
   * tasks are available in the queue, PollForTask uses long-polling and holds on to a poll
   * connection for up to a 90 seconds, during which time the first newly scheduled task is handed
   * to the task runner. To accomodate this, set the socket timeout in your task runner to 90
   * seconds. The task runner should not call PollForTask again on the same workerGroup until it
   * receives a response, and this can take up to 90 seconds. POST / HTTP/1.1 Content-Type:
   * application/x-amz-json-1.1 X-Amz-Target: DataPipeline.PollForTask Content-Length: 59 Host:
   * datapipeline.us-east-1.amazonaws.com X-Amz-Date: Mon, 12 Nov 2012 17:49:52 GMT Authorization:
   * AuthParams {"workerGroup": "MyworkerGroup", "hostname": "example.com"} x-amzn-RequestId: 41c71
   *
   * @returns Success
   *
   * @throws {@link Operations.PollForTaskError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonDataPipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  pollForTask(
    request: Operations.PollForTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.PollForTaskError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PollForTask"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPollForTaskSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.PollForTaskError,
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
   * @throws {@link Operations.QueryObjectsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonDataPipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  queryObjects(
    request: Operations.QueryObjectsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.QueryObjectsError> {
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
        errorFactory: Operations.QueryObjectsError,
      },
      options,
    );
  }

  /**
   * Report Task Progress
   *
   * @remarks
   * Task runners call ReportTaskProgress when assigned a task to acknowledge that it has the task.
   * If the web service does not receive this acknowledgement within 2 minutes, it assigns the task
   * in a subsequent PollForTask call. After this initial acknowledgement, the task runner only
   * needs to report progress every 15 minutes to maintain its ownership of the task. You can change
   * this reporting time from 15 minutes by specifying a reportProgressTimeout field in your
   * pipeline. If a task runner does not report its status after 5 minutes, AWS Data Pipeline
   * assumes that the task runner is unable to process the task and reassigns the task in a
   * subsequent response to PollForTask. Task runners should call ReportTaskProgress every 60
   * seconds. POST / HTTP/1.1 Content-Type: application/x-amz-json-1.1 X-Amz-Target:
   * DataPipeline.ReportTaskProgress Content-Length: 832 Host: datapipeline.us-east-1.amazonaws.com
   * X-Amz-Date: Mon, 12 Nov 2012 17:49:52 GMT Authorization: AuthParams {"taskId":
   * "aaGgHT4LuH0T0Y0oLrJRjas5qH0d8cDPADxqq3tn+zCWGELkCdV2JprLreXm1oxeP5EFZHFLJ69kjSsLYE0iYHYBYVGBrB+E/pYq7ANEEeGJFnSBMRiXZVA+8UJ3OzcInvXeinqBmBaKwii7hnnKb/AXjXiNTXyxgydX1KAyg1AxkwBYG4cfPYMZbuEbQJFJvv5C/2+GVXz1w94nKYTeUee
   *
   * @returns Success
   *
   * @throws {@link Operations.ReportTaskProgressError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDataPipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  reportTaskProgress(
    request: Operations.ReportTaskProgressRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ReportTaskProgressError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ReportTaskProgress"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetReportTaskProgressSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ReportTaskProgressError,
      },
      options,
    );
  }

  /**
   * Report Task Runner Heartbeat
   *
   * @remarks
   * Task runners call ReportTaskRunnerHeartbeat every 15 minutes to indicate that they are
   * operational. If the AWS Data Pipeline Task Runner is launched on a resource managed by AWS Data
   * Pipeline, the web service can use this call to detect when the task runner application has
   * failed and restart a new instance. POST / HTTP/1.1 Content-Type: application/x-amz-json-1.1
   * X-Amz-Target: DataPipeline.ReportTaskRunnerHeartbeat Content-Length: 84 Host:
   * datapipeline.us-east-1.amazonaws.com X-Amz-Date: Mon, 12 Nov 2012 17:49:52 GMT Authorization:
   * AuthParams {"taskrunnerId": "1234567890", "workerGroup": "wg-12345", "hostname": "example.com"}
   * Status: x-amzn-RequestId: b3104dc5-0734-11e2-af6f-6bc7a6be60d9 Content-Type:
   * application/x-amz-json-1.1 Content-Length: 20 Date: Mon, 12 Nov 2012 17:50:53 GMT {"terminate":
   * false}
   *
   * @returns Success
   *
   * @throws {@link Operations.ReportTaskRunnerHeartbeatError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDataPipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  reportTaskRunnerHeartbeat(
    request: Operations.ReportTaskRunnerHeartbeatRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ReportTaskRunnerHeartbeatError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ReportTaskRunnerHeartbeat"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetReportTaskRunnerHeartbeatSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ReportTaskRunnerHeartbeatError,
      },
      options,
    );
  }

  /**
   * Set Status
   *
   * @remarks
   * Requests that the status of the specified physical or logical pipeline objects be updated in
   * the specified pipeline. This update might not occur immediately, but is eventually consistent.
   * The status that can be set depends on the type of object (for example, DataNode or Activity).
   * You cannot perform this operation on FINISHED pipelines and attempting to do so returns
   * InvalidRequestException. POST / HTTP/1.1 Content-Type: application/x-amz-json-1.1 X-Amz-Target:
   * DataPipeline.SetStatus Content-Length: 100 Host: datapipeline.us-east-1.amazonaws.com
   * X-Amz-Date: Mon, 12 Nov 2012 17:49:52 GMT Authorization: AuthParams {"pipelineId":
   * "df-0634701J7KEXAMPLE", "objectIds": ["o-08600941GHJWMBR9E2"], "status": "pause"}
   * x-amzn-RequestId: e83b8ab7-076a-11e2-af6f-6bc7a6be60d9 Content-Type: application/x-amz-json-1.1
   * Content-Length: 0 Date: Mon, 12 Nov 2012 17:50:53 GMT Unexpected response: 200, OK, undefined
   *
   * @returns Success
   *
   * @throws {@link Operations.SetStatusError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDataPipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  setStatus(
    request: Operations.SetStatusRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.SetStatusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#SetStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSetStatusSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.SetStatusError,
      },
      options,
    );
  }

  /**
   * Set Task Status
   *
   * @remarks
   * Task runners call SetTaskStatus to notify AWS Data Pipeline that a task is completed and
   * provide information about the final status. A task runner makes this call regardless of whether
   * the task was sucessful. A task runner does not need to call SetTaskStatus for tasks that are
   * canceled by the web service during a call to ReportTaskProgress. POST / HTTP/1.1 Content-Type:
   * application/x-amz-json-1.1 X-Amz-Target: DataPipeline.SetTaskStatus Content-Length: 847 Host:
   * datapipeline.us-east-1.amazonaws.com X-Amz-Date: Mon, 12 Nov 2012 17:49:52 GMT Authorization:
   * AuthParams {"taskId":
   * "aaGgHT4LuH0T0Y0oLrJRjas5qH0d8cDPADxqq3tn+zCWGELkCdV2JprLreXm1oxeP5EFZHFLJ69kjSsLYE0iYHYBYVGBrB+E/pYq7ANEEeGJFnSBMRiXZVA+8UJ3OzcInvXeinqBmBaKwii7hnnKb/AXjXiNTXyxgydX1KAyg1AxkwBYG4cfPYMZbuEbQJFJvv5C/2+GVXz1w94nKYTeUeepwUOFOuRLS6JVtZoYwpF56E+Yfk1IcGpFOvCZ01B4Bkuu7x3J+MD/j6kJgZLAgbCJQtI3eiW3kdGmX0p0I2BdY1ZsX6b4UiSvM3OMj6NEHJCJL4E0ZfitnhCoe24Kvjo6C2hFbZq+ei/HPgSXBQMSagkr4vS9c0ChzxH2+LNYvec6bY4kymkaZI1dvOzmpa0FcnGf5AjSK4GpsViZ/ujz6zxFv81qBXzjF0/4M1775rjV1VUdyKaixiA/sJiACNezqZqETidp8d24BDPRhGsj6pBCrnelqGFrk/gXEXUsJ+xwMifRC8UVwiKekpAvHUywVk7Ku4jH/n3i2VoLRP6FXwpUbelu34iiZ9czpXyLtyPKwxa87dlrnRVURwkcVjOt2Mcrcaqe+cbWHvNR
   *
   * @returns Success
   *
   * @throws {@link Operations.SetTaskStatusError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDataPipelineError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  setTaskStatus(
    request: Operations.SetTaskStatusRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.SetTaskStatusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#SetTaskStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSetTaskStatusSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.SetTaskStatusError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type ActivatePipelineRequest = {
    xAmzTarget: XAmzTarget;
  };

  export class ActivatePipelineError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ActivatePipelineError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeactivatePipelineRequest = {
    xAmzTarget: XAmzTargetDeactivatePipeline;
  };

  export class DeactivatePipelineError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeactivatePipelineError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type EvaluateExpressionRequest = {
    xAmzTarget: XAmzTargetEvaluateExpression;
  };

  export class EvaluateExpressionError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<EvaluateExpressionError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PollForTaskRequest = {
    xAmzTarget: XAmzTargetPollForTask;
  };

  export class PollForTaskError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PollForTaskError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type QueryObjectsRequest = {
    xAmzTarget: XAmzTargetQueryObjects;
  };

  export class QueryObjectsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<QueryObjectsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ReportTaskProgressRequest = {
    xAmzTarget: XAmzTargetReportTaskProgress;
  };

  export class ReportTaskProgressError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ReportTaskProgressError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ReportTaskRunnerHeartbeatRequest = {
    xAmzTarget: XAmzTargetReportTaskRunnerHeartbeat;
  };

  export class ReportTaskRunnerHeartbeatError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ReportTaskRunnerHeartbeatError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type SetStatusRequest = {
    xAmzTarget: XAmzTargetSetStatus;
  };

  export class SetStatusError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<SetStatusError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type SetTaskStatusRequest = {
    xAmzTarget: XAmzTargetSetTaskStatus;
  };

  export class SetTaskStatusError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<SetTaskStatusError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
