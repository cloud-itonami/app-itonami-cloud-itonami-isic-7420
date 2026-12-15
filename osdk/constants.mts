export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-7420" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-742-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.photographicactivitiesisic7420" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic7420" as const;
export const ONTOLOGY_DISPLAY_NAME = "Photographic Studio Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 7420 photographic activities covering engagement intake, image-rights assessment, minor-subject guardian-consent screening, and final-image-set delivery." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/photographic-activities-isic-7420-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EngagementIntake": "entityId",
  "ImageRightsAssessment": "entityId",
  "GuardianConsentRecord": "entityId",
  "ImageSetDelivery": "entityId",
  "ShootPhase": "entityId",
  "OperatorIdentity": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-engagement-intake": {
    "objectType": "EngagementIntake",
    "primaryKey": "entityId"
  },
  "submit-rights-assessment": {
    "objectType": "ImageRightsAssessment",
    "primaryKey": "entityId"
  },
  "verify-guardian-consent": {
    "objectType": "GuardianConsentRecord",
    "primaryKey": "entityId"
  },
  "approve-image-set-delivery": {
    "objectType": "ImageSetDelivery",
    "primaryKey": "entityId"
  },
  "advance-shoot-phase": {
    "objectType": "ShootPhase",
    "primaryKey": "entityId"
  },
  "renew-operator-identity": {
    "objectType": "OperatorIdentity",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
