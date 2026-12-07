import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InstanceIdentity = {
  /**
   * A description of an EC2 instance that is generated when the instance is launched and exposed to
   * the instance via the instance metadata service in the form of a JSON representation of an
   * object.
   */
  document?: string;
  /**
   * A signature which can be used to verify the accuracy and authenticity of the information
   * provided in the instance identity document.
   */
  signature?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceIdentitySchema: Schema<InstanceIdentity> = s.object<InstanceIdentity>(
  {
    document: s.optional(s.string()),
    signature: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
