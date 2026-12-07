import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { parameterValueSchema, type ParameterValue } from "./parameter-value.js";

export type ActivatePipelineInput = {
  /** The ID of the pipeline. */
  pipelineId: string;
  /** A list of parameter values to pass to the pipeline at activation. */
  parameterValues?: ParameterValue[];
  /**
   * The date and time to resume the pipeline. By default, the pipeline resumes from the last
   * completed execution.
   */
  startTimestamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const activatePipelineInputSchema: Schema<ActivatePipelineInput> = s.object<ActivatePipelineInput>(
  {
    pipelineId: s.string(),
    parameterValues: s.optional(s.array(s.lazy(() => parameterValueSchema))),
    startTimestamp: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
