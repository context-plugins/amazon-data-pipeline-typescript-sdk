<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 9 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-data-pipeline`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### activatePipeline

- **Signature**: `activatePipeline(request: Operations.ActivatePipelineRequest, options?: RequestOptions): ApiPromise<undefined, Operations.ActivatePipelineError>`
- **Wire**: `POST /#ActivatePipeline`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDataPipelineError` with `kind: "api"`, an instance of `Operations.ActivatePipelineError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ActivatePipelineRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTarget` | `xAmzTargetSchema` | `src/models/xamz-target.ts` |

### deactivatePipeline

- **Signature**: `deactivatePipeline(request: Operations.DeactivatePipelineRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DeactivatePipelineError>`
- **Wire**: `POST /#DeactivatePipeline`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDataPipelineError` with `kind: "api"`, an instance of `Operations.DeactivatePipelineError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeactivatePipelineRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeactivatePipeline` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeactivatePipeline` | `xAmzTargetDeactivatePipelineSchema` | `src/models/xamz-target-deactivate-pipeline.ts` |

### evaluateExpression

- **Signature**: `evaluateExpression(request: Operations.EvaluateExpressionRequest, options?: RequestOptions): ApiPromise<undefined, Operations.EvaluateExpressionError>`
- **Wire**: `POST /#EvaluateExpression`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDataPipelineError` with `kind: "api"`, an instance of `Operations.EvaluateExpressionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.EvaluateExpressionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetEvaluateExpression` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetEvaluateExpression` | `xAmzTargetEvaluateExpressionSchema` | `src/models/xamz-target-evaluate-expression.ts` |

### pollForTask

- **Signature**: `pollForTask(request: Operations.PollForTaskRequest, options?: RequestOptions): ApiPromise<undefined, Operations.PollForTaskError>`
- **Wire**: `POST /#PollForTask`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDataPipelineError` with `kind: "api"`, an instance of `Operations.PollForTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PollForTaskRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPollForTask` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPollForTask` | `xAmzTargetPollForTaskSchema` | `src/models/xamz-target-poll-for-task.ts` |

### queryObjects

- **Signature**: `queryObjects(request: Operations.QueryObjectsRequest, options?: RequestOptions): ApiPromise<undefined, Operations.QueryObjectsError>`
- **Wire**: `POST /#QueryObjects`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDataPipelineError` with `kind: "api"`, an instance of `Operations.QueryObjectsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.QueryObjectsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetQueryObjects` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetQueryObjects` | `xAmzTargetQueryObjectsSchema` | `src/models/xamz-target-query-objects.ts` |

### reportTaskProgress

- **Signature**: `reportTaskProgress(request: Operations.ReportTaskProgressRequest, options?: RequestOptions): ApiPromise<undefined, Operations.ReportTaskProgressError>`
- **Wire**: `POST /#ReportTaskProgress`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDataPipelineError` with `kind: "api"`, an instance of `Operations.ReportTaskProgressError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ReportTaskProgressRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetReportTaskProgress` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetReportTaskProgress` | `xAmzTargetReportTaskProgressSchema` | `src/models/xamz-target-report-task-progress.ts` |

### reportTaskRunnerHeartbeat

- **Signature**: `reportTaskRunnerHeartbeat(request: Operations.ReportTaskRunnerHeartbeatRequest, options?: RequestOptions): ApiPromise<undefined, Operations.ReportTaskRunnerHeartbeatError>`
- **Wire**: `POST /#ReportTaskRunnerHeartbeat`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDataPipelineError` with `kind: "api"`, an instance of `Operations.ReportTaskRunnerHeartbeatError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ReportTaskRunnerHeartbeatRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetReportTaskRunnerHeartbeat` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetReportTaskRunnerHeartbeat` | `xAmzTargetReportTaskRunnerHeartbeatSchema` | `src/models/xamz-target-report-task-runner-heartbeat.ts` |

### setStatus

- **Signature**: `setStatus(request: Operations.SetStatusRequest, options?: RequestOptions): ApiPromise<undefined, Operations.SetStatusError>`
- **Wire**: `POST /#SetStatus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDataPipelineError` with `kind: "api"`, an instance of `Operations.SetStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SetStatusRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetSetStatus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetSetStatus` | `xAmzTargetSetStatusSchema` | `src/models/xamz-target-set-status.ts` |

### setTaskStatus

- **Signature**: `setTaskStatus(request: Operations.SetTaskStatusRequest, options?: RequestOptions): ApiPromise<undefined, Operations.SetTaskStatusError>`
- **Wire**: `POST /#SetTaskStatus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDataPipelineError` with `kind: "api"`, an instance of `Operations.SetTaskStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SetTaskStatusRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetSetTaskStatus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetSetTaskStatus` | `xAmzTargetSetTaskStatusSchema` | `src/models/xamz-target-set-task-status.ts` |

