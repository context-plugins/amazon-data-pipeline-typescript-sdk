import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetEvaluateExpression = {
  DataPipelineEvaluateExpression: "DataPipeline.EvaluateExpression",
} as const;
export type XAmzTargetEvaluateExpression =
  | (typeof XAmzTargetEvaluateExpression)[keyof typeof XAmzTargetEvaluateExpression]
  | (string & {});

export const xAmzTargetEvaluateExpressionSchema: EnumSchema<XAmzTargetEvaluateExpression> =
  s.enumOf<XAmzTargetEvaluateExpression>(XAmzTargetEvaluateExpression);
