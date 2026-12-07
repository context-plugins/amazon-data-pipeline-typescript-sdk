import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsDataPipelineTagsApi = {
  DataPipelineAddTags: "DataPipeline.AddTags",
} as const;
export type XAmzTargetAwsDataPipelineTagsApi =
  | (typeof XAmzTargetAwsDataPipelineTagsApi)[keyof typeof XAmzTargetAwsDataPipelineTagsApi]
  | (string & {});

export const xAmzTargetAwsDataPipelineTagsApiSchema: EnumSchema<XAmzTargetAwsDataPipelineTagsApi> =
  s.enumOf<XAmzTargetAwsDataPipelineTagsApi>(XAmzTargetAwsDataPipelineTagsApi);
