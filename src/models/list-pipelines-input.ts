import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListPipelinesInput = {
  /**
   * The starting point for the results to be returned. For the first call, this value should be
   * empty. As long as there are more results, continue to call ListPipelines with the marker value
   * from the previous call to retrieve the next set of results.
   */
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPipelinesInputSchema: Schema<ListPipelinesInput> = s.object<ListPipelinesInput>(
  {
    marker: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
