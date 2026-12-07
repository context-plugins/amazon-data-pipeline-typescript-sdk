import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreatePipelineOutput = {
  /**
   * The ID that AWS Data Pipeline assigns the newly created pipeline. For example,
   * df-06372391ZG65EXAMPLE.
   */
  pipelineId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPipelineOutputSchema: Schema<CreatePipelineOutput> = s.object<CreatePipelineOutput>(
  {
    pipelineId: s.string(),
  },
  { additionalProperties: s.json() },
);
