import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsDataPipelinePipelinesApi = {
  DataPipelineCreatePipeline: "DataPipeline.CreatePipeline",
} as const;
export type XAmzTargetAwsDataPipelinePipelinesApi =
  | (typeof XAmzTargetAwsDataPipelinePipelinesApi)[keyof typeof XAmzTargetAwsDataPipelinePipelinesApi]
  | (string & {});

export const xAmzTargetAwsDataPipelinePipelinesApiSchema: EnumSchema<XAmzTargetAwsDataPipelinePipelinesApi> =
  s.enumOf<XAmzTargetAwsDataPipelinePipelinesApi>(XAmzTargetAwsDataPipelinePipelinesApi);
