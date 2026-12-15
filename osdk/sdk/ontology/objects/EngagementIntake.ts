import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ShootPhase } from './ShootPhase.js';
import type { ImageRightsAssessment } from './ImageRightsAssessment.js';
import type { GuardianConsentRecord } from './GuardianConsentRecord.js';
import type { ImageSetDelivery } from './ImageSetDelivery.js';
import type { OperatorIdentity } from './OperatorIdentity.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace EngagementIntake {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'engagementDate'
    | 'entityId'
    | 'estimatedFee'
    | 'executionMode'
    | 'governanceStatus'
    | 'isMinorSubject'
    | 'sessionDurationMinutes'
    | 'subjectName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly engagement: ShootPhase.ObjectSet;
    readonly engagements: $SingleLinkAccessor<OperatorIdentity>;
    readonly engagementViaEngagementDeliversImageSet: ImageSetDelivery.ObjectSet;
    readonly engagementViaEngagementRequiresRightsAssessment: ImageRightsAssessment.ObjectSet;
    readonly engagementViaEngagementTriggersConsentScreening: GuardianConsentRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EngagementDate'
     */
    readonly engagementDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EstimatedFee'
     */
    readonly estimatedFee: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsMinorSubject'
     */
    readonly isMinorSubject: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SessionDurationMinutes'
     */
    readonly sessionDurationMinutes: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubjectName'
     */
    readonly subjectName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<EngagementIntake, EngagementIntake.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EngagementIntake.Props = keyof EngagementIntake.Props,
  > = $Osdk.Instance<EngagementIntake, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EngagementIntake.Props = keyof EngagementIntake.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EngagementIntake extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EngagementIntake';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EngagementIntake.ObjectSet;
    props: EngagementIntake.Props;
    linksType: EngagementIntake.Links;
    strictProps: EngagementIntake.StrictProps;
    requiredProps: 'entityId';
    apiName: 'EngagementIntake';
    description: 'A booking or commission record that initiates a photographic engagement, capturing scope, schedule, and preliminary requirements.';
    displayName: 'Engagement Intake';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      engagement: $ObjectMetadata.Link<ShootPhase, true>;
      engagements: $ObjectMetadata.Link<OperatorIdentity, false>;
      engagementViaEngagementDeliversImageSet: $ObjectMetadata.Link<ImageSetDelivery, true>;
      engagementViaEngagementRequiresRightsAssessment: $ObjectMetadata.Link<ImageRightsAssessment, true>;
      engagementViaEngagementTriggersConsentScreening: $ObjectMetadata.Link<GuardianConsentRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EngagementDate'
       */
      engagementDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EstimatedFee'
       */
      estimatedFee: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsMinorSubject'
       */
      isMinorSubject: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SessionDurationMinutes'
       */
      sessionDurationMinutes: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubjectName'
       */
      subjectName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.EngagementIntake';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const EngagementIntake = {
  type: 'object',
  apiName: 'EngagementIntake',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EngagementIntake',
  },
} satisfies EngagementIntake & { internalDoNotUseMetadata: { rid: string } } as EngagementIntake;
