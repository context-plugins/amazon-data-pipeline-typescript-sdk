<!-- Generated file — do not edit; regenerated with the SDK. -->

# PipelineRuns — operations

Accessor: `client.pipelineRuns` · Source: `src/resources/pipeline-runs.ts` · 4 operations · Request and error types: namespace `PipelineRuns`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-data-pipeline`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### activatePipeline2

- **Signature**: `activatePipeline2(request: PipelineRuns.ActivatePipeline2Request, options?: RequestOptions): ApiPromise<undefined, PipelineRuns.ActivatePipeline2Error>`
- **Wire**: `POST /#ActivatePipeline`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDataPipelineError` with `kind: "api"`, an instance of `PipelineRuns.ActivatePipeline2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PipelineRuns.ActivatePipeline2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTarget` | `xAmzTargetSchema` | `src/models/xamz-target.ts` |

### deactivatePipeline2

- **Signature**: `deactivatePipeline2(request: PipelineRuns.DeactivatePipeline2Request, options?: RequestOptions): ApiPromise<undefined, PipelineRuns.DeactivatePipeline2Error>`
- **Wire**: `POST /#DeactivatePipeline`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDataPipelineError` with `kind: "api"`, an instance of `PipelineRuns.DeactivatePipeline2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PipelineRuns.DeactivatePipeline2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeactivatePipeline` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeactivatePipeline` | `xAmzTargetDeactivatePipelineSchema` | `src/models/xamz-target-deactivate-pipeline.ts` |

### describeObjects

- **Signature**: `describeObjects(request: PipelineRuns.DescribeObjectsRequest, options?: RequestOptions): ApiPromise<undefined, PipelineRuns.DescribeObjectsError>`
- **Wire**: `POST /#DescribeObjects`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDataPipelineError` with `kind: "api"`, an instance of `PipelineRuns.DescribeObjectsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PipelineRuns.DescribeObjectsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeObjects` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeObjects` | `xAmzTargetDescribeObjectsSchema` | `src/models/xamz-target-describe-objects.ts` |

### queryObjects2

- **Signature**: `queryObjects2(request: PipelineRuns.QueryObjects2Request, options?: RequestOptions): ApiPromise<undefined, PipelineRuns.QueryObjects2Error>`
- **Wire**: `POST /#QueryObjects`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDataPipelineError` with `kind: "api"`, an instance of `PipelineRuns.QueryObjects2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PipelineRuns.QueryObjects2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetQueryObjects` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetQueryObjects` | `xAmzTargetQueryObjectsSchema` | `src/models/xamz-target-query-objects.ts` |

