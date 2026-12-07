import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetSetStatus = {
  DataPipelineSetStatus: "DataPipeline.SetStatus",
} as const;
export type XAmzTargetSetStatus =
  | (typeof XAmzTargetSetStatus)[keyof typeof XAmzTargetSetStatus]
  | (string & {});

export const xAmzTargetSetStatusSchema: EnumSchema<XAmzTargetSetStatus> =
  s.enumOf<XAmzTargetSetStatus>(XAmzTargetSetStatus);
