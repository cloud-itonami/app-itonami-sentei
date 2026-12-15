import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PruneRecord } from './PruneRecord.js';
import type { CharterRule } from './CharterRule.js';
import type { DatomEntry } from './DatomEntry.js';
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
    | 'charterCompliant'
    | 'createdAt'
    | 'datomId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'growthPath'
    | 'manifestTimestamp'
    | 'updatedAt'
    | 'validationDigest'
    | 'violationScore';

  export interface Links {
    readonly pruneRecords: PruneRecord.ObjectSet;
    readonly sourceDatom: $SingleLinkAccessor<DatomEntry>;
    readonly violatedRules: CharterRule.ObjectSet;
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
     *   display name: 'CharterCompliant'
     */
    readonly charterCompliant: $PropType['boolean'] | undefined;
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
    readonly datomId: $PropType['string'] | undefined;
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
     *   display name: 'GrowthPath'
     */
    readonly growthPath: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ManifestTimestamp'
     */
    readonly manifestTimestamp: $PropType['timestamp'] | undefined;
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
     *   display name: 'ViolationScore'
     */
    readonly violationScore: $PropType['double'] | undefined;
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
    description: 'A branch manifesting on the append-only Datom log that may be subject to post-hoc pruning by the Council.';
    displayName: 'Pruning Branch';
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
      pruneRecords: $ObjectMetadata.Link<PruneRecord, true>;
      sourceDatom: $ObjectMetadata.Link<DatomEntry, false>;
      violatedRules: $ObjectMetadata.Link<CharterRule, true>;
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
       *   display name: 'CharterCompliant'
       */
      charterCompliant: $PropertyDef<'boolean', 'nullable', 'single'>;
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
      datomId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GrowthPath'
       */
      growthPath: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ManifestTimestamp'
       */
      manifestTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'ViolationScore'
       */
      violationScore: $PropertyDef<'double', 'nullable', 'single'>;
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
