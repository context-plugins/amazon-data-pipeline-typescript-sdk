import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * If FINISHED, the task successfully completed. If FAILED, the task ended unsuccessfully.
 * Preconditions use false.
 */
export const TaskStatus = {
  Finished: "FINISHED",
  Failed: "FAILED",
  False: "FALSE",
} as const;
export type TaskStatus = (typeof TaskStatus)[keyof typeof TaskStatus] | (string & {});

export const taskStatusSchema: EnumSchema<TaskStatus> = s.enumOf<TaskStatus>(TaskStatus);
