import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { parameterObjectSchema, type ParameterObject } from "./parameter-object.js";
import { parameterValueSchema, type ParameterValue } from "./parameter-value.js";
import { pipelineObjectSchema, type PipelineObject } from "./pipeline-object.js";

export type GetPipelineDefinitionOutput = {
  /** The objects defined in the pipeline. */
  pipelineObjects?: PipelineObject[];
  /** The parameter objects used in the pipeline definition. */
  parameterObjects?: ParameterObject[];
  /** The parameter values used in the pipeline definition. */
  parameterValues?: ParameterValue[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPipelineDefinitionOutputSchema: Schema<GetPipelineDefinitionOutput> =
  s.object<GetPipelineDefinitionOutput>(
    {
      pipelineObjects: s.optional(s.array(s.lazy(() => pipelineObjectSchema))),
      parameterObjects: s.optional(s.array(s.lazy(() => parameterObjectSchema))),
      parameterValues: s.optional(s.array(s.lazy(() => parameterValueSchema))),
    },
    { additionalProperties: s.json() },
  );
