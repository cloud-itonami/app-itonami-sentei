import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace proposePrune {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    branchId: {
      displayName: 'BranchId';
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
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    historyPreserved: {
      displayName: 'HistoryPreserved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    pruneId: {
      displayName: 'PruneId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    pruneTimestamp: {
      displayName: 'PruneTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    reversible: {
      displayName: 'Reversible';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    signedBy: {
      displayName: 'SignedBy';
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
   * Council members propose a signed, reversible prune against a charter-violating branch after it has manifested.
   */
  export interface Params {
    readonly branchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly historyPreserved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly pruneId: ActionParam.PrimitiveType<'string'>;

    readonly pruneTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly reversible: ActionParam.PrimitiveType<'boolean'>;

    readonly signedBy: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Council members propose a signed, reversible prune against a charter-violating branch after it has manifested.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: proposePrune.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<proposePrune.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Council members propose a signed, reversible prune against a charter-violating branch after it has manifested.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [branchId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [historyPreserved]
 * @param {ActionParam.PrimitiveType<"string">} pruneId
 * @param {ActionParam.PrimitiveType<"timestamp">} pruneTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} reversible
 * @param {ActionParam.PrimitiveType<"string">} signedBy
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface proposePrune extends ActionDefinition<proposePrune.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'proposePrune';
    description: 'Council members propose a signed, reversible prune against a charter-violating branch after it has manifested.';
    displayName: 'Propose Prune';
    modifiedEntities: {
      PruneRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: proposePrune.ParamsDefinition;
    rid: 'ri.action.propose-prune';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'propose-prune';

    signatures: proposePrune.Signatures;
  };
  apiName: 'proposePrune';
  type: 'action';
  unsanitizedApiName: 'propose-prune';
  osdkMetadata: typeof $osdkMetadata;
}

export const proposePrune: proposePrune = {
  apiName: 'proposePrune',
  type: 'action',
  unsanitizedApiName: 'propose-prune',
  osdkMetadata: $osdkMetadata,
};
