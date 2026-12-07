import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeactivatePipeline = {
  DataPipelineDeactivatePipeline: "DataPipeline.DeactivatePipeline",
} as const;
export type XAmzTargetDeactivatePipeline =
  | (typeof XAmzTargetDeactivatePipeline)[keyof typeof XAmzTargetDeactivatePipeline]
  | (string & {});

export const xAmzTargetDeactivatePipelineSchema: EnumSchema<XAmzTargetDeactivatePipeline> =
  s.enumOf<XAmzTargetDeactivatePipeline>(XAmzTargetDeactivatePipeline);
