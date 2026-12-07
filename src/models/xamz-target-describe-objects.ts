import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeObjects = {
  DataPipelineDescribeObjects: "DataPipeline.DescribeObjects",
} as const;
export type XAmzTargetDescribeObjects =
  | (typeof XAmzTargetDescribeObjects)[keyof typeof XAmzTargetDescribeObjects]
  | (string & {});

export const xAmzTargetDescribeObjectsSchema: EnumSchema<XAmzTargetDescribeObjects> =
  s.enumOf<XAmzTargetDescribeObjects>(XAmzTargetDescribeObjects);
