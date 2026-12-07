import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RemoveTagsInput = {
  /** The ID of the pipeline. */
  pipelineId: string;
  /** The keys of the tags to remove. */
  tagKeys: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const removeTagsInputSchema: Schema<RemoveTagsInput> = s.object<RemoveTagsInput>(
  {
    pipelineId: s.string(),
    tagKeys: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
