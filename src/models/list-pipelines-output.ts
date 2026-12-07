import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pipelineIdNameSchema, type PipelineIdName } from "./pipeline-id-name.js";

export type ListPipelinesOutput = {
  /**
   * The pipeline identifiers. If you require additional information about the pipelines, you can
   * use these identifiers to call DescribePipelines and GetPipelineDefinition.
   */
  pipelineIdList: PipelineIdName[];
  /**
   * The starting point for the next page of results. To view the next page of results, call
   * ListPipelinesOutput again with this marker value. If the value is null, there are no more
   * results.
   */
  marker?: string;
  /** Indicates whether there are more results that can be obtained by a subsequent call. */
  hasMoreResults?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPipelinesOutputSchema: Schema<ListPipelinesOutput> = s.object<ListPipelinesOutput>(
  {
    pipelineIdList: s.array(s.lazy(() => pipelineIdNameSchema)),
    marker: s.optional(s.string()),
    hasMoreResults: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
