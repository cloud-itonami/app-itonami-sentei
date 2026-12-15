import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace castVote {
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
    memberId: {
      displayName: 'MemberId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    pruneId: {
      displayName: 'PruneId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    signatureHash: {
      displayName: 'SignatureHash';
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
    voteChoice: {
      displayName: 'VoteChoice';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    voteId: {
      displayName: 'VoteId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    voteTimestamp: {
      displayName: 'VoteTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * A Council member casts a signed vote to approve or reject a proposed prune.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly memberId: ActionParam.PrimitiveType<'string'>;

    readonly pruneId?: ActionParam.PrimitiveType<'string'> | null;

    readonly signatureHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly voteChoice: ActionParam.PrimitiveType<'string'>;

    readonly voteId: ActionParam.PrimitiveType<'string'>;

    readonly voteTimestamp: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * A Council member casts a signed vote to approve or reject a proposed prune.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: castVote.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<castVote.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * A Council member casts a signed vote to approve or reject a proposed prune.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} memberId
 * @param {ActionParam.PrimitiveType<"string">} [pruneId]
 * @param {ActionParam.PrimitiveType<"string">} [signatureHash]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} voteChoice
 * @param {ActionParam.PrimitiveType<"string">} voteId
 * @param {ActionParam.PrimitiveType<"timestamp">} voteTimestamp
 */
export interface castVote extends ActionDefinition<castVote.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'castVote';
    description: 'A Council member casts a signed vote to approve or reject a proposed prune.';
    displayName: 'Cast Vote';
    modifiedEntities: {
      CouncilVote: {
        created: true;
        modified: false;
      };
    };
    parameters: castVote.ParamsDefinition;
    rid: 'ri.action.cast-vote';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'cast-vote';

    signatures: castVote.Signatures;
  };
  apiName: 'castVote';
  type: 'action';
  unsanitizedApiName: 'cast-vote';
  osdkMetadata: typeof $osdkMetadata;
}

export const castVote: castVote = {
  apiName: 'castVote',
  type: 'action',
  unsanitizedApiName: 'cast-vote',
  osdkMetadata: $osdkMetadata,
};
