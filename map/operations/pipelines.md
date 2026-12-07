<!-- Generated file — do not edit; regenerated with the SDK. -->

# Pipelines — operations

Accessor: `client.pipelines` · Source: `src/resources/pipelines.ts` · 4 operations · Request and error types: namespace `Pipelines`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-data-pipeline`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createPipeline

- **Signature**: `createPipeline(request: Pipelines.CreatePipelineRequest, options?: RequestOptions): ApiPromise<undefined, Pipelines.CreatePipelineError>`
- **Wire**: `POST /#CreatePipeline`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDataPipelineError` with `kind: "api"`, an instance of `Pipelines.CreatePipelineError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Pipelines.CreatePipelineRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsDataPipelinePipelinesApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsDataPipelinePipelinesApi` | `xAmzTargetAwsDataPipelinePipelinesApiSchema` | `src/models/xamz-target-aws-data-pipeline-pipelines-api.ts` |

### deletePipeline

- **Signature**: `deletePipeline(request: Pipelines.DeletePipelineRequest, options?: RequestOptions): ApiPromise<undefined, Pipelines.DeletePipelineError>`
- **Wire**: `POST /#DeletePipeline`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDataPipelineError` with `kind: "api"`, an instance of `Pipelines.DeletePipelineError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Pipelines.DeletePipelineRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeletePipeline` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeletePipeline` | `xAmzTargetDeletePipelineSchema` | `src/models/xamz-target-delete-pipeline.ts` |

### describePipelines

- **Signature**: `describePipelines(request: Pipelines.DescribePipelinesRequest, options?: RequestOptions): ApiPromise<undefined, Pipelines.DescribePipelinesError>`
- **Wire**: `POST /#DescribePipelines`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDataPipelineError` with `kind: "api"`, an instance of `Pipelines.DescribePipelinesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Pipelines.DescribePipelinesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribePipelines` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribePipelines` | `xAmzTargetDescribePipelinesSchema` | `src/models/xamz-target-describe-pipelines.ts` |

### listPipelines

- **Signature**: `listPipelines(request: Pipelines.ListPipelinesRequest, options?: RequestOptions): ApiPromise<undefined, Pipelines.ListPipelinesError>`
- **Wire**: `POST /#ListPipelines`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDataPipelineError` with `kind: "api"`, an instance of `Pipelines.ListPipelinesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Pipelines.ListPipelinesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListPipelines` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListPipelines` | `xAmzTargetListPipelinesSchema` | `src/models/xamz-target-list-pipelines.ts` |

