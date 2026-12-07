import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeletePipeline = {
  DataPipelineDeletePipeline: "DataPipeline.DeletePipeline",
} as const;
export type XAmzTargetDeletePipeline =
  | (typeof XAmzTargetDeletePipeline)[keyof typeof XAmzTargetDeletePipeline]
  | (string & {});

export const xAmzTargetDeletePipelineSchema: EnumSchema<XAmzTargetDeletePipeline> =
  s.enumOf<XAmzTargetDeletePipeline>(XAmzTargetDeletePipeline);
