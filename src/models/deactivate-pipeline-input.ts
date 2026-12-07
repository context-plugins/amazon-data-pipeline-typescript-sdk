import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeactivatePipelineInput = {
  /** The ID of the pipeline. */
  pipelineId: string;
  /**
   * Indicates whether to cancel any running objects. The default is true, which sets the state of
   * any running objects to CANCELED. If this value is false, the pipeline is deactivated after all
   * running objects finish.
   */
  cancelActive?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deactivatePipelineInputSchema: Schema<DeactivatePipelineInput> =
  s.object<DeactivatePipelineInput>(
    {
      pipelineId: s.string(),
      cancelActive: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
