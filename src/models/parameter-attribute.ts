import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ParameterAttribute = {
  /** The field identifier. */
  key: string;
  /** The field value, expressed as a String. */
  stringValue: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const parameterAttributeSchema: Schema<ParameterAttribute> = s.object<ParameterAttribute>(
  {
    key: s.string(),
    stringValue: s.string(),
  },
  { additionalProperties: s.json() },
);
