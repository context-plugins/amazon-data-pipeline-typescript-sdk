<!-- Generated file — do not edit; regenerated with the SDK. -->

# PipelineObjects — operations

Accessor: `client.pipelineObjects` · Source: `src/resources/pipeline-objects.ts` · 3 operations · Request and error types: namespace `PipelineObjects`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-data-pipeline`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getPipelineDefinition

- **Signature**: `getPipelineDefinition(request: PipelineObjects.GetPipelineDefinitionRequest, options?: RequestOptions): ApiPromise<undefined, PipelineObjects.GetPipelineDefinitionError>`
- **Wire**: `POST /#GetPipelineDefinition`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDataPipelineError` with `kind: "api"`, an instance of `PipelineObjects.GetPipelineDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PipelineObjects.GetPipelineDefinitionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsDataPipelinePipelineObjectsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsDataPipelinePipelineObjectsApi` | `xAmzTargetAwsDataPipelinePipelineObjectsApiSchema` | `src/models/xamz-target-aws-data-pipeline-pipeline-objects-api.ts` |

### putPipelineDefinition

- **Signature**: `putPipelineDefinition(request: PipelineObjects.PutPipelineDefinitionRequest, options?: RequestOptions): ApiPromise<undefined, PipelineObjects.PutPipelineDefinitionError>`
- **Wire**: `POST /#PutPipelineDefinition`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDataPipelineError` with `kind: "api"`, an instance of `PipelineObjects.PutPipelineDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PipelineObjects.PutPipelineDefinitionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutPipelineDefinition` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutPipelineDefinition` | `xAmzTargetPutPipelineDefinitionSchema` | `src/models/xamz-target-put-pipeline-definition.ts` |

### validatePipelineDefinition

- **Signature**: `validatePipelineDefinition(request: PipelineObjects.ValidatePipelineDefinitionRequest, options?: RequestOptions): ApiPromise<undefined, PipelineObjects.ValidatePipelineDefinitionError>`
- **Wire**: `POST /#ValidatePipelineDefinition`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDataPipelineError` with `kind: "api"`, an instance of `PipelineObjects.ValidatePipelineDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PipelineObjects.ValidatePipelineDefinitionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetValidatePipelineDefinition` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetValidatePipelineDefinition` | `xAmzTargetValidatePipelineDefinitionSchema` | `src/models/xamz-target-validate-pipeline-definition.ts` |

