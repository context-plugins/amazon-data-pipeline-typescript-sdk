import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeSchema, type Type } from "./type.js";

export type Operator = {
  /**
   * The logical operation to be performed: equal (EQ), equal reference (REF_EQ), less than or equal
   * (LE), greater than or equal (GE), or between (BETWEEN). Equal reference (REF_EQ) can be used
   * only with reference fields. The other comparison types can be used only with String fields. The
   * comparison types you can use apply only to certain object fields, as detailed below. The
   * comparison operators EQ and REF_EQ act on the following fields: name \@sphere parent
   * \@componentParent \@instanceParent \@status \@scheduledStartTime \@scheduledEndTime
   * \@actualStartTime \@actualEndTime The comparison operators GE, LE
   */
  type?: Type;
  /** The value that the actual field value will be compared with. */
  values?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const operatorSchema: Schema<Operator> = s.object<Operator>(
  {
    type: s.optional(s.lazy(() => typeSchema)),
    values: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
