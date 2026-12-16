import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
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

export namespace DatomEntry {
  export type PropertyKeys =
    | 'appendedAt'
    | 'branchId'
    | 'branchRef'
    | 'canonicalTargetId'
    | 'createdAt'
    | 'datomId'
    | 'egressPermitted'
    | 'entryType'
    | 'executionMode'
    | 'governanceStatus'
    | 'ontologyVerificationState'
    | 'payloadDigest'
    | 'repositoryAnchorId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly branch: $SingleLinkAccessor<PruningBranch>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AppendedAt'
     */
    readonly appendedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BranchId'
     */
    readonly branchId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BranchRef'
     */
    readonly branchRef: $PropType['string'] | undefined;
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
     *   display name: 'DatomId'
     */
    readonly datomId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntryType'
     */
    readonly entryType: $PropType['string'] | undefined;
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
     *   display name: 'PayloadDigest'
     */
    readonly payloadDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<DatomEntry, DatomEntry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DatomEntry.Props = keyof DatomEntry.Props,
  > = $Osdk.Instance<DatomEntry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DatomEntry.Props = keyof DatomEntry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DatomEntry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DatomEntry';
  primaryKeyApiName: 'datomId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DatomEntry.ObjectSet;
    props: DatomEntry.Props;
    linksType: DatomEntry.Links;
    strictProps: DatomEntry.StrictProps;
    requiredProps: 'datomId';
    apiName: 'DatomEntry';
    description: 'An immutable entry on the append-only Datom log representing a branch manifestation or governance event.';
    displayName: 'Datom Entry';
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
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'datomId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AppendedAt'
       */
      appendedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BranchId'
       */
      branchId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BranchRef'
       */
      branchRef: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'DatomId'
       */
      datomId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntryType'
       */
      entryType: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'PayloadDigest'
       */
      payloadDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.DatomEntry';
    status: 'ACTIVE';
    titleProperty: 'datomId';
    type: 'object';
    visibility: undefined;
  };
}

export const DatomEntry = {
  type: 'object',
  apiName: 'DatomEntry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'datomId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DatomEntry',
  },
} satisfies DatomEntry & { internalDoNotUseMetadata: { rid: string } } as DatomEntry;
