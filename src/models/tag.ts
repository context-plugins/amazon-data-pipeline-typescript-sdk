import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Tag = {
  /**
   * The key name of a tag defined by a user. For more information, see Controlling User Access to
   * Pipelines in the AWS Data Pipeline Developer Guide.
   */
  key: string;
  /**
   * The optional value portion of a tag defined by a user. For more information, see Controlling
   * User Access to Pipelines in the AWS Data Pipeline Developer Guide.
   */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagSchema: Schema<Tag> = s.object<Tag>(
  {
    key: s.string(),
    value: s.string(),
  },
  { additionalProperties: s.json() },
);
