import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace appendDatom {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    appendedAt: {
      displayName: 'AppendedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    branchId: {
      displayName: 'BranchId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    branchRef: {
      displayName: 'BranchRef';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    datomId: {
      displayName: 'DatomId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entryType: {
      displayName: 'EntryType';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    payloadDigest: {
      displayName: 'PayloadDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
   * Append a new immutable entry to the append-only Datom log for a branch manifestation or governance event.
   */
  export interface Params {
    readonly appendedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly branchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly branchRef: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly datomId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryType: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly payloadDigest: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Append a new immutable entry to the append-only Datom log for a branch manifestation or governance event.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: appendDatom.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<appendDatom.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Append a new immutable entry to the append-only Datom log for a branch manifestation or governance event.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [appendedAt]
 * @param {ActionParam.PrimitiveType<"string">} [branchId]
 * @param {ActionParam.PrimitiveType<"string">} branchRef
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} datomId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entryType
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} payloadDigest
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface appendDatom extends ActionDefinition<appendDatom.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'appendDatom';
    description: 'Append a new immutable entry to the append-only Datom log for a branch manifestation or governance event.';
    displayName: 'Append Datom';
    modifiedEntities: {
      DatomEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: appendDatom.ParamsDefinition;
    rid: 'ri.action.append-datom';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'append-datom';

    signatures: appendDatom.Signatures;
  };
  apiName: 'appendDatom';
  type: 'action';
  unsanitizedApiName: 'append-datom';
  osdkMetadata: typeof $osdkMetadata;
}

export const appendDatom: appendDatom = {
  apiName: 'appendDatom',
  type: 'action',
  unsanitizedApiName: 'append-datom',
  osdkMetadata: $osdkMetadata,
};
