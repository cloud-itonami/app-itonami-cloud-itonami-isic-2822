import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AccuracyTestRecord } from './AccuracyTestRecord.js';
import type { DesignRuleSet } from './DesignRuleSet.js';
import type { AccuracyCertificate } from './AccuracyCertificate.js';
import type { RobotDispatchOrder } from './RobotDispatchOrder.js';
import type { ConformityAuditEntry } from './ConformityAuditEntry.js';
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

export namespace MachineToolUnit {
  export type PropertyKeys =
    | 'createdAt'
    | 'designWeightKg'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'intakeTimestamp'
    | 'isDispatched'
    | 'machineType'
    | 'unitSerialNumber'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly accuracyTests: AccuracyTestRecord.ObjectSet;
    readonly auditEntries: $SingleLinkAccessor<ConformityAuditEntry>;
    readonly certificates: AccuracyCertificate.ObjectSet;
    readonly conformingRuleSets: DesignRuleSet.ObjectSet;
    readonly dispatchOrders: $SingleLinkAccessor<RobotDispatchOrder>;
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
     *   display name: 'DesignWeightKg'
     */
    readonly designWeightKg: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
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
     *   display name: 'IntakeTimestamp'
     */
    readonly intakeTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsDispatched'
     */
    readonly isDispatched: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MachineType'
     */
    readonly machineType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UnitSerialNumber'
     */
    readonly unitSerialNumber: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<MachineToolUnit, MachineToolUnit.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MachineToolUnit.Props = keyof MachineToolUnit.Props,
  > = $Osdk.Instance<MachineToolUnit, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MachineToolUnit.Props = keyof MachineToolUnit.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MachineToolUnit extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MachineToolUnit';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MachineToolUnit.ObjectSet;
    props: MachineToolUnit.Props;
    linksType: MachineToolUnit.Links;
    strictProps: MachineToolUnit.StrictProps;
    requiredProps: 'entityId';
    apiName: 'MachineToolUnit';
    description: 'A manufactured metal-forming machine or machine tool unit tracked from intake through accuracy testing to dispatch.';
    displayName: 'Machine Tool Unit';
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
      accuracyTests: $ObjectMetadata.Link<AccuracyTestRecord, true>;
      auditEntries: $ObjectMetadata.Link<ConformityAuditEntry, false>;
      certificates: $ObjectMetadata.Link<AccuracyCertificate, true>;
      conformingRuleSets: $ObjectMetadata.Link<DesignRuleSet, true>;
      dispatchOrders: $ObjectMetadata.Link<RobotDispatchOrder, false>;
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
       *   display name: 'DesignWeightKg'
       */
      designWeightKg: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'IntakeTimestamp'
       */
      intakeTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsDispatched'
       */
      isDispatched: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MachineType'
       */
      machineType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UnitSerialNumber'
       */
      unitSerialNumber: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.MachineToolUnit';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const MachineToolUnit = {
  type: 'object',
  apiName: 'MachineToolUnit',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MachineToolUnit',
  },
} satisfies MachineToolUnit & { internalDoNotUseMetadata: { rid: string } } as MachineToolUnit;
