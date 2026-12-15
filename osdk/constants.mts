export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-8110" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-811-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.combinedfacilitiessupport" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic8110" as const;
export const ONTOLOGY_DISPLAY_NAME = "Combined Facilities Support Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 8110 combined facilities support activities — a single contractor coordinating cleaning, security, maintenance, and grounds-keeping under one contract." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/combined-facilities-support-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ServiceRecord": "entityId",
  "CrewAssignment": "entityId",
  "SupplyOrder": "entityId",
  "FacilityConcern": "entityId",
  "ContractScope": "entityId",
  "OperatorSession": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-service-record": {
    "objectType": "ServiceRecord",
    "primaryKey": "entityId"
  },
  "assign-crew-to-site": {
    "objectType": "CrewAssignment",
    "primaryKey": "entityId"
  },
  "place-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  },
  "flag-facility-concern": {
    "objectType": "FacilityConcern",
    "primaryKey": "entityId"
  },
  "resolve-facility-concern": {
    "objectType": "FacilityConcern",
    "primaryKey": "entityId"
  },
  "start-operator-session": {
    "objectType": "OperatorSession",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
