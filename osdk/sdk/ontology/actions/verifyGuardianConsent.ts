import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyGuardianConsent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    consentObtainedAt: {
      displayName: 'ConsentObtainedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    consentVerified: {
      displayName: 'ConsentVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    guardianName: {
      displayName: 'GuardianName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    guardianRelationship: {
      displayName: 'GuardianRelationship';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    minorAgeYears: {
      displayName: 'MinorAgeYears';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Verifies that guardian consent has been properly obtained and documented for a minor subject, cross-checking identity records.
   */
  export interface Params {
    readonly consentObtainedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly consentVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly guardianName: ActionParam.PrimitiveType<'string'>;

    readonly guardianRelationship: ActionParam.PrimitiveType<'string'>;

    readonly minorAgeYears?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Verifies that guardian consent has been properly obtained and documented for a minor subject, cross-checking identity records.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyGuardianConsent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyGuardianConsent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Verifies that guardian consent has been properly obtained and documented for a minor subject, cross-checking identity records.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} consentObtainedAt
 * @param {ActionParam.PrimitiveType<"boolean">} [consentVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} guardianName
 * @param {ActionParam.PrimitiveType<"string">} guardianRelationship
 * @param {ActionParam.PrimitiveType<"integer">} [minorAgeYears]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyGuardianConsent extends ActionDefinition<verifyGuardianConsent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyGuardianConsent';
    description: 'Verifies that guardian consent has been properly obtained and documented for a minor subject, cross-checking identity records.';
    displayName: 'Verify Guardian Consent';
    modifiedEntities: {
      GuardianConsentRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyGuardianConsent.ParamsDefinition;
    rid: 'ri.action.verify-guardian-consent';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-guardian-consent';

    signatures: verifyGuardianConsent.Signatures;
  };
  apiName: 'verifyGuardianConsent';
  type: 'action';
  unsanitizedApiName: 'verify-guardian-consent';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyGuardianConsent: verifyGuardianConsent = {
  apiName: 'verifyGuardianConsent',
  type: 'action',
  unsanitizedApiName: 'verify-guardian-consent',
  osdkMetadata: $osdkMetadata,
};
