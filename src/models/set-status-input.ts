import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SetStatusInput = {
  /** The ID of the pipeline that contains the objects. */
  pipelineId: string;
  /**
   * The IDs of the objects. The corresponding objects can be either physical or components, but not
   * a mix of both types.
   */
  objectIds: string[];
  /**
   * The status to be set on all the objects specified in objectIds. For components, use PAUSE or
   * RESUME. For instances, use TRY_CANCEL, RERUN, or MARK_FINISHED.
   */
  status: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const setStatusInputSchema: Schema<SetStatusInput> = s.object<SetStatusInput>(
  {
    pipelineId: s.string(),
    objectIds: s.array(s.string()),
    status: s.string(),
  },
  { additionalProperties: s.json() },
);
