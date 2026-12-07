import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetReportTaskProgress = {
  DataPipelineReportTaskProgress: "DataPipeline.ReportTaskProgress",
} as const;
export type XAmzTargetReportTaskProgress =
  | (typeof XAmzTargetReportTaskProgress)[keyof typeof XAmzTargetReportTaskProgress]
  | (string & {});

export const xAmzTargetReportTaskProgressSchema: EnumSchema<XAmzTargetReportTaskProgress> =
  s.enumOf<XAmzTargetReportTaskProgress>(XAmzTargetReportTaskProgress);
