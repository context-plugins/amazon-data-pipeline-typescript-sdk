import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetSetTaskStatus = {
  DataPipelineSetTaskStatus: "DataPipeline.SetTaskStatus",
} as const;
export type XAmzTargetSetTaskStatus =
  | (typeof XAmzTargetSetTaskStatus)[keyof typeof XAmzTargetSetTaskStatus]
  | (string & {});

export const xAmzTargetSetTaskStatusSchema: EnumSchema<XAmzTargetSetTaskStatus> =
  s.enumOf<XAmzTargetSetTaskStatus>(XAmzTargetSetTaskStatus);
