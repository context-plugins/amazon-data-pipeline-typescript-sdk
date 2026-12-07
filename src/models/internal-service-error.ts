import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InternalServiceError = {
  /** Description of the error message. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const internalServiceErrorSchema: Schema<InternalServiceError> = s.object<InternalServiceError>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
