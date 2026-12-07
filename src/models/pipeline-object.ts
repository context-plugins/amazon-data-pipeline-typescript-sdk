import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldSchema, type Field } from "./field.js";

export type PipelineObject = {
  /** The ID of the object. */
  id: string;
  /** The name of the object. */
  name: string;
  /** Key-value pairs that define the properties of the object. */
  fields: Field[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pipelineObjectSchema: Schema<PipelineObject> = s.object<PipelineObject>(
  {
    id: s.string(),
    name: s.string(),
    fields: s.array(s.lazy(() => fieldSchema)),
  },
  { additionalProperties: s.json() },
);
