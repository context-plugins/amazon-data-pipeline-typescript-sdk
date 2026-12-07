import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReportTaskRunnerHeartbeatOutput = {
  /** Indicates whether the calling task runner should terminate. */
  terminate: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reportTaskRunnerHeartbeatOutputSchema: Schema<ReportTaskRunnerHeartbeatOutput> =
  s.object<ReportTaskRunnerHeartbeatOutput>(
    {
      terminate: s.boolean(),
    },
    { additionalProperties: s.json() },
  );
