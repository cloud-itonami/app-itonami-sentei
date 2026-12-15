import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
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

export namespace RegraftRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'healedBy'
    | 'originalPruneId'
    | 'pruneId'
    | 'regraftId'
    | 'regraftTimestamp'
    | 'restored'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly healedPrune: $SingleLinkAccessor<PruneRecord>;
  }

  export interface Props {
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
     *   display name: 'HealedBy'
     */
    readonly healedBy: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OriginalPruneId'
     */
    readonly originalPruneId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PruneId'
     */
    readonly pruneId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegraftId'
     */
    readonly regraftId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RegraftTimestamp'
     */
    readonly regraftTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Restored'
     */
    readonly restored: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<RegraftRecord, RegraftRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegraftRecord.Props = keyof RegraftRecord.Props,
  > = $Osdk.Instance<RegraftRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegraftRecord.Props = keyof RegraftRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RegraftRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RegraftRecord';
  primaryKeyApiName: 'regraftId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RegraftRecord.ObjectSet;
    props: RegraftRecord.Props;
    linksType: RegraftRecord.Links;
    strictProps: RegraftRecord.StrictProps;
    requiredProps: 'regraftId';
    apiName: 'RegraftRecord';
    description: 'A record of a regraft action that heals a mistaken prune, restoring a previously cut branch.';
    displayName: 'Regraft Record';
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
      healedPrune: $ObjectMetadata.Link<PruneRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'regraftId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'HealedBy'
       */
      healedBy: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OriginalPruneId'
       */
      originalPruneId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PruneId'
       */
      pruneId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegraftId'
       */
      regraftId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegraftTimestamp'
       */
      regraftTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Restored'
       */
      restored: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.RegraftRecord';
    status: 'ACTIVE';
    titleProperty: 'regraftId';
    type: 'object';
    visibility: undefined;
  };
}

export const RegraftRecord = {
  type: 'object',
  apiName: 'RegraftRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'regraftId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RegraftRecord',
  },
} satisfies RegraftRecord & { internalDoNotUseMetadata: { rid: string } } as RegraftRecord;
