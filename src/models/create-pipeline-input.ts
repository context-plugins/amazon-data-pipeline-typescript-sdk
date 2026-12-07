import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreatePipelineInput = {
  /**
   * The name for the pipeline. You can use the same name for multiple pipelines associated with
   * your AWS account, because AWS Data Pipeline assigns each pipeline a unique pipeline identifier.
   */
  name: string;
  /**
   * A unique identifier. This identifier is not the same as the pipeline identifier assigned by AWS
   * Data Pipeline. You are responsible for defining the format and ensuring the uniqueness of this
   * identifier. You use this parameter to ensure idempotency during repeated calls to
   * CreatePipeline. For example, if the first call to CreatePipeline does not succeed, you can pass
   * in the same unique identifier and pipeline name combination on a subsequent call to
   * CreatePipeline. CreatePipeline ensures that if a pipeline already exists with the same name and
   * unique identifier, a new pipeline is not created. I
   */
  uniqueId: string;
  /** The description for the pipeline. */
  description?: string;
  /**
   * A list of tags to associate with the pipeline at creation. Tags let you control access to
   * pipelines. For more information, see Controlling User Access to Pipelines in the AWS Data
   * Pipeline Developer Guide.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPipelineInputSchema: Schema<CreatePipelineInput> = s.object<CreatePipelineInput>(
  {
    name: s.string(),
    uniqueId: s.string(),
    description: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
  },
  { additionalProperties: s.json() },
);
