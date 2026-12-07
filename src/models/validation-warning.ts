import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ValidationWarning = {
  /** The identifier of the object that contains the validation warning. */
  id?: string;
  /** A description of the validation warning. */
  warnings?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validationWarningSchema: Schema<ValidationWarning> = s.object<ValidationWarning>(
  {
    id: s.optional(s.string()),
    warnings: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
