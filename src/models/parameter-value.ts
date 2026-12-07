import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ParameterValue = {
  /** The ID of the parameter value. */
  id: string;
  /** The field value, expressed as a String. */
  stringValue: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const parameterValueSchema: Schema<ParameterValue> = s.object<ParameterValue>(
  {
    id: s.string(),
    stringValue: s.string(),
  },
  { additionalProperties: s.json() },
);
