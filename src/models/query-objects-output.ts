import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type QueryObjectsOutput = {
  /** The identifiers that match the query selectors. */
  ids?: string[];
  /**
   * The starting point for the next page of results. To view the next page of results, call
   * QueryObjects again with this marker value. If the value is null, there are no more results.
   */
  marker?: string;
  /** Indicates whether there are more results that can be obtained by a subsequent call. */
  hasMoreResults?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queryObjectsOutputSchema: Schema<QueryObjectsOutput> = s.object<QueryObjectsOutput>(
  {
    ids: s.optional(s.array(s.string())),
    marker: s.optional(s.string()),
    hasMoreResults: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
