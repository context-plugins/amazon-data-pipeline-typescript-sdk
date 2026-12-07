import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeObjectsInput = {
  /** The ID of the pipeline that contains the object definitions. */
  pipelineId: string;
  /**
   * The IDs of the pipeline objects that contain the definitions to be described. You can pass as
   * many as 25 identifiers in a single call to DescribeObjects.
   */
  objectIds: string[];
  /**
   * Indicates whether any expressions in the object should be evaluated when the object
   * descriptions are returned.
   */
  evaluateExpressions?: boolean;
  /**
   * The starting point for the results to be returned. For the first call, this value should be
   * empty. As long as there are more results, continue to call DescribeObjects with the marker
   * value from the previous call to retrieve the next set of results.
   */
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeObjectsInputSchema: Schema<DescribeObjectsInput> = s.object<DescribeObjectsInput>(
  {
    pipelineId: s.string(),
    objectIds: s.array(s.string()),
    evaluateExpressions: s.optional(s.boolean()),
    marker: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
