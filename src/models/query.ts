import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { selectorSchema, type Selector } from "./selector.js";

export type Query = {
  /**
   * List of selectors that define the query. An object must satisfy all of the selectors to match
   * the query.
   */
  selectors?: Selector[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const querySchema: Schema<Query> = s.object<Query>(
  {
    selectors: s.optional(s.array(s.lazy(() => selectorSchema))),
  },
  { additionalProperties: s.json() },
);
