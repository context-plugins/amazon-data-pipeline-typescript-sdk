import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type AddTagsInput = {
  /** The ID of the pipeline. */
  pipelineId: string;
  /** The tags to add, as key/value pairs. */
  tags: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addTagsInputSchema: Schema<AddTagsInput> = s.object<AddTagsInput>(
  {
    pipelineId: s.string(),
    tags: s.array(s.lazy(() => tagSchema)),
  },
  { additionalProperties: s.json() },
);
