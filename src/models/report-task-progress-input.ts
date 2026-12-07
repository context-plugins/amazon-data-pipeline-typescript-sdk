import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldSchema, type Field } from "./field.js";

export type ReportTaskProgressInput = {
  /**
   * The ID of the task assigned to the task runner. This value is provided in the response for
   * PollForTask.
   */
  taskId: string;
  /** Key-value pairs that define the properties of the ReportTaskProgressInput object. */
  fields?: Field[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reportTaskProgressInputSchema: Schema<ReportTaskProgressInput> =
  s.object<ReportTaskProgressInput>(
    {
      taskId: s.string(),
      fields: s.optional(s.array(s.lazy(() => fieldSchema))),
    },
    { additionalProperties: s.json() },
  );
