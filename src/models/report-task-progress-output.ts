import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReportTaskProgressOutput = {
  /**
   * If true, the calling task runner should cancel processing of the task. The task runner does not
   * need to call SetTaskStatus for canceled tasks.
   */
  canceled: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reportTaskProgressOutputSchema: Schema<ReportTaskProgressOutput> =
  s.object<ReportTaskProgressOutput>(
    {
      canceled: s.boolean(),
    },
    { additionalProperties: s.json() },
  );
