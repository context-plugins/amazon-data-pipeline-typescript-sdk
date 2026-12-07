import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeletePipelineInput = {
  /** The ID of the pipeline. */
  pipelineId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deletePipelineInputSchema: Schema<DeletePipelineInput> = s.object<DeletePipelineInput>(
  {
    pipelineId: s.string(),
  },
  { additionalProperties: s.json() },
);
