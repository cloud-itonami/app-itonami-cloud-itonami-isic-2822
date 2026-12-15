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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-2822 under ADR-2608130100 and ADR-0093.",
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

export const objMachineToolUnit = defineObject({
  apiName: "MachineToolUnit",
  displayName: "Machine Tool Unit",
  pluralDisplayName: "Machine Tool Units",
  description: "A manufactured metal-forming machine or machine tool unit tracked from intake through accuracy testing to dispatch.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    unitSerialNumber: str(),
    machineType: str(),
    intakeTimestamp: ts(),
    designWeightKg: dbl(),
    isDispatched: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAccuracyTestRecord = defineObject({
  apiName: "AccuracyTestRecord",
  displayName: "Accuracy Test Record",
  pluralDisplayName: "Accuracy Test Records",
  description: "An ISO 230 geometric and positioning accuracy test performed on a machine tool unit.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    testIdentifier: str(),
    testTimestamp: ts(),
    geometricDeviationMm: dbl(),
    positioningErrorMm: dbl(),
    isPassed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDesignRuleSet = defineObject({
  apiName: "DesignRuleSet",
  displayName: "Design Rule Set",
  pluralDisplayName: "Design Rule Sets",
  description: "A jurisdiction-specific set of design rules and conformity criteria applied during manufacturing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleSetCode: str(),
    jurisdiction: str(),
    effectiveDate: ts(),
    ruleCount: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRobotDispatchOrder = defineObject({
  apiName: "RobotDispatchOrder",
  displayName: "Robot Dispatch Order",
  pluralDisplayName: "Robot Dispatch Orders",
  description: "An order to dispatch a robot unit to a machine tool plant for assembly or testing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    dispatchOrderId: str(),
    robotUnitId: str(),
    dispatchTimestamp: ts(),
    destinationPlant: str(),
    isCompleted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAccuracyCertificate = defineObject({
  apiName: "AccuracyCertificate",
  displayName: "Accuracy Certificate",
  pluralDisplayName: "Accuracy Certificates",
  description: "An issued certificate confirming ISO 230 accuracy compliance for a machine tool unit.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    certificateNumber: str(),
    issuedTimestamp: ts(),
    certifiedAccuracyMm: dbl(),
    issuingAuthority: str(),
    isValid: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConformityAuditEntry = defineObject({
  apiName: "ConformityAuditEntry",
  displayName: "Conformity Audit Entry",
  pluralDisplayName: "Conformity Audit Entrys",
  description: "An immutable audit ledger entry recording a conformity verification event.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    auditEntryId: str(),
    auditTimestamp: ts(),
    auditResult: str(),
    auditorId: str(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkUnitHasAccuracyTest = defineLink({
  apiName: "unitHasAccuracyTest",
  one: {
    object: objMachineToolUnit,
    metadata: {
      apiName: "accuracyTests",
      displayName: "accuracyTests",
      pluralDisplayName: "accuracyTests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAccuracyTestRecord,
    metadata: {
      apiName: "testedUnit",
      displayName: "testedUnit",
      pluralDisplayName: "testedUnit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkUnitConformsToRuleSet = defineLink({
  apiName: "unitConformsToRuleSet",
  one: {
    object: objMachineToolUnit,
    metadata: {
      apiName: "conformingRuleSets",
      displayName: "conformingRuleSets",
      pluralDisplayName: "conformingRuleSets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDesignRuleSet,
    metadata: {
      apiName: "conformingUnits",
      displayName: "conformingUnits",
      pluralDisplayName: "conformingUnits",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkUnitHasCertificate = defineLink({
  apiName: "unitHasCertificate",
  one: {
    object: objMachineToolUnit,
    metadata: {
      apiName: "certificates",
      displayName: "certificates",
      pluralDisplayName: "certificates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAccuracyCertificate,
    metadata: {
      apiName: "certifiedUnit",
      displayName: "certifiedUnit",
      pluralDisplayName: "certifiedUnit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRobotDispatchTargetsUnit = defineLink({
  apiName: "robotDispatchTargetsUnit",
  one: {
    object: objRobotDispatchOrder,
    metadata: {
      apiName: "dispatchedUnits",
      displayName: "dispatchedUnits",
      pluralDisplayName: "dispatchedUnits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMachineToolUnit,
    metadata: {
      apiName: "dispatchOrders",
      displayName: "dispatchOrders",
      pluralDisplayName: "dispatchOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditCoversUnit = defineLink({
  apiName: "auditCoversUnit",
  one: {
    object: objConformityAuditEntry,
    metadata: {
      apiName: "auditedUnits",
      displayName: "auditedUnits",
      pluralDisplayName: "auditedUnits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMachineToolUnit,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterUnitIntake = defineCreateObjectAction({
  objectType: objMachineToolUnit,
  apiName: "register-unit-intake",
  displayName: "Register Unit Intake",
  description: "Registers a new machine tool unit at intake with serial number, machine type, and design weight.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    unitSerialNumber: reqStr(),
    machineType: reqStr(),
    intakeTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductAccuracyTest = defineCreateObjectAction({
  objectType: objAccuracyTestRecord,
  apiName: "conduct-accuracy-test",
  displayName: "Conduct Accuracy Test",
  description: "Records an ISO 230 accuracy test result for a machine tool unit, capturing geometric and positioning deviations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    testIdentifier: reqStr(),
    testTimestamp: reqTs(),
    geometricDeviationMm: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueAccuracyCertificate = defineCreateObjectAction({
  objectType: objAccuracyCertificate,
  apiName: "issue-accuracy-certificate",
  displayName: "Issue Accuracy Certificate",
  description: "Issues an accuracy certificate for a machine tool unit that has passed ISO 230 testing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    certificateNumber: reqStr(),
    issuedTimestamp: reqTs(),
    certifiedAccuracyMm: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchRobotUnit = defineCreateObjectAction({
  objectType: objRobotDispatchOrder,
  apiName: "dispatch-robot-unit",
  displayName: "Dispatch Robot Unit",
  description: "Creates a robot dispatch order to send a robot unit to a destination plant.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    dispatchOrderId: reqStr(),
    robotUnitId: reqStr(),
    dispatchTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordConformityAudit = defineCreateObjectAction({
  objectType: objConformityAuditEntry,
  apiName: "record-conformity-audit",
  displayName: "Record Conformity Audit",
  description: "Appends an immutable audit ledger entry recording a conformity verification event for a unit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    auditEntryId: reqStr(),
    auditTimestamp: reqTs(),
    auditResult: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
