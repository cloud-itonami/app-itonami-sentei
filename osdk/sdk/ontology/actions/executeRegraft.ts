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
    healedBy: {
      displayName: 'HealedBy';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    originalPruneId: {
      displayName: 'OriginalPruneId';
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
    regraftId: {
      displayName: 'RegraftId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    regraftTimestamp: {
      displayName: 'RegraftTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    restored: {
      displayName: 'Restored';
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
   * Heals a mistaken prune by regrafting the branch back, preserving the full history (非終末論).
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly healedBy: ActionParam.PrimitiveType<'string'>;

    readonly originalPruneId: ActionParam.PrimitiveType<'string'>;

    readonly pruneId?: ActionParam.PrimitiveType<'string'> | null;

    readonly regraftId: ActionParam.PrimitiveType<'string'>;

    readonly regraftTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly restored?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Heals a mistaken prune by regrafting the branch back, preserving the full history (非終末論).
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
 * Heals a mistaken prune by regrafting the branch back, preserving the full history (非終末論).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} healedBy
 * @param {ActionParam.PrimitiveType<"string">} originalPruneId
 * @param {ActionParam.PrimitiveType<"string">} [pruneId]
 * @param {ActionParam.PrimitiveType<"string">} regraftId
 * @param {ActionParam.PrimitiveType<"timestamp">} regraftTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} [restored]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeRegraft extends ActionDefinition<executeRegraft.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeRegraft';
    description: 'Heals a mistaken prune by regrafting the branch back, preserving the full history (非終末論).';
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
