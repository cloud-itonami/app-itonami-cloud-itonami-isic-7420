import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-7420 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objEngagementIntake = defineObject({
  apiName: "EngagementIntake",
  displayName: "Engagement Intake",
  pluralDisplayName: "Engagement Intakes",
  description: "A booking or commission record that initiates a photographic engagement, capturing scope, schedule, and preliminary requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    subjectName: str(),
    engagementDate: ts(),
    sessionDurationMinutes: int(),
    isMinorSubject: bool(),
    estimatedFee: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objImageRightsAssessment = defineObject({
  apiName: "ImageRightsAssessment",
  displayName: "Image Rights Assessment",
  pluralDisplayName: "Image Rights Assessments",
  description: "A regulatory assessment record evaluating image-rights obligations, usage permissions, and licensing terms for captured photographs.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentDate: ts(),
    usageCategory: str(),
    licenseType: str(),
    rightsCleared: bool(),
    regulatoryNotes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGuardianConsentRecord = defineObject({
  apiName: "GuardianConsentRecord",
  displayName: "Guardian Consent Record",
  pluralDisplayName: "Guardian Consent Records",
  description: "A screening and consent record for minor subjects, documenting guardian authorization and applicable minor-protection regulations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    guardianName: str(),
    guardianRelationship: str(),
    consentObtainedAt: ts(),
    consentVerified: bool(),
    minorAgeYears: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objImageSetDelivery = defineObject({
  apiName: "ImageSetDelivery",
  displayName: "Image Set Delivery",
  pluralDisplayName: "Image Set Deliverys",
  description: "A delivery record for the final set of processed photographs, tracking quality assurance, format specifications, and handoff status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    deliveryDate: ts(),
    imageCount: int(),
    resolutionStandard: str(),
    qualityApproved: bool(),
    deliveryChannel: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShootPhase = defineObject({
  apiName: "ShootPhase",
  displayName: "Shoot Phase",
  pluralDisplayName: "Shoot Phases",
  description: "A discrete phase within the photographic workflow, tracking progression from pre-production through post-processing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    startedAt: ts(),
    completedAt: ts(),
    isCurrent: bool(),
    phaseOrder: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorIdentity = defineObject({
  apiName: "OperatorIdentity",
  displayName: "Operator Identity",
  pluralDisplayName: "Operator Identitys",
  description: "A verified identity record for a licensed photographic operator authorized to perform engagements under this ontology.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorName: str(),
    licenseNumber: str(),
    licenseIssuedAt: ts(),
    isVerified: bool(),
    activeStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEngagementHasShootPhases = defineLink({
  apiName: "engagementHasShootPhases",
  one: {
    object: objEngagementIntake,
    metadata: {
      apiName: "engagement",
      displayName: "engagement",
      pluralDisplayName: "engagement",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShootPhase,
    metadata: {
      apiName: "shootPhases",
      displayName: "shootPhases",
      pluralDisplayName: "shootPhases",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEngagementRequiresRightsAssessment = defineLink({
  apiName: "engagementRequiresRightsAssessment",
  one: {
    object: objEngagementIntake,
    metadata: {
      apiName: "engagementViaEngagementRequiresRightsAssessment",
      displayName: "engagementViaEngagementRequiresRightsAssessment",
      pluralDisplayName: "engagementViaEngagementRequiresRightsAssessment",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objImageRightsAssessment,
    metadata: {
      apiName: "rightsAssessments",
      displayName: "rightsAssessments",
      pluralDisplayName: "rightsAssessments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEngagementTriggersConsentScreening = defineLink({
  apiName: "engagementTriggersConsentScreening",
  one: {
    object: objEngagementIntake,
    metadata: {
      apiName: "engagementViaEngagementTriggersConsentScreening",
      displayName: "engagementViaEngagementTriggersConsentScreening",
      pluralDisplayName: "engagementViaEngagementTriggersConsentScreening",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGuardianConsentRecord,
    metadata: {
      apiName: "consentRecords",
      displayName: "consentRecords",
      pluralDisplayName: "consentRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEngagementDeliversImageSet = defineLink({
  apiName: "engagementDeliversImageSet",
  one: {
    object: objEngagementIntake,
    metadata: {
      apiName: "engagementViaEngagementDeliversImageSet",
      displayName: "engagementViaEngagementDeliversImageSet",
      pluralDisplayName: "engagementViaEngagementDeliversImageSet",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objImageSetDelivery,
    metadata: {
      apiName: "imageSetDeliveries",
      displayName: "imageSetDeliveries",
      pluralDisplayName: "imageSetDeliveries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorPerformsEngagement = defineLink({
  apiName: "operatorPerformsEngagement",
  one: {
    object: objOperatorIdentity,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEngagementIntake,
    metadata: {
      apiName: "engagements",
      displayName: "engagements",
      pluralDisplayName: "engagements",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterEngagementIntake = defineCreateObjectAction({
  objectType: objEngagementIntake,
  apiName: "register-engagement-intake",
  displayName: "Register Engagement Intake",
  description: "Creates a new engagement intake record, validating subject information and determining whether minor-subject consent screening is required.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    subjectName: reqStr(),
    engagementDate: reqTs(),
    sessionDurationMinutes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitRightsAssessment = defineCreateObjectAction({
  objectType: objImageRightsAssessment,
  apiName: "submit-rights-assessment",
  displayName: "Submit Image Rights Assessment",
  description: "Records a regulatory image-rights assessment for an engagement, evaluating usage permissions and licensing obligations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentDate: reqTs(),
    usageCategory: reqStr(),
    licenseType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyGuardianConsent = defineCreateObjectAction({
  objectType: objGuardianConsentRecord,
  apiName: "verify-guardian-consent",
  displayName: "Verify Guardian Consent",
  description: "Verifies that guardian consent has been properly obtained and documented for a minor subject, cross-checking identity records.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    guardianName: reqStr(),
    guardianRelationship: reqStr(),
    consentObtainedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveImageSetDelivery = defineCreateObjectAction({
  objectType: objImageSetDelivery,
  apiName: "approve-image-set-delivery",
  displayName: "Approve Image Set Delivery",
  description: "Approves a final image set for delivery after quality assurance review and rights clearance confirmation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    deliveryDate: reqTs(),
    imageCount: reqInt(),
    resolutionStandard: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceShootPhase = defineCreateObjectAction({
  objectType: objShootPhase,
  apiName: "advance-shoot-phase",
  displayName: "Advance Shoot Phase",
  description: "Transitions the current shoot phase to completed and activates the next phase in the photographic workflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenewOperatorIdentity = defineCreateObjectAction({
  objectType: objOperatorIdentity,
  apiName: "renew-operator-identity",
  displayName: "Renew Operator Identity",
  description: "Renews or re-verifies a licensed operator's identity record, confirming continued authorization to perform engagements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorName: reqStr(),
    licenseNumber: reqStr(),
    licenseIssuedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
