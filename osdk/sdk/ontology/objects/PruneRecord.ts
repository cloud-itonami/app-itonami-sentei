import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PruningBranch } from './PruningBranch.js';
import type { CouncilVote } from './CouncilVote.js';
import type { RegraftRecord } from './RegraftRecord.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace PruneRecord {
  export type PropertyKeys =
    | 'branchId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'historyPreserved'
    | 'pruneId'
    | 'pruneTimestamp'
    | 'reversible'
    | 'signedBy'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly prunedBranch: $SingleLinkAccessor<PruningBranch>;
    readonly regrafts: RegraftRecord.ObjectSet;
    readonly votes: CouncilVote.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BranchId'
     */
    readonly branchId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HistoryPreserved'
     */
    readonly historyPreserved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PruneId'
     */
    readonly pruneId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PruneTimestamp'
     */
    readonly pruneTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Reversible'
     */
    readonly reversible: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SignedBy'
     */
    readonly signedBy: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<PruneRecord, PruneRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PruneRecord.Props = keyof PruneRecord.Props,
  > = $Osdk.Instance<PruneRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PruneRecord.Props = keyof PruneRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PruneRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PruneRecord';
  primaryKeyApiName: 'pruneId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PruneRecord.ObjectSet;
    props: PruneRecord.Props;
    linksType: PruneRecord.Links;
    strictProps: PruneRecord.StrictProps;
    requiredProps: 'pruneId';
    apiName: 'PruneRecord';
    description: 'An append-only, signed record of a pruning action applied to a branch, preserving full history (非終末論).';
    displayName: 'Prune Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      prunedBranch: $ObjectMetadata.Link<PruningBranch, false>;
      regrafts: $ObjectMetadata.Link<RegraftRecord, true>;
      votes: $ObjectMetadata.Link<CouncilVote, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'pruneId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BranchId'
       */
      branchId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HistoryPreserved'
       */
      historyPreserved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PruneId'
       */
      pruneId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PruneTimestamp'
       */
      pruneTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Reversible'
       */
      reversible: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SignedBy'
       */
      signedBy: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.PruneRecord';
    status: 'ACTIVE';
    titleProperty: 'pruneId';
    type: 'object';
    visibility: undefined;
  };
}

export const PruneRecord = {
  type: 'object',
  apiName: 'PruneRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'pruneId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PruneRecord',
  },
} satisfies PruneRecord & { internalDoNotUseMetadata: { rid: string } } as PruneRecord;
