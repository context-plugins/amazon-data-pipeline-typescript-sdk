import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribePipelines = {
  DataPipelineDescribePipelines: "DataPipeline.DescribePipelines",
} as const;
export type XAmzTargetDescribePipelines =
  | (typeof XAmzTargetDescribePipelines)[keyof typeof XAmzTargetDescribePipelines]
  | (string & {});

export const xAmzTargetDescribePipelinesSchema: EnumSchema<XAmzTargetDescribePipelines> =
  s.enumOf<XAmzTargetDescribePipelines>(XAmzTargetDescribePipelines);
