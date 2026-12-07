import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetPipelineDefinitionInput = {
  /** The ID of the pipeline. */
  pipelineId: string;
  /**
   * The version of the pipeline definition to retrieve. Set this parameter to latest (default) to
   * use the last definition saved to the pipeline or active to use the last definition that was
   * activated.
   */
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPipelineDefinitionInputSchema: Schema<GetPipelineDefinitionInput> =
  s.object<GetPipelineDefinitionInput>(
    {
      pipelineId: s.string(),
      version: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
