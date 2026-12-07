import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListPipelines = {
  DataPipelineListPipelines: "DataPipeline.ListPipelines",
} as const;
export type XAmzTargetListPipelines =
  | (typeof XAmzTargetListPipelines)[keyof typeof XAmzTargetListPipelines]
  | (string & {});

export const xAmzTargetListPipelinesSchema: EnumSchema<XAmzTargetListPipelines> =
  s.enumOf<XAmzTargetListPipelines>(XAmzTargetListPipelines);
