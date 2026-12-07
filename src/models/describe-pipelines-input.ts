import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribePipelinesInput = {
  /**
   * The IDs of the pipelines to describe. You can pass as many as 25 identifiers in a single call.
   * To obtain pipeline IDs, call ListPipelines.
   */
  pipelineIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describePipelinesInputSchema: Schema<DescribePipelinesInput> = s.object<DescribePipelinesInput>(
  {
    pipelineIds: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
