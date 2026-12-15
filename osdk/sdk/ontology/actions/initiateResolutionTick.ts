import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateResolutionTick {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    domainsFailed: {
      displayName: 'DomainsFailed';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    domainsProcessed: {
      displayName: 'DomainsProcessed';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    domainsResolved: {
      displayName: 'DomainsResolved';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    policyId: {
      displayName: 'PolicyId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceId: {
      displayName: 'SourceId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    tickId: {
      displayName: 'TickId';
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
  };

  /**
   * Start a new DNS resolution tick against the configured domain list source, applying G7 gate policy checks before processing.
   */
  export interface Params {
    readonly completedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly domainsFailed?: ActionParam.PrimitiveType<'integer'> | null;

    readonly domainsProcessed: ActionParam.PrimitiveType<'integer'>;

    readonly domainsResolved?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly policyId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceId?: ActionParam.PrimitiveType<'string'> | null;

    readonly startedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly tickId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Start a new DNS resolution tick against the configured domain list source, applying G7 gate policy checks before processing.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateResolutionTick.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateResolutionTick.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Start a new DNS resolution tick against the configured domain list source, applying G7 gate policy checks before processing.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} completedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [domainsFailed]
 * @param {ActionParam.PrimitiveType<"integer">} domainsProcessed
 * @param {ActionParam.PrimitiveType<"integer">} [domainsResolved]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [policyId]
 * @param {ActionParam.PrimitiveType<"string">} [sourceId]
 * @param {ActionParam.PrimitiveType<"timestamp">} startedAt
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"string">} tickId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateResolutionTick extends ActionDefinition<initiateResolutionTick.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateResolutionTick';
    description: 'Start a new DNS resolution tick against the configured domain list source, applying G7 gate policy checks before processing.';
    displayName: 'Initiate Resolution Tick';
    modifiedEntities: {
      ResolutionTick: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateResolutionTick.ParamsDefinition;
    rid: 'ri.action.initiate-resolution-tick';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-resolution-tick';

    signatures: initiateResolutionTick.Signatures;
  };
  apiName: 'initiateResolutionTick';
  type: 'action';
  unsanitizedApiName: 'initiate-resolution-tick';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateResolutionTick: initiateResolutionTick = {
  apiName: 'initiateResolutionTick',
  type: 'action',
  unsanitizedApiName: 'initiate-resolution-tick',
  osdkMetadata: $osdkMetadata,
};
