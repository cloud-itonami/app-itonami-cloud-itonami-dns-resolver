import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DomainListSource } from './DomainListSource.js';
import type { LedgerEntry } from './LedgerEntry.js';
import type { G7GatePolicy } from './G7GatePolicy.js';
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

export namespace ResolutionTick {
  export type PropertyKeys =
    | 'completedAt'
    | 'createdAt'
    | 'domainsFailed'
    | 'domainsProcessed'
    | 'domainsResolved'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'policyId'
    | 'sourceId'
    | 'startedAt'
    | 'status'
    | 'tickId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly gatedTicks: $SingleLinkAccessor<G7GatePolicy>;
    readonly tick: LedgerEntry.ObjectSet;
    readonly ticks: $SingleLinkAccessor<DomainListSource>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CompletedAt'
     */
    readonly completedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DomainsFailed'
     */
    readonly domainsFailed: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DomainsProcessed'
     */
    readonly domainsProcessed: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DomainsResolved'
     */
    readonly domainsResolved: $PropType['integer'] | undefined;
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
     *   display name: 'PolicyId'
     */
    readonly policyId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceId'
     */
    readonly sourceId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StartedAt'
     */
    readonly startedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TickId'
     */
    readonly tickId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<ResolutionTick, ResolutionTick.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ResolutionTick.Props = keyof ResolutionTick.Props,
  > = $Osdk.Instance<ResolutionTick, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ResolutionTick.Props = keyof ResolutionTick.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ResolutionTick extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ResolutionTick';
  primaryKeyApiName: 'tickId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ResolutionTick.ObjectSet;
    props: ResolutionTick.Props;
    linksType: ResolutionTick.Links;
    strictProps: ResolutionTick.StrictProps;
    requiredProps: 'tickId';
    apiName: 'ResolutionTick';
    description: 'A single execution of the DNS resolution pipeline against a domain list source, producing ledger entries and Iceberg table updates.';
    displayName: 'Resolution Tick';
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
      gatedTicks: $ObjectMetadata.Link<G7GatePolicy, false>;
      tick: $ObjectMetadata.Link<LedgerEntry, true>;
      ticks: $ObjectMetadata.Link<DomainListSource, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'tickId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CompletedAt'
       */
      completedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DomainsFailed'
       */
      domainsFailed: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DomainsProcessed'
       */
      domainsProcessed: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DomainsResolved'
       */
      domainsResolved: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'PolicyId'
       */
      policyId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceId'
       */
      sourceId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StartedAt'
       */
      startedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TickId'
       */
      tickId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.ResolutionTick';
    status: 'ACTIVE';
    titleProperty: 'tickId';
    type: 'object';
    visibility: undefined;
  };
}

export const ResolutionTick = {
  type: 'object',
  apiName: 'ResolutionTick',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'tickId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ResolutionTick',
  },
} satisfies ResolutionTick & { internalDoNotUseMetadata: { rid: string } } as ResolutionTick;
