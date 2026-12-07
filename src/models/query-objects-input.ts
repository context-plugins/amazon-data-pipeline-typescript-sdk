import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { querySchema, type Query } from "./query.js";

export type QueryObjectsInput = {
  /** The ID of the pipeline. */
  pipelineId: string;
  query?: Query;
  /**
   * Indicates whether the query applies to components or instances. The possible values are:
   * COMPONENT, INSTANCE, and ATTEMPT.
   */
  sphere: string;
  /**
   * The starting point for the results to be returned. For the first call, this value should be
   * empty. As long as there are more results, continue to call QueryObjects with the marker value
   * from the previous call to retrieve the next set of results.
   */
  marker?: string;
  /**
   * The maximum number of object names that QueryObjects will return in a single call. The default
   * value is 100.
   */
  limit?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queryObjectsInputSchema: Schema<QueryObjectsInput> = s.object<QueryObjectsInput>(
  {
    pipelineId: s.string(),
    query: s.optional(s.lazy(() => querySchema)),
    sphere: s.string(),
    marker: s.optional(s.string()),
    limit: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
