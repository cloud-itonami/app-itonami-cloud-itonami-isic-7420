import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitRightsAssessment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessmentDate: {
      displayName: 'AssessmentDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    licenseType: {
      displayName: 'LicenseType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    regulatoryNotes: {
      displayName: 'RegulatoryNotes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    rightsCleared: {
      displayName: 'RightsCleared';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    usageCategory: {
      displayName: 'UsageCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Records a regulatory image-rights assessment for an engagement, evaluating usage permissions and licensing obligations.
   */
  export interface Params {
    readonly assessmentDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly licenseType: ActionParam.PrimitiveType<'string'>;

    readonly regulatoryNotes?: ActionParam.PrimitiveType<'string'> | null;

    readonly rightsCleared?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly usageCategory: ActionParam.PrimitiveType<'string'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a regulatory image-rights assessment for an engagement, evaluating usage permissions and licensing obligations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitRightsAssessment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitRightsAssessment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a regulatory image-rights assessment for an engagement, evaluating usage permissions and licensing obligations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} assessmentDate
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} licenseType
 * @param {ActionParam.PrimitiveType<"string">} [regulatoryNotes]
 * @param {ActionParam.PrimitiveType<"boolean">} [rightsCleared]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} usageCategory
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitRightsAssessment extends ActionDefinition<submitRightsAssessment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitRightsAssessment';
    description: 'Records a regulatory image-rights assessment for an engagement, evaluating usage permissions and licensing obligations.';
    displayName: 'Submit Image Rights Assessment';
    modifiedEntities: {
      ImageRightsAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: submitRightsAssessment.ParamsDefinition;
    rid: 'ri.action.submit-rights-assessment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-rights-assessment';

    signatures: submitRightsAssessment.Signatures;
  };
  apiName: 'submitRightsAssessment';
  type: 'action';
  unsanitizedApiName: 'submit-rights-assessment';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitRightsAssessment: submitRightsAssessment = {
  apiName: 'submitRightsAssessment',
  type: 'action',
  unsanitizedApiName: 'submit-rights-assessment',
  osdkMetadata: $osdkMetadata,
};
