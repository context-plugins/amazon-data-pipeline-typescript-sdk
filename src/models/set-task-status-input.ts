import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { taskStatusSchema, type TaskStatus } from "./task-status.js";

export type SetTaskStatusInput = {
  /**
   * The ID of the task assigned to the task runner. This value is provided in the response for
   * PollForTask.
   */
  taskId: string;
  /**
   * If FINISHED, the task successfully completed. If FAILED, the task ended unsuccessfully.
   * Preconditions use false.
   */
  taskStatus: TaskStatus;
  /**
   * If an error occurred during the task, this value specifies the error code. This value is set on
   * the physical attempt object. It is used to display error information to the user. It should not
   * start with string "Service_" which is reserved by the system.
   */
  errorId?: string;
  /**
   * If an error occurred during the task, this value specifies a text description of the error.
   * This value is set on the physical attempt object. It is used to display error information to
   * the user. The web service does not parse this value.
   */
  errorMessage?: string;
  /**
   * If an error occurred during the task, this value specifies the stack trace associated with the
   * error. This value is set on the physical attempt object. It is used to display error
   * information to the user. The web service does not parse this value.
   */
  errorStackTrace?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const setTaskStatusInputSchema: Schema<SetTaskStatusInput> = s.object<SetTaskStatusInput>(
  {
    taskId: s.string(),
    taskStatus: taskStatusSchema,
    errorId: s.optional(s.string()),
    errorMessage: s.optional(s.string()),
    errorStackTrace: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
