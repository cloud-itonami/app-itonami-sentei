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
    predicate: {
      displayName: 'Predicate';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    subject: {
      displayName: 'Subject';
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
    value: {
      displayName: 'Value';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Appends a new fact to the append-only Datom log, potentially manifesting a new branch.
   */
  export interface Params {
    readonly appendedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly datomId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly predicate: ActionParam.PrimitiveType<'string'>;

    readonly subject: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly value: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Appends a new fact to the append-only Datom log, potentially manifesting a new branch.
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
 * Appends a new fact to the append-only Datom log, potentially manifesting a new branch.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [appendedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} datomId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} predicate
 * @param {ActionParam.PrimitiveType<"string">} subject
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} value
 */
export interface appendDatom extends ActionDefinition<appendDatom.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'appendDatom';
    description: 'Appends a new fact to the append-only Datom log, potentially manifesting a new branch.';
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
