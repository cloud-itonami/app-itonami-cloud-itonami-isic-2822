import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchRobotUnit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    destinationPlant: {
      displayName: 'DestinationPlant';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    dispatchOrderId: {
      displayName: 'DispatchOrderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    dispatchTimestamp: {
      displayName: 'DispatchTimestamp';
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
    isCompleted: {
      displayName: 'IsCompleted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    robotUnitId: {
      displayName: 'RobotUnitId';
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
   * Creates a robot dispatch order to send a robot unit to a destination plant.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly destinationPlant?: ActionParam.PrimitiveType<'string'> | null;

    readonly dispatchOrderId: ActionParam.PrimitiveType<'string'>;

    readonly dispatchTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompleted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly robotUnitId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a robot dispatch order to send a robot unit to a destination plant.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchRobotUnit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchRobotUnit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a robot dispatch order to send a robot unit to a destination plant.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [destinationPlant]
 * @param {ActionParam.PrimitiveType<"string">} dispatchOrderId
 * @param {ActionParam.PrimitiveType<"timestamp">} dispatchTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompleted]
 * @param {ActionParam.PrimitiveType<"string">} robotUnitId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchRobotUnit extends ActionDefinition<dispatchRobotUnit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchRobotUnit';
    description: 'Creates a robot dispatch order to send a robot unit to a destination plant.';
    displayName: 'Dispatch Robot Unit';
    modifiedEntities: {
      RobotDispatchOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchRobotUnit.ParamsDefinition;
    rid: 'ri.action.dispatch-robot-unit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-robot-unit';

    signatures: dispatchRobotUnit.Signatures;
  };
  apiName: 'dispatchRobotUnit';
  type: 'action';
  unsanitizedApiName: 'dispatch-robot-unit';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchRobotUnit: dispatchRobotUnit = {
  apiName: 'dispatchRobotUnit',
  type: 'action',
  unsanitizedApiName: 'dispatch-robot-unit',
  osdkMetadata: $osdkMetadata,
};
