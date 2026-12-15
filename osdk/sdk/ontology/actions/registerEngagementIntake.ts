import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerEngagementIntake {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    engagementDate: {
      displayName: 'EngagementDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    estimatedFee: {
      displayName: 'EstimatedFee';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isMinorSubject: {
      displayName: 'IsMinorSubject';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sessionDurationMinutes: {
      displayName: 'SessionDurationMinutes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    subjectName: {
      displayName: 'SubjectName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a new engagement intake record, validating subject information and determining whether minor-subject consent screening is required.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly engagementDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedFee?: ActionParam.PrimitiveType<'double'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isMinorSubject?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sessionDurationMinutes: ActionParam.PrimitiveType<'integer'>;

    readonly subjectName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new engagement intake record, validating subject information and determining whether minor-subject consent screening is required.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerEngagementIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerEngagementIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new engagement intake record, validating subject information and determining whether minor-subject consent screening is required.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} engagementDate
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} [estimatedFee]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isMinorSubject]
 * @param {ActionParam.PrimitiveType<"integer">} sessionDurationMinutes
 * @param {ActionParam.PrimitiveType<"string">} subjectName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerEngagementIntake extends ActionDefinition<registerEngagementIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerEngagementIntake';
    description: 'Creates a new engagement intake record, validating subject information and determining whether minor-subject consent screening is required.';
    displayName: 'Register Engagement Intake';
    modifiedEntities: {
      EngagementIntake: {
        created: true;
        modified: false;
      };
    };
    parameters: registerEngagementIntake.ParamsDefinition;
    rid: 'ri.action.register-engagement-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-engagement-intake';

    signatures: registerEngagementIntake.Signatures;
  };
  apiName: 'registerEngagementIntake';
  type: 'action';
  unsanitizedApiName: 'register-engagement-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerEngagementIntake: registerEngagementIntake = {
  apiName: 'registerEngagementIntake',
  type: 'action',
  unsanitizedApiName: 'register-engagement-intake',
  osdkMetadata: $osdkMetadata,
};
