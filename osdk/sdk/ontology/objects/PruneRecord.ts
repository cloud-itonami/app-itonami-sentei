import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CharterRule } from './CharterRule.js';
import type { CouncilVote } from './CouncilVote.js';
import type { RegraftRecord } from './RegraftRecord.js';
import type { PruningBranch } from './PruningBranch.js';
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
    | 'canonicalTargetId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'ontologyVerificationState'
    | 'prunedAt'
    | 'pruneRecordId'
    | 'repositoryAnchorId'
    | 'targetBranchId'
    | 'updatedAt'
    | 'validationDigest'
    | 'violatedRuleIds'
    | 'voteId';

  export interface Links {
    readonly branch: $SingleLinkAccessor<PruningBranch>;
    readonly regraftRecords: RegraftRecord.ObjectSet;
    readonly violatedRules: CharterRule.ObjectSet;
    readonly votes: $SingleLinkAccessor<CouncilVote>;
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
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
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
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PrunedAt'
     */
    readonly prunedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PruneRecordId'
     */
    readonly pruneRecordId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetBranchId'
     */
    readonly targetBranchId: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'ViolatedRuleIds'
     */
    readonly violatedRuleIds: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VoteId'
     */
    readonly voteId: $PropType['string'] | undefined;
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
  primaryKeyApiName: 'pruneRecordId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PruneRecord.ObjectSet;
    props: PruneRecord.Props;
    linksType: PruneRecord.Links;
    strictProps: PruneRecord.StrictProps;
    requiredProps: 'pruneRecordId';
    apiName: 'PruneRecord';
    description: 'A signed, reversible record of a pruning action applied to a charter-violating branch.';
    displayName: 'Prune Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      branch: $ObjectMetadata.Link<PruningBranch, false>;
      regraftRecords: $ObjectMetadata.Link<RegraftRecord, true>;
      violatedRules: $ObjectMetadata.Link<CharterRule, true>;
      votes: $ObjectMetadata.Link<CouncilVote, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'pruneRecordId';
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
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PrunedAt'
       */
      prunedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PruneRecordId'
       */
      pruneRecordId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetBranchId'
       */
      targetBranchId: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'ViolatedRuleIds'
       */
      violatedRuleIds: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VoteId'
       */
      voteId: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.PruneRecord';
    status: 'ACTIVE';
    titleProperty: 'pruneRecordId';
    type: 'object';
    visibility: undefined;
  };
}

export const PruneRecord = {
  type: 'object',
  apiName: 'PruneRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'pruneRecordId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PruneRecord',
  },
} satisfies PruneRecord & { internalDoNotUseMetadata: { rid: string } } as PruneRecord;
