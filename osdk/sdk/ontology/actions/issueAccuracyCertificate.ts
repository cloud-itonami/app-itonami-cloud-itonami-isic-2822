import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueAccuracyCertificate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    certificateNumber: {
      displayName: 'CertificateNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    certifiedAccuracyMm: {
      displayName: 'CertifiedAccuracyMm';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    issuedTimestamp: {
      displayName: 'IssuedTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    issuingAuthority: {
      displayName: 'IssuingAuthority';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isValid: {
      displayName: 'IsValid';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Issues an accuracy certificate for a machine tool unit that has passed ISO 230 testing.
   */
  export interface Params {
    readonly certificateNumber: ActionParam.PrimitiveType<'string'>;

    readonly certifiedAccuracyMm: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issuedTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly issuingAuthority?: ActionParam.PrimitiveType<'string'> | null;

    readonly isValid?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Issues an accuracy certificate for a machine tool unit that has passed ISO 230 testing.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueAccuracyCertificate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueAccuracyCertificate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Issues an accuracy certificate for a machine tool unit that has passed ISO 230 testing.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} certificateNumber
 * @param {ActionParam.PrimitiveType<"double">} certifiedAccuracyMm
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} issuedTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [issuingAuthority]
 * @param {ActionParam.PrimitiveType<"boolean">} [isValid]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueAccuracyCertificate extends ActionDefinition<issueAccuracyCertificate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueAccuracyCertificate';
    description: 'Issues an accuracy certificate for a machine tool unit that has passed ISO 230 testing.';
    displayName: 'Issue Accuracy Certificate';
    modifiedEntities: {
      AccuracyCertificate: {
        created: true;
        modified: false;
      };
    };
    parameters: issueAccuracyCertificate.ParamsDefinition;
    rid: 'ri.action.issue-accuracy-certificate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-accuracy-certificate';

    signatures: issueAccuracyCertificate.Signatures;
  };
  apiName: 'issueAccuracyCertificate';
  type: 'action';
  unsanitizedApiName: 'issue-accuracy-certificate';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueAccuracyCertificate: issueAccuracyCertificate = {
  apiName: 'issueAccuracyCertificate',
  type: 'action',
  unsanitizedApiName: 'issue-accuracy-certificate',
  osdkMetadata: $osdkMetadata,
};
