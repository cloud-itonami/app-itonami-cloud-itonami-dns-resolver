import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateGatePolicy {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allowedCountries: {
      displayName: 'AllowedCountries';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    blockedTldPatterns: {
      displayName: 'BlockedTldPatterns';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    enforcedSince: {
      displayName: 'EnforcedSince';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    policyId: {
      displayName: 'PolicyId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    policyName: {
      displayName: 'PolicyName';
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
   * Modify the allowed countries, blocked TLD patterns, or active status of a G7 gate policy.
   */
  export interface Params {
    readonly allowedCountries: ActionParam.PrimitiveType<'string'>;

    readonly blockedTldPatterns: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enforcedSince?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly policyId: ActionParam.PrimitiveType<'string'>;

    readonly policyName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Modify the allowed countries, blocked TLD patterns, or active status of a G7 gate policy.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateGatePolicy.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateGatePolicy.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Modify the allowed countries, blocked TLD patterns, or active status of a G7 gate policy.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} allowedCountries
 * @param {ActionParam.PrimitiveType<"string">} blockedTldPatterns
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [enforcedSince]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} policyId
 * @param {ActionParam.PrimitiveType<"string">} policyName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateGatePolicy extends ActionDefinition<updateGatePolicy.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateGatePolicy';
    description: 'Modify the allowed countries, blocked TLD patterns, or active status of a G7 gate policy.';
    displayName: 'Update Gate Policy';
    modifiedEntities: {
      G7GatePolicy: {
        created: true;
        modified: false;
      };
    };
    parameters: updateGatePolicy.ParamsDefinition;
    rid: 'ri.action.update-gate-policy';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-gate-policy';

    signatures: updateGatePolicy.Signatures;
  };
  apiName: 'updateGatePolicy';
  type: 'action';
  unsanitizedApiName: 'update-gate-policy';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateGatePolicy: updateGatePolicy = {
  apiName: 'updateGatePolicy',
  type: 'action',
  unsanitizedApiName: 'update-gate-policy',
  osdkMetadata: $osdkMetadata,
};
