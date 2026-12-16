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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    castAt: {
      displayName: 'CastAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    signatureDigest: {
      displayName: 'SignatureDigest';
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
    voterId: {
      displayName: 'VoterId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Record a Council member's signed vote on a proposed prune or regraft action.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly castAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly signatureDigest: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly voteChoice: ActionParam.PrimitiveType<'string'>;

    readonly voteId: ActionParam.PrimitiveType<'string'>;

    readonly voterId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a Council member's signed vote on a proposed prune or regraft action.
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
 * Record a Council member's signed vote on a proposed prune or regraft action.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [castAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} signatureDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} voteChoice
 * @param {ActionParam.PrimitiveType<"string">} voteId
 * @param {ActionParam.PrimitiveType<"string">} voterId
 */
export interface castVote extends ActionDefinition<castVote.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'castVote';
    description: "Record a Council member's signed vote on a proposed prune or regraft action.";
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
