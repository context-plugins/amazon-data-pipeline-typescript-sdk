import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetQueryObjects = {
  DataPipelineQueryObjects: "DataPipeline.QueryObjects",
} as const;
export type XAmzTargetQueryObjects =
  | (typeof XAmzTargetQueryObjects)[keyof typeof XAmzTargetQueryObjects]
  | (string & {});

export const xAmzTargetQueryObjectsSchema: EnumSchema<XAmzTargetQueryObjects> =
  s.enumOf<XAmzTargetQueryObjects>(XAmzTargetQueryObjects);
