import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetValidatePipelineDefinition = {
  DataPipelineValidatePipelineDefinition: "DataPipeline.ValidatePipelineDefinition",
} as const;
export type XAmzTargetValidatePipelineDefinition =
  | (typeof XAmzTargetValidatePipelineDefinition)[keyof typeof XAmzTargetValidatePipelineDefinition]
  | (string & {});

export const xAmzTargetValidatePipelineDefinitionSchema: EnumSchema<XAmzTargetValidatePipelineDefinition> =
  s.enumOf<XAmzTargetValidatePipelineDefinition>(XAmzTargetValidatePipelineDefinition);
