export { AmazonDataPipelineClient } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export type { SecretProvider } from "./core/auth/credentials.js";

export { Operations } from "./resources/operations.js";
export { PipelineObjects } from "./resources/pipeline-objects.js";
export { PipelineRuns } from "./resources/pipeline-runs.js";
export { Pipelines } from "./resources/pipelines.js";
export { Tags } from "./resources/tags.js";

export { activatePipelineInputSchema, type ActivatePipelineInput } from "./models/activate-pipeline-input.js";
export { addTagsInputSchema, type AddTagsInput } from "./models/add-tags-input.js";
export { createPipelineInputSchema, type CreatePipelineInput } from "./models/create-pipeline-input.js";
export { createPipelineOutputSchema, type CreatePipelineOutput } from "./models/create-pipeline-output.js";
export {
  deactivatePipelineInputSchema,
  type DeactivatePipelineInput,
} from "./models/deactivate-pipeline-input.js";
export { deletePipelineInputSchema, type DeletePipelineInput } from "./models/delete-pipeline-input.js";
export { describeObjectsInputSchema, type DescribeObjectsInput } from "./models/describe-objects-input.js";
export { describeObjectsOutputSchema, type DescribeObjectsOutput } from "./models/describe-objects-output.js";
export {
  describePipelinesInputSchema,
  type DescribePipelinesInput,
} from "./models/describe-pipelines-input.js";
export {
  describePipelinesOutputSchema,
  type DescribePipelinesOutput,
} from "./models/describe-pipelines-output.js";
export {
  evaluateExpressionInputSchema,
  type EvaluateExpressionInput,
} from "./models/evaluate-expression-input.js";
export {
  evaluateExpressionOutputSchema,
  type EvaluateExpressionOutput,
} from "./models/evaluate-expression-output.js";
export { fieldSchema, type Field } from "./models/field.js";
export {
  getPipelineDefinitionInputSchema,
  type GetPipelineDefinitionInput,
} from "./models/get-pipeline-definition-input.js";
export {
  getPipelineDefinitionOutputSchema,
  type GetPipelineDefinitionOutput,
} from "./models/get-pipeline-definition-output.js";
export { instanceIdentitySchema, type InstanceIdentity } from "./models/instance-identity.js";
export { internalServiceErrorSchema, type InternalServiceError } from "./models/internal-service-error.js";
export {
  internalServiceErrorErrorSchema,
  type InternalServiceErrorError,
} from "./models/internal-service-error-error.js";
export {
  invalidRequestExceptionSchema,
  type InvalidRequestException,
} from "./models/invalid-request-exception.js";
export {
  invalidRequestExceptionErrorSchema,
  type InvalidRequestExceptionError,
} from "./models/invalid-request-exception-error.js";
export { listPipelinesInputSchema, type ListPipelinesInput } from "./models/list-pipelines-input.js";
export { listPipelinesOutputSchema, type ListPipelinesOutput } from "./models/list-pipelines-output.js";
export { operatorSchema, type Operator } from "./models/operator.js";
export { parameterAttributeSchema, type ParameterAttribute } from "./models/parameter-attribute.js";
export { parameterObjectSchema, type ParameterObject } from "./models/parameter-object.js";
export { parameterValueSchema, type ParameterValue } from "./models/parameter-value.js";
export { pipelineDescriptionSchema, type PipelineDescription } from "./models/pipeline-description.js";
export { pipelineIdNameSchema, type PipelineIdName } from "./models/pipeline-id-name.js";
export { pipelineObjectSchema, type PipelineObject } from "./models/pipeline-object.js";
export { pollForTaskInputSchema, type PollForTaskInput } from "./models/poll-for-task-input.js";
export { pollForTaskOutputSchema, type PollForTaskOutput } from "./models/poll-for-task-output.js";
export {
  putPipelineDefinitionInputSchema,
  type PutPipelineDefinitionInput,
} from "./models/put-pipeline-definition-input.js";
export {
  putPipelineDefinitionOutputSchema,
  type PutPipelineDefinitionOutput,
} from "./models/put-pipeline-definition-output.js";
export { querySchema, type Query } from "./models/query.js";
export { queryObjectsInputSchema, type QueryObjectsInput } from "./models/query-objects-input.js";
export { queryObjectsOutputSchema, type QueryObjectsOutput } from "./models/query-objects-output.js";
export { removeTagsInputSchema, type RemoveTagsInput } from "./models/remove-tags-input.js";
export {
  reportTaskProgressInputSchema,
  type ReportTaskProgressInput,
} from "./models/report-task-progress-input.js";
export {
  reportTaskProgressOutputSchema,
  type ReportTaskProgressOutput,
} from "./models/report-task-progress-output.js";
export {
  reportTaskRunnerHeartbeatInputSchema,
  type ReportTaskRunnerHeartbeatInput,
} from "./models/report-task-runner-heartbeat-input.js";
export {
  reportTaskRunnerHeartbeatOutputSchema,
  type ReportTaskRunnerHeartbeatOutput,
} from "./models/report-task-runner-heartbeat-output.js";
export { selectorSchema, type Selector } from "./models/selector.js";
export { setStatusInputSchema, type SetStatusInput } from "./models/set-status-input.js";
export { setTaskStatusInputSchema, type SetTaskStatusInput } from "./models/set-task-status-input.js";
export { tagSchema, type Tag } from "./models/tag.js";
export { taskObjectSchema, type TaskObject } from "./models/task-object.js";
export { TaskStatus, taskStatusSchema } from "./models/task-status.js";
export { Type, typeSchema } from "./models/type.js";
export {
  validatePipelineDefinitionInputSchema,
  type ValidatePipelineDefinitionInput,
} from "./models/validate-pipeline-definition-input.js";
export {
  validatePipelineDefinitionOutputSchema,
  type ValidatePipelineDefinitionOutput,
} from "./models/validate-pipeline-definition-output.js";
export { validationErrorSchema, type ValidationError } from "./models/validation-error.js";
export { validationWarningSchema, type ValidationWarning } from "./models/validation-warning.js";
export { XAmzTarget, xAmzTargetSchema } from "./models/xamz-target.js";
export {
  XAmzTargetAwsDataPipelinePipelineObjectsApi,
  xAmzTargetAwsDataPipelinePipelineObjectsApiSchema,
} from "./models/xamz-target-aws-data-pipeline-pipeline-objects-api.js";
export {
  XAmzTargetAwsDataPipelinePipelinesApi,
  xAmzTargetAwsDataPipelinePipelinesApiSchema,
} from "./models/xamz-target-aws-data-pipeline-pipelines-api.js";
export {
  XAmzTargetAwsDataPipelineTagsApi,
  xAmzTargetAwsDataPipelineTagsApiSchema,
} from "./models/xamz-target-aws-data-pipeline-tags-api.js";
export {
  XAmzTargetDeactivatePipeline,
  xAmzTargetDeactivatePipelineSchema,
} from "./models/xamz-target-deactivate-pipeline.js";
export {
  XAmzTargetDeletePipeline,
  xAmzTargetDeletePipelineSchema,
} from "./models/xamz-target-delete-pipeline.js";
export {
  XAmzTargetDescribeObjects,
  xAmzTargetDescribeObjectsSchema,
} from "./models/xamz-target-describe-objects.js";
export {
  XAmzTargetDescribePipelines,
  xAmzTargetDescribePipelinesSchema,
} from "./models/xamz-target-describe-pipelines.js";
export {
  XAmzTargetEvaluateExpression,
  xAmzTargetEvaluateExpressionSchema,
} from "./models/xamz-target-evaluate-expression.js";
export {
  XAmzTargetListPipelines,
  xAmzTargetListPipelinesSchema,
} from "./models/xamz-target-list-pipelines.js";
export { XAmzTargetPollForTask, xAmzTargetPollForTaskSchema } from "./models/xamz-target-poll-for-task.js";
export {
  XAmzTargetPutPipelineDefinition,
  xAmzTargetPutPipelineDefinitionSchema,
} from "./models/xamz-target-put-pipeline-definition.js";
export { XAmzTargetQueryObjects, xAmzTargetQueryObjectsSchema } from "./models/xamz-target-query-objects.js";
export { XAmzTargetRemoveTags, xAmzTargetRemoveTagsSchema } from "./models/xamz-target-remove-tags.js";
export {
  XAmzTargetReportTaskProgress,
  xAmzTargetReportTaskProgressSchema,
} from "./models/xamz-target-report-task-progress.js";
export {
  XAmzTargetReportTaskRunnerHeartbeat,
  xAmzTargetReportTaskRunnerHeartbeatSchema,
} from "./models/xamz-target-report-task-runner-heartbeat.js";
export { XAmzTargetSetStatus, xAmzTargetSetStatusSchema } from "./models/xamz-target-set-status.js";
export {
  XAmzTargetSetTaskStatus,
  xAmzTargetSetTaskStatusSchema,
} from "./models/xamz-target-set-task-status.js";
export {
  XAmzTargetValidatePipelineDefinition,
  xAmzTargetValidatePipelineDefinitionSchema,
} from "./models/xamz-target-validate-pipeline-definition.js";

export {
  CoreError as AmazonDataPipelineError,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  PaginationError,
  ConfigurationError,
} from "./core/errors.js";
export { ApiError } from "./core/api-error.js";
export { SchemaError } from "./core/validation/schema-error.js";
export {
  defaultLoggingOptions,
  type LoggingOptions,
  type RequestLoggingOptions,
  type Logger,
  type LogDetails,
  type HttpRequestDetails,
  type RequestHeadersDetails,
  type RequestBodyDetails,
  type HttpResponseDetails,
  type ResponseHeadersDetails,
  type HttpRetryingDetails,
  type HttpFailedDetails,
  type LogLevel,
} from "./core/logging.js";
export type { ApiPromise, ApiResult } from "./core/api-promise.js";
export type { Pageable, PageableApiResult } from "./core/pagination/pageable.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { HookOptions, BeforeRequestHook, AfterResponseHook, HookContext } from "./core/hooks.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded, ValidationResult, JsonValue } from "./core/validation/schema.js";
