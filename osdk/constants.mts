export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-2822" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-282-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.machinetoolmanufacturing" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic2822" as const;
export const ONTOLOGY_DISPLAY_NAME = "Machine Tool Manufacturing Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 2822 metal-forming machinery and machine tool manufacturing, covering unit intake, ISO 230 accuracy testing, robot dispatch, and certificate issuance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/machine-tool-manufacturing-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MachineToolUnit": "entityId",
  "AccuracyTestRecord": "entityId",
  "DesignRuleSet": "entityId",
  "RobotDispatchOrder": "entityId",
  "AccuracyCertificate": "entityId",
  "ConformityAuditEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-unit-intake": {
    "objectType": "MachineToolUnit",
    "primaryKey": "entityId"
  },
  "conduct-accuracy-test": {
    "objectType": "AccuracyTestRecord",
    "primaryKey": "entityId"
  },
  "issue-accuracy-certificate": {
    "objectType": "AccuracyCertificate",
    "primaryKey": "entityId"
  },
  "dispatch-robot-unit": {
    "objectType": "RobotDispatchOrder",
    "primaryKey": "entityId"
  },
  "record-conformity-audit": {
    "objectType": "ConformityAuditEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
