import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ValidationError = {
  /** The identifier of the object that contains the validation error. */
  id?: string;
  /** A description of the validation error. */
  errors?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validationErrorSchema: Schema<ValidationError> = s.object<ValidationError>(
  {
    id: s.optional(s.string()),
    errors: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
