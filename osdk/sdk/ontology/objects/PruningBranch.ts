import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DatomEntry } from './DatomEntry.js';
import type { PruneRecord } from './PruneRecord.js';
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

export namespace PruningBranch {
  export type PropertyKeys =
    | 'branchId'
    | 'canonicalTargetId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isPruned'
    | 'manifestationDigest'
    | 'manifestedAt'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'rootRef'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly datomEntries: DatomEntry.ObjectSet;
    readonly pruneRecords: PruneRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BranchId'
     */
    readonly branchId: $PropType['string'];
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
     *   display name: 'IsPruned'
     */
    readonly isPruned: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ManifestationDigest'
     */
    readonly manifestationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ManifestedAt'
     */
    readonly manifestedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RootRef'
     */
    readonly rootRef: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<PruningBranch, PruningBranch.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PruningBranch.Props = keyof PruningBranch.Props,
  > = $Osdk.Instance<PruningBranch, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PruningBranch.Props = keyof PruningBranch.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PruningBranch extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PruningBranch';
  primaryKeyApiName: 'branchId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PruningBranch.ObjectSet;
    props: PruningBranch.Props;
    linksType: PruningBranch.Links;
    strictProps: PruningBranch.StrictProps;
    requiredProps: 'branchId';
    apiName: 'PruningBranch';
    description: "A branch of the organism's growth tree that may be subject to post-hoc pruning by the Council.";
    displayName: 'Pruning Branch';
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
      datomEntries: $ObjectMetadata.Link<DatomEntry, true>;
      pruneRecords: $ObjectMetadata.Link<PruneRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'branchId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BranchId'
       */
      branchId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'IsPruned'
       */
      isPruned: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ManifestationDigest'
       */
      manifestationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ManifestedAt'
       */
      manifestedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RootRef'
       */
      rootRef: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.PruningBranch';
    status: 'ACTIVE';
    titleProperty: 'branchId';
    type: 'object';
    visibility: undefined;
  };
}

export const PruningBranch = {
  type: 'object',
  apiName: 'PruningBranch',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'branchId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PruningBranch',
  },
} satisfies PruningBranch & { internalDoNotUseMetadata: { rid: string } } as PruningBranch;
