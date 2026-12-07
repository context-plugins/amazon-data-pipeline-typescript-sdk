import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { validationErrorSchema, type ValidationError } from "./validation-error.js";
import { validationWarningSchema, type ValidationWarning } from "./validation-warning.js";

export type PutPipelineDefinitionOutput = {
  /** The validation errors that are associated with the objects defined in pipelineObjects. */
  validationErrors?: ValidationError[];
  /** The validation warnings that are associated with the objects defined in pipelineObjects. */
  validationWarnings?: ValidationWarning[];
  /**
   * Indicates whether there were validation errors, and the pipeline definition is stored but
   * cannot be activated until you correct the pipeline and call PutPipelineDefinition to commit the
   * corrected pipeline.
   */
  errored: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putPipelineDefinitionOutputSchema: Schema<PutPipelineDefinitionOutput> =
  s.object<PutPipelineDefinitionOutput>(
    {
      validationErrors: s.optional(s.array(s.lazy(() => validationErrorSchema))),
      validationWarnings: s.optional(s.array(s.lazy(() => validationWarningSchema))),
      errored: s.boolean(),
    },
    { additionalProperties: s.json() },
  );
