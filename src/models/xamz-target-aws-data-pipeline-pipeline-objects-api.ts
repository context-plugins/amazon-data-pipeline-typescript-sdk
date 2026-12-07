import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsDataPipelinePipelineObjectsApi = {
  DataPipelineGetPipelineDefinition: "DataPipeline.GetPipelineDefinition",
} as const;
export type XAmzTargetAwsDataPipelinePipelineObjectsApi =
  | (typeof XAmzTargetAwsDataPipelinePipelineObjectsApi)[keyof typeof XAmzTargetAwsDataPipelinePipelineObjectsApi]
  | (string & {});

export const xAmzTargetAwsDataPipelinePipelineObjectsApiSchema: EnumSchema<XAmzTargetAwsDataPipelinePipelineObjectsApi> =
  s.enumOf<XAmzTargetAwsDataPipelinePipelineObjectsApi>(XAmzTargetAwsDataPipelinePipelineObjectsApi);
