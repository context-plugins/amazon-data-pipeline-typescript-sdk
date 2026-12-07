import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceIdentitySchema, type InstanceIdentity } from "./instance-identity.js";

export type PollForTaskInput = {
  /**
   * The type of task the task runner is configured to accept and process. The worker group is set
   * as a field on objects in the pipeline when they are created. You can only specify a single
   * value for workerGroup in the call to PollForTask. There are no wildcard values permitted in
   * workerGroup; the string must be an exact, case-sensitive, match.
   */
  workerGroup: string;
  /** The public DNS name of the calling task runner. */
  hostname?: string;
  instanceIdentity?: InstanceIdentity;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pollForTaskInputSchema: Schema<PollForTaskInput> = s.object<PollForTaskInput>(
  {
    workerGroup: s.string(),
    hostname: s.optional(s.string()),
    instanceIdentity: s.optional(s.lazy(() => instanceIdentitySchema)),
  },
  { additionalProperties: s.json() },
);
