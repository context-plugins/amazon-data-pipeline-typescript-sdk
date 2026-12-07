import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { taskObjectSchema, type TaskObject } from "./task-object.js";

export type PollForTaskOutput = {
  taskObject?: TaskObject;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pollForTaskOutputSchema: Schema<PollForTaskOutput> = s.object<PollForTaskOutput>(
  {
    taskObject: s.optional(s.lazy(() => taskObjectSchema)),
  },
  { additionalProperties: s.json() },
);
