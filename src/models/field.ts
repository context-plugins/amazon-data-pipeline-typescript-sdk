import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Field = {
  /** The field identifier. */
  key: string;
  /** The field value, expressed as a String. */
  stringValue?: string;
  /** The field value, expressed as the identifier of another object. */
  refValue?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldSchema: Schema<Field> = s.object<Field>(
  {
    key: s.string(),
    stringValue: s.optional(s.string()),
    refValue: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
