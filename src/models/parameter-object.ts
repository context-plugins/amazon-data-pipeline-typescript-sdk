import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { parameterAttributeSchema, type ParameterAttribute } from "./parameter-attribute.js";

export type ParameterObject = {
  /** The ID of the parameter object. */
  id: string;
  /** The attributes of the parameter object. */
  attributes: ParameterAttribute[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const parameterObjectSchema: Schema<ParameterObject> = s.object<ParameterObject>(
  {
    id: s.string(),
    attributes: s.array(s.lazy(() => parameterAttributeSchema)),
  },
  { additionalProperties: s.json() },
);
