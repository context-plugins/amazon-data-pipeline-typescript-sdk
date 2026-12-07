import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetReportTaskRunnerHeartbeat = {
  DataPipelineReportTaskRunnerHeartbeat: "DataPipeline.ReportTaskRunnerHeartbeat",
} as const;
export type XAmzTargetReportTaskRunnerHeartbeat =
  | (typeof XAmzTargetReportTaskRunnerHeartbeat)[keyof typeof XAmzTargetReportTaskRunnerHeartbeat]
  | (string & {});

export const xAmzTargetReportTaskRunnerHeartbeatSchema: EnumSchema<XAmzTargetReportTaskRunnerHeartbeat> =
  s.enumOf<XAmzTargetReportTaskRunnerHeartbeat>(XAmzTargetReportTaskRunnerHeartbeat);
