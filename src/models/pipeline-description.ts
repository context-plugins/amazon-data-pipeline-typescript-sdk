import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldSchema, type Field } from "./field.js";
import { tagSchema, type Tag } from "./tag.js";

export type PipelineDescription = {
  /**
   * The pipeline identifier that was assigned by AWS Data Pipeline. This is a string of the form
   * df-297EG78HU43EEXAMPLE.
   */
  pipelineId: string;
  /** The name of the pipeline. */
  name: string;
  /**
   * A list of read-only fields that contain metadata about the pipeline: \@userId, \@accountId, and
   * \@pipelineState.
   */
  fields: Field[];
  /** Description of the pipeline. */
  description?: string;
  /**
   * A list of tags to associated with a pipeline. Tags let you control access to pipelines. For
   * more information, see Controlling User Access to Pipelines in the AWS Data Pipeline Developer
   * Guide.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pipelineDescriptionSchema: Schema<PipelineDescription> = s.object<PipelineDescription>(
  {
    pipelineId: s.string(),
    name: s.string(),
    fields: s.array(s.lazy(() => fieldSchema)),
    description: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
  },
  { additionalProperties: s.json() },
);
