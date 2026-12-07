import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pipelineDescriptionSchema, type PipelineDescription } from "./pipeline-description.js";

export type DescribePipelinesOutput = {
  /** An array of descriptions for the specified pipelines. */
  pipelineDescriptionList: PipelineDescription[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describePipelinesOutputSchema: Schema<DescribePipelinesOutput> =
  s.object<DescribePipelinesOutput>(
    {
      pipelineDescriptionList: s.array(s.lazy(() => pipelineDescriptionSchema)),
    },
    { additionalProperties: s.json() },
  );
