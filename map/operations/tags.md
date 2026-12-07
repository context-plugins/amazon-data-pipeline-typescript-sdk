<!-- Generated file — do not edit; regenerated with the SDK. -->

# Tags — operations

Accessor: `client.tags` · Source: `src/resources/tags.ts` · 2 operations · Request and error types: namespace `Tags`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-data-pipeline`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addTags

- **Signature**: `addTags(request: Tags.AddTagsRequest, options?: RequestOptions): ApiPromise<undefined, Tags.AddTagsError>`
- **Wire**: `POST /#AddTags`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDataPipelineError` with `kind: "api"`, an instance of `Tags.AddTagsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tags.AddTagsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsDataPipelineTagsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsDataPipelineTagsApi` | `xAmzTargetAwsDataPipelineTagsApiSchema` | `src/models/xamz-target-aws-data-pipeline-tags-api.ts` |

### removeTags

- **Signature**: `removeTags(request: Tags.RemoveTagsRequest, options?: RequestOptions): ApiPromise<undefined, Tags.RemoveTagsError>`
- **Wire**: `POST /#RemoveTags`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDataPipelineError` with `kind: "api"`, an instance of `Tags.RemoveTagsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tags.RemoveTagsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRemoveTags` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRemoveTags` | `xAmzTargetRemoveTagsSchema` | `src/models/xamz-target-remove-tags.ts` |

