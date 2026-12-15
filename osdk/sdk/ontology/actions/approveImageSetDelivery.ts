import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveImageSetDelivery {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deliveryChannel: {
      displayName: 'DeliveryChannel';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    deliveryDate: {
      displayName: 'DeliveryDate';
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
    imageCount: {
      displayName: 'ImageCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    qualityApproved: {
      displayName: 'QualityApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    resolutionStandard: {
      displayName: 'ResolutionStandard';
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
   * Approves a final image set for delivery after quality assurance review and rights clearance confirmation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deliveryChannel?: ActionParam.PrimitiveType<'string'> | null;

    readonly deliveryDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly imageCount: ActionParam.PrimitiveType<'integer'>;

    readonly qualityApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly resolutionStandard: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approves a final image set for delivery after quality assurance review and rights clearance confirmation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveImageSetDelivery.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveImageSetDelivery.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Approves a final image set for delivery after quality assurance review and rights clearance confirmation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [deliveryChannel]
 * @param {ActionParam.PrimitiveType<"timestamp">} deliveryDate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} imageCount
 * @param {ActionParam.PrimitiveType<"boolean">} [qualityApproved]
 * @param {ActionParam.PrimitiveType<"string">} resolutionStandard
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveImageSetDelivery extends ActionDefinition<approveImageSetDelivery.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveImageSetDelivery';
    description: 'Approves a final image set for delivery after quality assurance review and rights clearance confirmation.';
    displayName: 'Approve Image Set Delivery';
    modifiedEntities: {
      ImageSetDelivery: {
        created: true;
        modified: false;
      };
    };
    parameters: approveImageSetDelivery.ParamsDefinition;
    rid: 'ri.action.approve-image-set-delivery';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-image-set-delivery';

    signatures: approveImageSetDelivery.Signatures;
  };
  apiName: 'approveImageSetDelivery';
  type: 'action';
  unsanitizedApiName: 'approve-image-set-delivery';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveImageSetDelivery: approveImageSetDelivery = {
  apiName: 'approveImageSetDelivery',
  type: 'action',
  unsanitizedApiName: 'approve-image-set-delivery',
  osdkMetadata: $osdkMetadata,
};
