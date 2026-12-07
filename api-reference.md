# Reference

> Source: [AmazonDataPipelineClient](src/client.ts)

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>activatePipeline(request: Operations.ActivatePipelineRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ActivatePipelineError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Validates the specified pipeline and starts processing pipeline tasks. If the pipeline does not pass validation, activation fails. If you need to pause the pipeline to investigate an issue with a component, such as a data source or script, call DeactivatePipeline. To activate a finished pipeline, modify the end date for the pipeline and then activate it. POST / HTTP/1.1 Content-Type: application/x-amz-json-1.1 X-Amz-Target: DataPipeline.ActivatePipeline Content-Length: 39 Host: datapipeline.us-east-1.amazonaws.com X-Amz-Date: Mon, 12 Nov 2012 17:49:52 GMT Authorization: AuthParams {"pipelineId": "df-06372391ZG65EXAMPLE"} HTTP/1.1 200 x-amzn-RequestId: ee19d5bf-074e-11e2-af6f-6bc7a6be60d9 Content-Type: application/x-amz-json-1.1 Content-Length: 2 Date: Mon, 12 Nov 2012 17:50:53 GMT {}

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.activatePipeline({ xAmzTarget: XAmzTarget.DataPipelineActivatePipeline });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ActivatePipelineError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .activatePipeline({ xAmzTarget: XAmzTarget.DataPipelineActivatePipeline })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTarget](src/models/xamz-target.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.activatePipeline(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ActivatePipelineError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.activatePipeline(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ActivatePipelineError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataPipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deactivatePipeline(request: Operations.DeactivatePipelineRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DeactivatePipelineError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deactivates the specified running pipeline. The pipeline is set to the DEACTIVATING state until the deactivation process completes. To resume a deactivated pipeline, use ActivatePipeline. By default, the pipeline resumes from the last completed execution. Optionally, you can specify the date and time to resume the pipeline.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.deactivatePipeline({
    xAmzTarget: XAmzTargetDeactivatePipeline.DataPipelineDeactivatePipeline,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeactivatePipelineError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .deactivatePipeline({ xAmzTarget: XAmzTargetDeactivatePipeline.DataPipelineDeactivatePipeline })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeactivatePipeline](src/models/xamz-target-deactivate-pipeline.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deactivatePipeline(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DeactivatePipelineError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deactivatePipeline(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DeactivatePipelineError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataPipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>evaluateExpression(request: Operations.EvaluateExpressionRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.EvaluateExpressionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Task runners call EvaluateExpression to evaluate a string in the context of the specified object. For example, a task runner can evaluate SQL queries stored in Amazon S3. POST / HTTP/1.1 Content-Type: application/x-amz-json-1.1 X-Amz-Target: DataPipeline.DescribePipelines Content-Length: 164 Host: datapipeline.us-east-1.amazonaws.com X-Amz-Date: Mon, 12 Nov 2012 17:49:52 GMT Authorization: AuthParams {"pipelineId": "df-08785951KAKJEXAMPLE", "objectId": "Schedule", "expression": "Transform started at #{startDateTime} and finished at #{endDateTime}"} x-amzn-RequestId: 02870eb7-0736-11e2-af6f-6bc7a6be60d9 Content-Type: application/x-amz-json-1.1 Content-Length: 103 Date: Mon, 12 Nov 2012 17:50:53 GMT {"evaluatedExpression": "Transform started at 2012-12-12T00:00:00 and finished at 2012-12-21T18:00:00"}

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.evaluateExpression({
    xAmzTarget: XAmzTargetEvaluateExpression.DataPipelineEvaluateExpression,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.EvaluateExpressionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .evaluateExpression({ xAmzTarget: XAmzTargetEvaluateExpression.DataPipelineEvaluateExpression })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetEvaluateExpression](src/models/xamz-target-evaluate-expression.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.evaluateExpression(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.EvaluateExpressionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.evaluateExpression(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.EvaluateExpressionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataPipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>pollForTask(request: Operations.PollForTaskRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.PollForTaskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Task runners call PollForTask to receive a task to perform from AWS Data Pipeline. The task runner specifies which tasks it can perform by setting a value for the workerGroup parameter. The task returned can come from any of the pipelines that match the workerGroup value passed in by the task runner and that was launched using the IAM user credentials specified by the task runner. If tasks are ready in the work queue, PollForTask returns a response immediately. If no tasks are available in the queue, PollForTask uses long-polling and holds on to a poll connection for up to a 90 seconds, during which time the first newly scheduled task is handed to the task runner. To accomodate this, set the socket timeout in your task runner to 90 seconds. The task runner should not call PollForTask again on the same workerGroup until it receives a response, and this can take up to 90 seconds. POST / HTTP/1.1 Content-Type: application/x-amz-json-1.1 X-Amz-Target: DataPipeline.PollForTask Content-Length: 59 Host: datapipeline.us-east-1.amazonaws.com X-Amz-Date: Mon, 12 Nov 2012 17:49:52 GMT Authorization: AuthParams {"workerGroup": "MyworkerGroup", "hostname": "example.com"} x-amzn-RequestId: 41c71

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.pollForTask({ xAmzTarget: XAmzTargetPollForTask.DataPipelinePollForTask });
} catch (err) {
  // TODO: Handle 'err' of type Operations.PollForTaskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .pollForTask({ xAmzTarget: XAmzTargetPollForTask.DataPipelinePollForTask })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPollForTask](src/models/xamz-target-poll-for-task.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.pollForTask(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.PollForTaskError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.pollForTask(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.PollForTaskError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataPipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>queryObjects(request: Operations.QueryObjectsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.QueryObjectsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Queries the specified pipeline for the names of objects that match the specified set of conditions. POST / HTTP/1.1 Content-Type: application/x-amz-json-1.1 X-Amz-Target: DataPipeline.QueryObjects Content-Length: 123 Host: datapipeline.us-east-1.amazonaws.com X-Amz-Date: Mon, 12 Nov 2012 17:49:52 GMT Authorization: AuthParams {"pipelineId": "df-06372391ZG65EXAMPLE", "query": {"selectors": [ ] }, "sphere": "INSTANCE", "marker": "", "limit": 10} x-amzn-RequestId: 14d704c1-0775-11e2-af6f-6bc7a6be60d9 Content-Type: application/x-amz-json-1.1 Content-Length: 72 Date: Mon, 12 Nov 2012 17:50:53 GMT {"hasMoreResults": false, "ids": ["@SayHello_1_2012-09-25T17:00:00"] }

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.queryObjects({ xAmzTarget: XAmzTargetQueryObjects.DataPipelineQueryObjects });
} catch (err) {
  // TODO: Handle 'err' of type Operations.QueryObjectsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .queryObjects({ xAmzTarget: XAmzTargetQueryObjects.DataPipelineQueryObjects })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetQueryObjects](src/models/xamz-target-query-objects.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.queryObjects(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.QueryObjectsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.queryObjects(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.QueryObjectsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataPipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>reportTaskProgress(request: Operations.ReportTaskProgressRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ReportTaskProgressError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Task runners call ReportTaskProgress when assigned a task to acknowledge that it has the task. If the web service does not receive this acknowledgement within 2 minutes, it assigns the task in a subsequent PollForTask call. After this initial acknowledgement, the task runner only needs to report progress every 15 minutes to maintain its ownership of the task. You can change this reporting time from 15 minutes by specifying a reportProgressTimeout field in your pipeline. If a task runner does not report its status after 5 minutes, AWS Data Pipeline assumes that the task runner is unable to process the task and reassigns the task in a subsequent response to PollForTask. Task runners should call ReportTaskProgress every 60 seconds. POST / HTTP/1.1 Content-Type: application/x-amz-json-1.1 X-Amz-Target: DataPipeline.ReportTaskProgress Content-Length: 832 Host: datapipeline.us-east-1.amazonaws.com X-Amz-Date: Mon, 12 Nov 2012 17:49:52 GMT Authorization: AuthParams {"taskId": "aaGgHT4LuH0T0Y0oLrJRjas5qH0d8cDPADxqq3tn+zCWGELkCdV2JprLreXm1oxeP5EFZHFLJ69kjSsLYE0iYHYBYVGBrB+E/pYq7ANEEeGJFnSBMRiXZVA+8UJ3OzcInvXeinqBmBaKwii7hnnKb/AXjXiNTXyxgydX1KAyg1AxkwBYG4cfPYMZbuEbQJFJvv5C/2+GVXz1w94nKYTeUee

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.reportTaskProgress({
    xAmzTarget: XAmzTargetReportTaskProgress.DataPipelineReportTaskProgress,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ReportTaskProgressError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .reportTaskProgress({ xAmzTarget: XAmzTargetReportTaskProgress.DataPipelineReportTaskProgress })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetReportTaskProgress](src/models/xamz-target-report-task-progress.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.reportTaskProgress(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ReportTaskProgressError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.reportTaskProgress(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ReportTaskProgressError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataPipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>reportTaskRunnerHeartbeat(request: Operations.ReportTaskRunnerHeartbeatRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ReportTaskRunnerHeartbeatError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Task runners call ReportTaskRunnerHeartbeat every 15 minutes to indicate that they are operational. If the AWS Data Pipeline Task Runner is launched on a resource managed by AWS Data Pipeline, the web service can use this call to detect when the task runner application has failed and restart a new instance. POST / HTTP/1.1 Content-Type: application/x-amz-json-1.1 X-Amz-Target: DataPipeline.ReportTaskRunnerHeartbeat Content-Length: 84 Host: datapipeline.us-east-1.amazonaws.com X-Amz-Date: Mon, 12 Nov 2012 17:49:52 GMT Authorization: AuthParams {"taskrunnerId": "1234567890", "workerGroup": "wg-12345", "hostname": "example.com"} Status: x-amzn-RequestId: b3104dc5-0734-11e2-af6f-6bc7a6be60d9 Content-Type: application/x-amz-json-1.1 Content-Length: 20 Date: Mon, 12 Nov 2012 17:50:53 GMT {"terminate": false}

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.reportTaskRunnerHeartbeat({
    xAmzTarget: XAmzTargetReportTaskRunnerHeartbeat.DataPipelineReportTaskRunnerHeartbeat,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ReportTaskRunnerHeartbeatError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .reportTaskRunnerHeartbeat({
    xAmzTarget: XAmzTargetReportTaskRunnerHeartbeat.DataPipelineReportTaskRunnerHeartbeat,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetReportTaskRunnerHeartbeat](src/models/xamz-target-report-task-runner-heartbeat.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.reportTaskRunnerHeartbeat(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ReportTaskRunnerHeartbeatError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.reportTaskRunnerHeartbeat(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ReportTaskRunnerHeartbeatError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataPipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>setStatus(request: Operations.SetStatusRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.SetStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Requests that the status of the specified physical or logical pipeline objects be updated in the specified pipeline. This update might not occur immediately, but is eventually consistent. The status that can be set depends on the type of object (for example, DataNode or Activity). You cannot perform this operation on FINISHED pipelines and attempting to do so returns InvalidRequestException. POST / HTTP/1.1 Content-Type: application/x-amz-json-1.1 X-Amz-Target: DataPipeline.SetStatus Content-Length: 100 Host: datapipeline.us-east-1.amazonaws.com X-Amz-Date: Mon, 12 Nov 2012 17:49:52 GMT Authorization: AuthParams {"pipelineId": "df-0634701J7KEXAMPLE", "objectIds": ["o-08600941GHJWMBR9E2"], "status": "pause"} x-amzn-RequestId: e83b8ab7-076a-11e2-af6f-6bc7a6be60d9 Content-Type: application/x-amz-json-1.1 Content-Length: 0 Date: Mon, 12 Nov 2012 17:50:53 GMT Unexpected response: 200, OK, undefined

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.setStatus({ xAmzTarget: XAmzTargetSetStatus.DataPipelineSetStatus });
} catch (err) {
  // TODO: Handle 'err' of type Operations.SetStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .setStatus({ xAmzTarget: XAmzTargetSetStatus.DataPipelineSetStatus })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetSetStatus](src/models/xamz-target-set-status.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.setStatus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.SetStatusError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.setStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.SetStatusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataPipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>setTaskStatus(request: Operations.SetTaskStatusRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.SetTaskStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Task runners call SetTaskStatus to notify AWS Data Pipeline that a task is completed and provide information about the final status. A task runner makes this call regardless of whether the task was sucessful. A task runner does not need to call SetTaskStatus for tasks that are canceled by the web service during a call to ReportTaskProgress. POST / HTTP/1.1 Content-Type: application/x-amz-json-1.1 X-Amz-Target: DataPipeline.SetTaskStatus Content-Length: 847 Host: datapipeline.us-east-1.amazonaws.com X-Amz-Date: Mon, 12 Nov 2012 17:49:52 GMT Authorization: AuthParams {"taskId": "aaGgHT4LuH0T0Y0oLrJRjas5qH0d8cDPADxqq3tn+zCWGELkCdV2JprLreXm1oxeP5EFZHFLJ69kjSsLYE0iYHYBYVGBrB+E/pYq7ANEEeGJFnSBMRiXZVA+8UJ3OzcInvXeinqBmBaKwii7hnnKb/AXjXiNTXyxgydX1KAyg1AxkwBYG4cfPYMZbuEbQJFJvv5C/2+GVXz1w94nKYTeUeepwUOFOuRLS6JVtZoYwpF56E+Yfk1IcGpFOvCZ01B4Bkuu7x3J+MD/j6kJgZLAgbCJQtI3eiW3kdGmX0p0I2BdY1ZsX6b4UiSvM3OMj6NEHJCJL4E0ZfitnhCoe24Kvjo6C2hFbZq+ei/HPgSXBQMSagkr4vS9c0ChzxH2+LNYvec6bY4kymkaZI1dvOzmpa0FcnGf5AjSK4GpsViZ/ujz6zxFv81qBXzjF0/4M1775rjV1VUdyKaixiA/sJiACNezqZqETidp8d24BDPRhGsj6pBCrnelqGFrk/gXEXUsJ+xwMifRC8UVwiKekpAvHUywVk7Ku4jH/n3i2VoLRP6FXwpUbelu34iiZ9czpXyLtyPKwxa87dlrnRVURwkcVjOt2Mcrcaqe+cbWHvNR

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.setTaskStatus({ xAmzTarget: XAmzTargetSetTaskStatus.DataPipelineSetTaskStatus });
} catch (err) {
  // TODO: Handle 'err' of type Operations.SetTaskStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .setTaskStatus({ xAmzTarget: XAmzTargetSetTaskStatus.DataPipelineSetTaskStatus })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetSetTaskStatus](src/models/xamz-target-set-task-status.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.setTaskStatus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.SetTaskStatusError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.setTaskStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.SetTaskStatusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataPipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## PipelineObjects

> Source: [PipelineObjects](src/resources/pipeline-objects.ts)

<details>
<summary><code>getPipelineDefinition(request: PipelineObjects.GetPipelineDefinitionRequest, options?: RequestOptions): ApiPromise&lt;undefined, PipelineObjects.GetPipelineDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the definition of the specified pipeline. You can call GetPipelineDefinition to retrieve the pipeline definition that you provided using PutPipelineDefinition. POST / HTTP/1.1 Content-Type: application/x-amz-json-1.1 X-Amz-Target: DataPipeline.GetPipelineDefinition Content-Length: 40 Host: datapipeline.us-east-1.amazonaws.com X-Amz-Date: Mon, 12 Nov 2012 17:49:52 GMT Authorization: AuthParams {"pipelineId": "df-06372391ZG65EXAMPLE"} x-amzn-RequestId: e28309e5-0776-11e2-8a14-21bb8a1f50ef Content-Type: application/x-amz-json-1.1 Content-Length: 890 Date: Mon, 12 Nov 2012 17:50:53 GMT {"pipelineObjects": [ {"fields": [ {"key": "workerGroup", "stringValue": "workerGroup"} ], "id": "Default", "name": "Default"}, {"fields": [ {"key": "startDateTime", "stringValue": "2012-09-25T17:00:00"}, {"key": "type", "stringValue": "Schedule"}, {"key": "period", "stringValue": "1 hour"}, {"key": "endDateTime", "stringValue": "2012-09-25T18:00:00"} ], "id": "Schedule", "name": "Schedule"}, {"fields": [ {"key": "schedule", "refValue": "Schedule"}, {"key": "command", "stringValue": "echo hello"}, {"key": "parent", "refValue": "Default"}, {"key": "type", "stringValue": "ShellCommandActivity"} ], "id

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.pipelineObjects.getPipelineDefinition({
    xAmzTarget: XAmzTargetAwsDataPipelinePipelineObjectsApi.DataPipelineGetPipelineDefinition,
  });
} catch (err) {
  // TODO: Handle 'err' of type PipelineObjects.GetPipelineDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pipelineObjects
  .getPipelineDefinition({
    xAmzTarget: XAmzTargetAwsDataPipelinePipelineObjectsApi.DataPipelineGetPipelineDefinition,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsDataPipelinePipelineObjectsApi](src/models/xamz-target-aws-data-pipeline-pipeline-objects-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pipelineObjects.getPipelineDefinition(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[PipelineObjects.GetPipelineDefinitionError](src/resources/pipeline-objects.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pipelineObjects.getPipelineDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, PipelineObjects.GetPipelineDefinitionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataPipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putPipelineDefinition(request: PipelineObjects.PutPipelineDefinitionRequest, options?: RequestOptions): ApiPromise&lt;undefined, PipelineObjects.PutPipelineDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds tasks, schedules, and preconditions to the specified pipeline. You can use PutPipelineDefinition to populate a new pipeline. PutPipelineDefinition also validates the configuration as it adds it to the pipeline. Changes to the pipeline are saved unless one of the following three validation errors exists in the pipeline. An object is missing a name or identifier field. A string or reference field is empty. The number of objects in the pipeline exceeds the maximum allowed objects. The pipeline is in a FINISHED state. Pipeline object definitions are passed to the PutPipelineDefinition action and returned by the GetPipelineDefinition action. Example 1 This example sets an valid pipeline configuration and returns success. POST / HTTP/1.1 Content-Type: application/x-amz-json-1.1 X-Amz-Target: DataPipeline.PutPipelineDefinition Content-Length: 914 Host: datapipeline.us-east-1.amazonaws.com X-Amz-Date: Mon, 12 Nov 2012 17:49:52 GMT Authorization: AuthParams {"pipelineId": "df-0937003356ZJEXAMPLE", "pipelineObjects": [ {"id": "Default", "name": "Default", "fields": [ {"key": "workerGroup", "stringValue": "workerGroup"} ] }, {"id": "Schedule", "name": "Schedule", "fields": [ {"key": "sta

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.pipelineObjects.putPipelineDefinition({
    xAmzTarget: XAmzTargetPutPipelineDefinition.DataPipelinePutPipelineDefinition,
  });
} catch (err) {
  // TODO: Handle 'err' of type PipelineObjects.PutPipelineDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pipelineObjects
  .putPipelineDefinition({ xAmzTarget: XAmzTargetPutPipelineDefinition.DataPipelinePutPipelineDefinition })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutPipelineDefinition](src/models/xamz-target-put-pipeline-definition.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pipelineObjects.putPipelineDefinition(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[PipelineObjects.PutPipelineDefinitionError](src/resources/pipeline-objects.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pipelineObjects.putPipelineDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, PipelineObjects.PutPipelineDefinitionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataPipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>validatePipelineDefinition(request: PipelineObjects.ValidatePipelineDefinitionRequest, options?: RequestOptions): ApiPromise&lt;undefined, PipelineObjects.ValidatePipelineDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Validates the specified pipeline definition to ensure that it is well formed and can be run without error. Example 1 This example sets an valid pipeline configuration and returns success. POST / HTTP/1.1 Content-Type: application/x-amz-json-1.1 X-Amz-Target: DataPipeline.ValidatePipelineDefinition Content-Length: 936 Host: datapipeline.us-east-1.amazonaws.com X-Amz-Date: Mon, 12 Nov 2012 17:49:52 GMT Authorization: AuthParams {"pipelineId": "df-06372391ZG65EXAMPLE", "pipelineObjects": [ {"id": "Default", "name": "Default", "fields": [ {"key": "workerGroup", "stringValue": "MyworkerGroup"} ] }, {"id": "Schedule", "name": "Schedule", "fields": [ {"key": "startDateTime", "stringValue": "2012-09-25T17:00:00"}, {"key": "type", "stringValue": "Schedule"}, {"key": "period", "stringValue": "1 hour"}, {"key": "endDateTime", "stringValue": "2012-09-25T18:00:00"} ] }, {"id": "SayHello", "name": "SayHello", "fields": [ {"key": "type", "stringValue": "ShellCommandActivity"}, {"key": "command", "stringValue": "echo hello"}, {"key": "parent", "refValue": "Default"}, {"key": "schedule", "refValue": "Schedule"} ] } ] } x-amzn-RequestId: 92c9f347-0776-11e2-8a14-21bb8a1f50ef Content-Type: application

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.pipelineObjects.validatePipelineDefinition({
    xAmzTarget: XAmzTargetValidatePipelineDefinition.DataPipelineValidatePipelineDefinition,
  });
} catch (err) {
  // TODO: Handle 'err' of type PipelineObjects.ValidatePipelineDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pipelineObjects
  .validatePipelineDefinition({
    xAmzTarget: XAmzTargetValidatePipelineDefinition.DataPipelineValidatePipelineDefinition,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetValidatePipelineDefinition](src/models/xamz-target-validate-pipeline-definition.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pipelineObjects.validatePipelineDefinition(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[PipelineObjects.ValidatePipelineDefinitionError](src/resources/pipeline-objects.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pipelineObjects.validatePipelineDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, PipelineObjects.ValidatePipelineDefinitionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataPipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## PipelineRuns

> Source: [PipelineRuns](src/resources/pipeline-runs.ts)

<details>
<summary><code>activatePipeline2(request: PipelineRuns.ActivatePipeline2Request, options?: RequestOptions): ApiPromise&lt;undefined, PipelineRuns.ActivatePipeline2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Validates the specified pipeline and starts processing pipeline tasks. If the pipeline does not pass validation, activation fails. If you need to pause the pipeline to investigate an issue with a component, such as a data source or script, call DeactivatePipeline. To activate a finished pipeline, modify the end date for the pipeline and then activate it. POST / HTTP/1.1 Content-Type: application/x-amz-json-1.1 X-Amz-Target: DataPipeline.ActivatePipeline Content-Length: 39 Host: datapipeline.us-east-1.amazonaws.com X-Amz-Date: Mon, 12 Nov 2012 17:49:52 GMT Authorization: AuthParams {"pipelineId": "df-06372391ZG65EXAMPLE"} HTTP/1.1 200 x-amzn-RequestId: ee19d5bf-074e-11e2-af6f-6bc7a6be60d9 Content-Type: application/x-amz-json-1.1 Content-Length: 2 Date: Mon, 12 Nov 2012 17:50:53 GMT {}

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.pipelineRuns.activatePipeline2({ xAmzTarget: XAmzTarget.DataPipelineActivatePipeline });
} catch (err) {
  // TODO: Handle 'err' of type PipelineRuns.ActivatePipeline2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pipelineRuns
  .activatePipeline2({ xAmzTarget: XAmzTarget.DataPipelineActivatePipeline })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTarget](src/models/xamz-target.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pipelineRuns.activatePipeline2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[PipelineRuns.ActivatePipeline2Error](src/resources/pipeline-runs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pipelineRuns.activatePipeline2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, PipelineRuns.ActivatePipeline2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataPipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deactivatePipeline2(request: PipelineRuns.DeactivatePipeline2Request, options?: RequestOptions): ApiPromise&lt;undefined, PipelineRuns.DeactivatePipeline2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deactivates the specified running pipeline. The pipeline is set to the DEACTIVATING state until the deactivation process completes. To resume a deactivated pipeline, use ActivatePipeline. By default, the pipeline resumes from the last completed execution. Optionally, you can specify the date and time to resume the pipeline.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.pipelineRuns.deactivatePipeline2({
    xAmzTarget: XAmzTargetDeactivatePipeline.DataPipelineDeactivatePipeline,
  });
} catch (err) {
  // TODO: Handle 'err' of type PipelineRuns.DeactivatePipeline2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pipelineRuns
  .deactivatePipeline2({ xAmzTarget: XAmzTargetDeactivatePipeline.DataPipelineDeactivatePipeline })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeactivatePipeline](src/models/xamz-target-deactivate-pipeline.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pipelineRuns.deactivatePipeline2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[PipelineRuns.DeactivatePipeline2Error](src/resources/pipeline-runs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pipelineRuns.deactivatePipeline2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, PipelineRuns.DeactivatePipeline2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataPipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeObjects(request: PipelineRuns.DescribeObjectsRequest, options?: RequestOptions): ApiPromise&lt;undefined, PipelineRuns.DescribeObjectsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the object definitions for a set of objects associated with the pipeline. Object definitions are composed of a set of fields that define the properties of the object. POST / HTTP/1.1 Content-Type: application/x-amz-json-1.1 X-Amz-Target: DataPipeline.DescribeObjects Content-Length: 98 Host: datapipeline.us-east-1.amazonaws.com X-Amz-Date: Mon, 12 Nov 2012 17:49:52 GMT Authorization: AuthParams {"pipelineId": "df-06372391ZG65EXAMPLE", "objectIds": ["Schedule"], "evaluateExpressions": true} x-amzn-RequestId: 4c18ea5d-0777-11e2-8a14-21bb8a1f50ef Content-Type: application/x-amz-json-1.1 Content-Length: 1488 Date: Mon, 12 Nov 2012 17:50:53 GMT {"hasMoreResults": false, "pipelineObjects": [ {"fields": [ {"key": "startDateTime", "stringValue": "2012-12-12T00:00:00"}, {"key": "parent", "refValue": "Default"}, {"key": "@sphere", "stringValue": "COMPONENT"}, {"key": "type", "stringValue": "Schedule"}, {"key": "period", "stringValue": "1 hour"}, {"key": "endDateTime", "stringValue": "2012-12-21T18:00:00"}, {"key": "@version", "stringValue": "1"}, {"key": "@status", "stringValue": "PENDING"}, {"key": "@pipelineId", "stringValue": "df-06372391ZG65EXAMPLE"} ], "id": "Schedule", "name": "Sch

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.pipelineRuns.describeObjects({
    xAmzTarget: XAmzTargetDescribeObjects.DataPipelineDescribeObjects,
  });
} catch (err) {
  // TODO: Handle 'err' of type PipelineRuns.DescribeObjectsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pipelineRuns
  .describeObjects({ xAmzTarget: XAmzTargetDescribeObjects.DataPipelineDescribeObjects })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeObjects](src/models/xamz-target-describe-objects.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pipelineRuns.describeObjects(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[PipelineRuns.DescribeObjectsError](src/resources/pipeline-runs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pipelineRuns.describeObjects(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, PipelineRuns.DescribeObjectsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataPipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>queryObjects2(request: PipelineRuns.QueryObjects2Request, options?: RequestOptions): ApiPromise&lt;undefined, PipelineRuns.QueryObjects2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Queries the specified pipeline for the names of objects that match the specified set of conditions. POST / HTTP/1.1 Content-Type: application/x-amz-json-1.1 X-Amz-Target: DataPipeline.QueryObjects Content-Length: 123 Host: datapipeline.us-east-1.amazonaws.com X-Amz-Date: Mon, 12 Nov 2012 17:49:52 GMT Authorization: AuthParams {"pipelineId": "df-06372391ZG65EXAMPLE", "query": {"selectors": [ ] }, "sphere": "INSTANCE", "marker": "", "limit": 10} x-amzn-RequestId: 14d704c1-0775-11e2-af6f-6bc7a6be60d9 Content-Type: application/x-amz-json-1.1 Content-Length: 72 Date: Mon, 12 Nov 2012 17:50:53 GMT {"hasMoreResults": false, "ids": ["@SayHello_1_2012-09-25T17:00:00"] }

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.pipelineRuns.queryObjects2({ xAmzTarget: XAmzTargetQueryObjects.DataPipelineQueryObjects });
} catch (err) {
  // TODO: Handle 'err' of type PipelineRuns.QueryObjects2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pipelineRuns
  .queryObjects2({ xAmzTarget: XAmzTargetQueryObjects.DataPipelineQueryObjects })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetQueryObjects](src/models/xamz-target-query-objects.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pipelineRuns.queryObjects2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[PipelineRuns.QueryObjects2Error](src/resources/pipeline-runs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pipelineRuns.queryObjects2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, PipelineRuns.QueryObjects2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataPipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Pipelines

> Source: [Pipelines](src/resources/pipelines.ts)

<details>
<summary><code>createPipeline(request: Pipelines.CreatePipelineRequest, options?: RequestOptions): ApiPromise&lt;undefined, Pipelines.CreatePipelineError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new, empty pipeline. Use PutPipelineDefinition to populate the pipeline. POST / HTTP/1.1 Content-Type: application/x-amz-json-1.1 X-Amz-Target: DataPipeline.CreatePipeline Content-Length: 91 Host: datapipeline.us-east-1.amazonaws.com X-Amz-Date: Mon, 12 Nov 2012 17:49:52 GMT Authorization: AuthParams {"name": "myPipeline", "uniqueId": "123456789", "description": "This is my first pipeline"} HTTP/1.1 200 x-amzn-RequestId: b16911ce-0774-11e2-af6f-6bc7a6be60d9 Content-Type: application/x-amz-json-1.1 Content-Length: 40 Date: Mon, 12 Nov 2012 17:50:53 GMT {"pipelineId": "df-06372391ZG65EXAMPLE"}

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.pipelines.createPipeline({
    xAmzTarget: XAmzTargetAwsDataPipelinePipelinesApi.DataPipelineCreatePipeline,
  });
} catch (err) {
  // TODO: Handle 'err' of type Pipelines.CreatePipelineError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pipelines
  .createPipeline({ xAmzTarget: XAmzTargetAwsDataPipelinePipelinesApi.DataPipelineCreatePipeline })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsDataPipelinePipelinesApi](src/models/xamz-target-aws-data-pipeline-pipelines-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pipelines.createPipeline(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Pipelines.CreatePipelineError](src/resources/pipelines.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pipelines.createPipeline(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Pipelines.CreatePipelineError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataPipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deletePipeline(request: Pipelines.DeletePipelineRequest, options?: RequestOptions): ApiPromise&lt;undefined, Pipelines.DeletePipelineError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a pipeline, its pipeline definition, and its run history. AWS Data Pipeline attempts to cancel instances associated with the pipeline that are currently being processed by task runners. Deleting a pipeline cannot be undone. You cannot query or restore a deleted pipeline. To temporarily pause a pipeline instead of deleting it, call SetStatus with the status set to PAUSE on individual components. Components that are paused by SetStatus can be resumed. POST / HTTP/1.1 Content-Type: application/x-amz-json-1.1 X-Amz-Target: DataPipeline.DeletePipeline Content-Length: 50 Host: datapipeline.us-east-1.amazonaws.com X-Amz-Date: Mon, 12 Nov 2012 17:49:52 GMT Authorization: AuthParams {"pipelineId": "df-06372391ZG65EXAMPLE"} x-amzn-RequestId: b7a88c81-0754-11e2-af6f-6bc7a6be60d9 Content-Type: application/x-amz-json-1.1 Content-Length: 0 Date: Mon, 12 Nov 2012 17:50:53 GMT Unexpected response: 200, OK, undefined

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.pipelines.deletePipeline({ xAmzTarget: XAmzTargetDeletePipeline.DataPipelineDeletePipeline });
} catch (err) {
  // TODO: Handle 'err' of type Pipelines.DeletePipelineError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pipelines
  .deletePipeline({ xAmzTarget: XAmzTargetDeletePipeline.DataPipelineDeletePipeline })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeletePipeline](src/models/xamz-target-delete-pipeline.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pipelines.deletePipeline(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Pipelines.DeletePipelineError](src/resources/pipelines.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pipelines.deletePipeline(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Pipelines.DeletePipelineError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataPipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describePipelines(request: Pipelines.DescribePipelinesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Pipelines.DescribePipelinesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves metadata about one or more pipelines. The information retrieved includes the name of the pipeline, the pipeline identifier, its current state, and the user account that owns the pipeline. Using account credentials, you can retrieve metadata about pipelines that you or your IAM users have created. If you are using an IAM user account, you can retrieve metadata about only those pipelines for which you have read permissions. To retrieve the full pipeline definition instead of metadata about the pipeline, call GetPipelineDefinition. POST / HTTP/1.1 Content-Type: application/x-amz-json-1.1 X-Amz-Target: DataPipeline.DescribePipelines Content-Length: 70 Host: datapipeline.us-east-1.amazonaws.com X-Amz-Date: Mon, 12 Nov 2012 17:49:52 GMT Authorization: AuthParams {"pipelineIds": ["df-08785951KAKJEXAMPLE"] } x-amzn-RequestId: 02870eb7-0736-11e2-af6f-6bc7a6be60d9 Content-Type: application/x-amz-json-1.1 Content-Length: 767 Date: Mon, 12 Nov 2012 17:50:53 GMT {"pipelineDescriptionList": [ {"description": "This is my first pipeline", "fields": [ {"key": "@pipelineState", "stringValue": "SCHEDULED"}, {"key": "description", "stringValue": "This is my first pipeline"}, {"key": "name", 

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.pipelines.describePipelines({
    xAmzTarget: XAmzTargetDescribePipelines.DataPipelineDescribePipelines,
  });
} catch (err) {
  // TODO: Handle 'err' of type Pipelines.DescribePipelinesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pipelines
  .describePipelines({ xAmzTarget: XAmzTargetDescribePipelines.DataPipelineDescribePipelines })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribePipelines](src/models/xamz-target-describe-pipelines.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pipelines.describePipelines(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Pipelines.DescribePipelinesError](src/resources/pipelines.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pipelines.describePipelines(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Pipelines.DescribePipelinesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataPipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPipelines(request: Pipelines.ListPipelinesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Pipelines.ListPipelinesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the pipeline identifiers for all active pipelines that you have permission to access. POST / HTTP/1.1 Content-Type: application/x-amz-json-1.1 X-Amz-Target: DataPipeline.ListPipelines Content-Length: 14 Host: datapipeline.us-east-1.amazonaws.com X-Amz-Date: Mon, 12 Nov 2012 17:49:52 GMT Authorization: AuthParams {} Status: x-amzn-RequestId: b3104dc5-0734-11e2-af6f-6bc7a6be60d9 Content-Type: application/x-amz-json-1.1 Content-Length: 39 Date: Mon, 12 Nov 2012 17:50:53 GMT {"PipelineIdList": [ {"id": "df-08785951KAKJEXAMPLE", "name": "MyPipeline"}, {"id": "df-08662578ISYEXAMPLE", "name": "MySecondPipeline"} ] }

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.pipelines.listPipelines({ xAmzTarget: XAmzTargetListPipelines.DataPipelineListPipelines });
} catch (err) {
  // TODO: Handle 'err' of type Pipelines.ListPipelinesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pipelines
  .listPipelines({ xAmzTarget: XAmzTargetListPipelines.DataPipelineListPipelines })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListPipelines](src/models/xamz-target-list-pipelines.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pipelines.listPipelines(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Pipelines.ListPipelinesError](src/resources/pipelines.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pipelines.listPipelines(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Pipelines.ListPipelinesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataPipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tags

> Source: [Tags](src/resources/tags.ts)

<details>
<summary><code>addTags(request: Tags.AddTagsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Tags.AddTagsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds or modifies tags for the specified pipeline.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tags.addTags({ xAmzTarget: XAmzTargetAwsDataPipelineTagsApi.DataPipelineAddTags });
} catch (err) {
  // TODO: Handle 'err' of type Tags.AddTagsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .addTags({ xAmzTarget: XAmzTargetAwsDataPipelineTagsApi.DataPipelineAddTags })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsDataPipelineTagsApi](src/models/xamz-target-aws-data-pipeline-tags-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.addTags(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Tags.AddTagsError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.addTags(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Tags.AddTagsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataPipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeTags(request: Tags.RemoveTagsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Tags.RemoveTagsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes existing tags from the specified pipeline.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tags.removeTags({ xAmzTarget: XAmzTargetRemoveTags.DataPipelineRemoveTags });
} catch (err) {
  // TODO: Handle 'err' of type Tags.RemoveTagsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .removeTags({ xAmzTarget: XAmzTargetRemoveTags.DataPipelineRemoveTags })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRemoveTags](src/models/xamz-target-remove-tags.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.removeTags(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Tags.RemoveTagsError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.removeTags(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Tags.RemoveTagsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDataPipelineError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

