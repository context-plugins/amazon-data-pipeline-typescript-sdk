import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PipelineIdName = {
  /**
   * The ID of the pipeline that was assigned by AWS Data Pipeline. This is a string of the form
   * df-297EG78HU43EEXAMPLE.
   */
  id?: string;
  /** The name of the pipeline. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pipelineIdNameSchema: Schema<PipelineIdName> = s.object<PipelineIdName>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
