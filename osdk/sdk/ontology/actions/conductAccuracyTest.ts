import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace conductAccuracyTest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    geometricDeviationMm: {
      displayName: 'GeometricDeviationMm';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isPassed: {
      displayName: 'IsPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    positioningErrorMm: {
      displayName: 'PositioningErrorMm';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    testIdentifier: {
      displayName: 'TestIdentifier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    testTimestamp: {
      displayName: 'TestTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Records an ISO 230 accuracy test result for a machine tool unit, capturing geometric and positioning deviations.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly geometricDeviationMm: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly positioningErrorMm?: ActionParam.PrimitiveType<'double'> | null;

    readonly testIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly testTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records an ISO 230 accuracy test result for a machine tool unit, capturing geometric and positioning deviations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: conductAccuracyTest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<conductAccuracyTest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records an ISO 230 accuracy test result for a machine tool unit, capturing geometric and positioning deviations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} geometricDeviationMm
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPassed]
 * @param {ActionParam.PrimitiveType<"double">} [positioningErrorMm]
 * @param {ActionParam.PrimitiveType<"string">} testIdentifier
 * @param {ActionParam.PrimitiveType<"timestamp">} testTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface conductAccuracyTest extends ActionDefinition<conductAccuracyTest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'conductAccuracyTest';
    description: 'Records an ISO 230 accuracy test result for a machine tool unit, capturing geometric and positioning deviations.';
    displayName: 'Conduct Accuracy Test';
    modifiedEntities: {
      AccuracyTestRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: conductAccuracyTest.ParamsDefinition;
    rid: 'ri.action.conduct-accuracy-test';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'conduct-accuracy-test';

    signatures: conductAccuracyTest.Signatures;
  };
  apiName: 'conductAccuracyTest';
  type: 'action';
  unsanitizedApiName: 'conduct-accuracy-test';
  osdkMetadata: typeof $osdkMetadata;
}

export const conductAccuracyTest: conductAccuracyTest = {
  apiName: 'conductAccuracyTest',
  type: 'action',
  unsanitizedApiName: 'conduct-accuracy-test',
  osdkMetadata: $osdkMetadata,
};
