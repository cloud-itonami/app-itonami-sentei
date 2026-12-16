import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeRegraft {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    healingDigest: {
      displayName: 'HealingDigest';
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
    originalPruneId: {
      displayName: 'OriginalPruneId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    pruneRecordId: {
      displayName: 'PruneRecordId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    regraftedAt: {
      displayName: 'RegraftedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    regraftRecordId: {
      displayName: 'RegraftRecordId';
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
   * Reverse a mistaken prune by executing a regraft, healing the organism without deleting history.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly healingDigest: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly originalPruneId: ActionParam.PrimitiveType<'string'>;

    readonly pruneRecordId?: ActionParam.PrimitiveType<'string'> | null;

    readonly regraftedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly regraftRecordId: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Reverse a mistaken prune by executing a regraft, healing the organism without deleting history.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeRegraft.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeRegraft.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Reverse a mistaken prune by executing a regraft, healing the organism without deleting history.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} healingDigest
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} originalPruneId
 * @param {ActionParam.PrimitiveType<"string">} [pruneRecordId]
 * @param {ActionParam.PrimitiveType<"timestamp">} regraftedAt
 * @param {ActionParam.PrimitiveType<"string">} regraftRecordId
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeRegraft extends ActionDefinition<executeRegraft.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeRegraft';
    description: 'Reverse a mistaken prune by executing a regraft, healing the organism without deleting history.';
    displayName: 'Execute Regraft';
    modifiedEntities: {
      RegraftRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: executeRegraft.ParamsDefinition;
    rid: 'ri.action.execute-regraft';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-regraft';

    signatures: executeRegraft.Signatures;
  };
  apiName: 'executeRegraft';
  type: 'action';
  unsanitizedApiName: 'execute-regraft';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeRegraft: executeRegraft = {
  apiName: 'executeRegraft',
  type: 'action',
  unsanitizedApiName: 'execute-regraft',
  osdkMetadata: $osdkMetadata,
};
