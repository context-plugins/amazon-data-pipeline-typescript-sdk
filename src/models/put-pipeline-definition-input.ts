import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { parameterObjectSchema, type ParameterObject } from "./parameter-object.js";
import { parameterValueSchema, type ParameterValue } from "./parameter-value.js";
import { pipelineObjectSchema, type PipelineObject } from "./pipeline-object.js";

export type PutPipelineDefinitionInput = {
  /** The ID of the pipeline. */
  pipelineId: string;
  /**
   * The objects that define the pipeline. These objects overwrite the existing pipeline definition.
   */
  pipelineObjects: PipelineObject[];
  /** The parameter objects used with the pipeline. */
  parameterObjects?: ParameterObject[];
  /** The parameter values used with the pipeline. */
  parameterValues?: ParameterValue[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putPipelineDefinitionInputSchema: Schema<PutPipelineDefinitionInput> =
  s.object<PutPipelineDefinitionInput>(
    {
      pipelineId: s.string(),
      pipelineObjects: s.array(s.lazy(() => pipelineObjectSchema)),
      parameterObjects: s.optional(s.array(s.lazy(() => parameterObjectSchema))),
      parameterValues: s.optional(s.array(s.lazy(() => parameterValueSchema))),
    },
    { additionalProperties: s.json() },
  );
