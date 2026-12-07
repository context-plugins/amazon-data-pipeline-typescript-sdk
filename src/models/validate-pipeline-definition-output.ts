import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { validationErrorSchema, type ValidationError } from "./validation-error.js";
import { validationWarningSchema, type ValidationWarning } from "./validation-warning.js";

export type ValidatePipelineDefinitionOutput = {
  /** Any validation errors that were found. */
  validationErrors?: ValidationError[];
  /** Any validation warnings that were found. */
  validationWarnings?: ValidationWarning[];
  /** Indicates whether there were validation errors. */
  errored: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validatePipelineDefinitionOutputSchema: Schema<ValidatePipelineDefinitionOutput> =
  s.object<ValidatePipelineDefinitionOutput>(
    {
      validationErrors: s.optional(s.array(s.lazy(() => validationErrorSchema))),
      validationWarnings: s.optional(s.array(s.lazy(() => validationWarningSchema))),
      errored: s.boolean(),
    },
    { additionalProperties: s.json() },
  );
