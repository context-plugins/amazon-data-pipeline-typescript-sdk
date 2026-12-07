import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { operatorSchema, type Operator } from "./operator.js";

export type Selector = {
  /**
   * The name of the field that the operator will be applied to. The field name is the "key" portion
   * of the field definition in the pipeline definition syntax that is used by the AWS Data Pipeline
   * API. If the field is not set on the object, the condition fails.
   */
  fieldName?: string;
  operator?: Operator;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const selectorSchema: Schema<Selector> = s.object<Selector>(
  {
    fieldName: s.optional(s.string()),
    operator: s.optional(s.lazy(() => operatorSchema)),
  },
  { additionalProperties: s.json() },
);
