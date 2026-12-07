import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pipelineObjectSchema, type PipelineObject } from "./pipeline-object.js";

export type DescribeObjectsOutput = {
  /** An array of object definitions. */
  pipelineObjects: PipelineObject[];
  /**
   * The starting point for the next page of results. To view the next page of results, call
   * DescribeObjects again with this marker value. If the value is null, there are no more results.
   */
  marker?: string;
  /** Indicates whether there are more results to return. */
  hasMoreResults?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeObjectsOutputSchema: Schema<DescribeObjectsOutput> = s.object<DescribeObjectsOutput>(
  {
    pipelineObjects: s.array(s.lazy(() => pipelineObjectSchema)),
    marker: s.optional(s.string()),
    hasMoreResults: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
