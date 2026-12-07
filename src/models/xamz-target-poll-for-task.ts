import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPollForTask = {
  DataPipelinePollForTask: "DataPipeline.PollForTask",
} as const;
export type XAmzTargetPollForTask =
  | (typeof XAmzTargetPollForTask)[keyof typeof XAmzTargetPollForTask]
  | (string & {});

export const xAmzTargetPollForTaskSchema: EnumSchema<XAmzTargetPollForTask> =
  s.enumOf<XAmzTargetPollForTask>(XAmzTargetPollForTask);
