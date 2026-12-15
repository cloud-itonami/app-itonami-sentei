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

export namespace CouncilVote {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'memberId'
    | 'pruneId'
    | 'signatureHash'
    | 'updatedAt'
    | 'validationDigest'
    | 'voteChoice'
    | 'voteId'
    | 'voteTimestamp';

  export interface Links {
    readonly pruneRecord: $SingleLinkAccessor<PruneRecord>;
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
     *   display name: 'MemberId'
     */
    readonly memberId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PruneId'
     */
    readonly pruneId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SignatureHash'
     */
    readonly signatureHash: $PropType['string'] | undefined;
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
     *   display name: 'VoteChoice'
     */
    readonly voteChoice: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VoteId'
     */
    readonly voteId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'VoteTimestamp'
     */
    readonly voteTimestamp: $PropType['timestamp'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CouncilVote, CouncilVote.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CouncilVote.Props = keyof CouncilVote.Props,
  > = $Osdk.Instance<CouncilVote, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CouncilVote.Props = keyof CouncilVote.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CouncilVote extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CouncilVote';
  primaryKeyApiName: 'voteId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CouncilVote.ObjectSet;
    props: CouncilVote.Props;
    linksType: CouncilVote.Links;
    strictProps: CouncilVote.StrictProps;
    requiredProps: 'voteId';
    apiName: 'CouncilVote';
    description: 'A signed vote by a Council member authorizing or rejecting a pruning action.';
    displayName: 'Council Vote';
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
      pruneRecord: $ObjectMetadata.Link<PruneRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'voteId';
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
       *   display name: 'MemberId'
       */
      memberId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PruneId'
       */
      pruneId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SignatureHash'
       */
      signatureHash: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'VoteChoice'
       */
      voteChoice: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VoteId'
       */
      voteId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VoteTimestamp'
       */
      voteTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
    };
    rid: 'ri.CouncilVote';
    status: 'ACTIVE';
    titleProperty: 'voteId';
    type: 'object';
    visibility: undefined;
  };
}

export const CouncilVote = {
  type: 'object',
  apiName: 'CouncilVote',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'voteId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CouncilVote',
  },
} satisfies CouncilVote & { internalDoNotUseMetadata: { rid: string } } as CouncilVote;
