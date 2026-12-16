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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    prunedAt: {
      displayName: 'PrunedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    pruneRecordId: {
      displayName: 'PruneRecordId';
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
    targetBranchId: {
      displayName: 'TargetBranchId';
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
    violatedRuleIds: {
      displayName: 'ViolatedRuleIds';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    voteId: {
      displayName: 'VoteId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Propose a signed prune action against a charter-violating branch, requiring Council member authority.
   */
  export interface Params {
    readonly branchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly prunedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly pruneRecordId: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly targetBranchId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly violatedRuleIds: ActionParam.PrimitiveType<'string'>;

    readonly voteId?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Propose a signed prune action against a charter-violating branch, requiring Council member authority.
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
 * Propose a signed prune action against a charter-violating branch, requiring Council member authority.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [branchId]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"timestamp">} prunedAt
 * @param {ActionParam.PrimitiveType<"string">} pruneRecordId
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} targetBranchId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} violatedRuleIds
 * @param {ActionParam.PrimitiveType<"string">} [voteId]
 */
export interface proposePrune extends ActionDefinition<proposePrune.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'proposePrune';
    description: 'Propose a signed prune action against a charter-violating branch, requiring Council member authority.';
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
