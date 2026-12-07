import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The logical operation to be performed: equal (EQ), equal reference (REF_EQ), less than or equal
 * (LE), greater than or equal (GE), or between (BETWEEN). Equal reference (REF_EQ) can be used only
 * with reference fields. The other comparison types can be used only with String fields. The
 * comparison types you can use apply only to certain object fields, as detailed below. The
 * comparison operators EQ and REF_EQ act on the following fields: name \@sphere parent
 * \@componentParent \@instanceParent \@status \@scheduledStartTime \@scheduledEndTime
 * \@actualStartTime \@actualEndTime The comparison operators GE, LE
 */
export const Type = {
  Eq: "EQ",
  RefEq: "REF_EQ",
  Le: "LE",
  Ge: "GE",
  Between: "BETWEEN",
} as const;
export type Type = (typeof Type)[keyof typeof Type] | (string & {});

export const typeSchema: EnumSchema<Type> = s.enumOf<Type>(Type);
