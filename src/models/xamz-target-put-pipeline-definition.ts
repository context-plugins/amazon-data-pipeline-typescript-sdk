import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutPipelineDefinition = {
  DataPipelinePutPipelineDefinition: "DataPipeline.PutPipelineDefinition",
} as const;
export type XAmzTargetPutPipelineDefinition =
  | (typeof XAmzTargetPutPipelineDefinition)[keyof typeof XAmzTargetPutPipelineDefinition]
  | (string & {});

export const xAmzTargetPutPipelineDefinitionSchema: EnumSchema<XAmzTargetPutPipelineDefinition> =
  s.enumOf<XAmzTargetPutPipelineDefinition>(XAmzTargetPutPipelineDefinition);
