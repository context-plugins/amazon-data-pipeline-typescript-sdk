import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pipelineObjectSchema, type PipelineObject } from "./pipeline-object.js";

export type TaskObject = {
  /**
   * An internal identifier for the task. This ID is passed to the SetTaskStatus and
   * ReportTaskProgress actions.
   */
  taskId?: string;
  /** The ID of the pipeline that provided the task. */
  pipelineId?: string;
  /**
   * The ID of the pipeline task attempt object. AWS Data Pipeline uses this value to track how many
   * times a task is attempted.
   */
  attemptId?: string;
  /**
   * Connection information for the location where the task runner will publish the output of the
   * task.
   */
  objects?: Record<string, PipelineObject>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taskObjectSchema: Schema<TaskObject> = s.object<TaskObject>(
  {
    taskId: s.optional(s.string()),
    pipelineId: s.optional(s.string()),
    attemptId: s.optional(s.string()),
    objects: s.optional(
      s.record(
        s.string(),
        s.lazy(() => pipelineObjectSchema),
      ),
    ),
  },
  { additionalProperties: s.json() },
);
