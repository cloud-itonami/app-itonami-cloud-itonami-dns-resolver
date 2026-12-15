import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-dns-resolver under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objDomainListSource = defineObject({
  apiName: "DomainListSource",
  displayName: "Domain List Source",
  pluralDisplayName: "Domain List Sources",
  description: "A public domain list used as input for DNS resolution, such as Tranco's daily top-1M or Common Crawl's hyperlink web-graph domain list.",
  primaryKeyPropertyApiName: "sourceId",
  titlePropertyApiName: "sourceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sourceId: str(),
    sourceName: str(),
    sourceUrl: str(),
    domainCount: int(),
    retrievedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objResolutionTick = defineObject({
  apiName: "ResolutionTick",
  displayName: "Resolution Tick",
  pluralDisplayName: "Resolution Ticks",
  description: "A single execution of the DNS resolution pipeline against a domain list source, producing ledger entries and Iceberg table updates.",
  primaryKeyPropertyApiName: "tickId",
  titlePropertyApiName: "tickId",
  implementsInterfaces: interfaceMapping,
  properties: {
    tickId: str(),
    startedAt: ts(),
    completedAt: ts(),
    domainsProcessed: int(),
    domainsResolved: int(),
    domainsFailed: int(),
    status: str(),
    sourceId: str(),
    policyId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLedgerEntry = defineObject({
  apiName: "LedgerEntry",
  displayName: "Ledger Entry",
  pluralDisplayName: "Ledger Entrys",
  description: "An immutable EDN ledger record capturing the outcome of resolving a single domain during a resolution tick.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    domainName: str(),
    resolvedAt: ts(),
    resolutionResult: str(),
    responseCode: str(),
    ledgerFilePath: str(),
    isGitAnnexPointer: bool(),
    tickId: str(),
    syncId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIcebergTable = defineObject({
  apiName: "IcebergTable",
  displayName: "Iceberg Table",
  pluralDisplayName: "Iceberg Tables",
  description: "An Apache Iceberg table in Cloudflare R2 Data Catalog where resolved DNS data is landed.",
  primaryKeyPropertyApiName: "tableId",
  titlePropertyApiName: "tableId",
  implementsInterfaces: interfaceMapping,
  properties: {
    tableId: str(),
    tableName: str(),
    catalogLocation: str(),
    recordCount: int(),
    lastUpdated: ts(),
    schemaVersion: int(),
    entryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objG7GatePolicy = defineObject({
  apiName: "G7GatePolicy",
  displayName: "G7 Gate Policy",
  pluralDisplayName: "G7 Gate Policys",
  description: "A policy definition governing which domains are eligible for resolution based on G7 country alignment and legal constraints.",
  primaryKeyPropertyApiName: "policyId",
  titlePropertyApiName: "policyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    policyId: str(),
    policyName: str(),
    allowedCountries: str(),
    blockedTldPatterns: str(),
    enforcedSince: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSyncOperation = defineObject({
  apiName: "SyncOperation",
  displayName: "Sync Operation",
  pluralDisplayName: "Sync Operations",
  description: "An export-and-sync operation that transfers resolved DNS data from local ledger files to the Cloudflare R2 Iceberg table.",
  primaryKeyPropertyApiName: "syncId",
  titlePropertyApiName: "syncId",
  implementsInterfaces: interfaceMapping,
  properties: {
    syncId: str(),
    startedAt: ts(),
    completedAt: ts(),
    filesExported: int(),
    recordsSynced: int(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSourceFeedsTick = defineLink({
  apiName: "sourceFeedsTick",
  one: {
    object: objDomainListSource,
    metadata: {
      apiName: "source",
      displayName: "source",
      pluralDisplayName: "source",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResolutionTick,
    metadata: {
      apiName: "ticks",
      displayName: "ticks",
      pluralDisplayName: "ticks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sourceId",
});

export const linkTickProducesEntry = defineLink({
  apiName: "tickProducesEntry",
  one: {
    object: objResolutionTick,
    metadata: {
      apiName: "tick",
      displayName: "tick",
      pluralDisplayName: "tick",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLedgerEntry,
    metadata: {
      apiName: "entries",
      displayName: "entries",
      pluralDisplayName: "entries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "tickId",
});

export const linkEntryLandsInTable = defineLink({
  apiName: "entryLandsInTable",
  one: {
    object: objLedgerEntry,
    metadata: {
      apiName: "table",
      displayName: "table",
      pluralDisplayName: "table",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIcebergTable,
    metadata: {
      apiName: "entries",
      displayName: "entries",
      pluralDisplayName: "entries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const linkPolicyGatesTick = defineLink({
  apiName: "policyGatesTick",
  one: {
    object: objG7GatePolicy,
    metadata: {
      apiName: "policy",
      displayName: "policy",
      pluralDisplayName: "policy",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResolutionTick,
    metadata: {
      apiName: "gatedTicks",
      displayName: "gatedTicks",
      pluralDisplayName: "gatedTicks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "policyId",
});

export const linkSyncExportsEntries = defineLink({
  apiName: "syncExportsEntries",
  one: {
    object: objSyncOperation,
    metadata: {
      apiName: "sync",
      displayName: "sync",
      pluralDisplayName: "sync",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLedgerEntry,
    metadata: {
      apiName: "exportedEntries",
      displayName: "exportedEntries",
      pluralDisplayName: "exportedEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "syncId",
});

export const actionInitiateResolutionTick = defineCreateObjectAction({
  objectType: objResolutionTick,
  apiName: "initiate-resolution-tick",
  displayName: "Initiate Resolution Tick",
  description: "Start a new DNS resolution tick against the configured domain list source, applying G7 gate policy checks before processing.",
  status: "active",
  parameterConfiguration: {
    tickId: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    domainsProcessed: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteResolutionTick = defineCreateObjectAction({
  objectType: objResolutionTick,
  apiName: "complete-resolution-tick",
  displayName: "Complete Resolution Tick",
  description: "Mark a resolution tick as completed, recording final counts of processed, resolved, and failed domains.",
  status: "active",
  parameterConfiguration: {
    tickId: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    domainsProcessed: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRefreshDomainListSource = defineCreateObjectAction({
  objectType: objDomainListSource,
  apiName: "refresh-domain-list-source",
  displayName: "Refresh Domain List Source",
  description: "Re-fetch the domain list from its canonical source URL and update the domain count and retrieval timestamp.",
  status: "active",
  parameterConfiguration: {
    sourceId: reqStr(),
    sourceName: reqStr(),
    sourceUrl: reqStr(),
    domainCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteSyncOperation = defineCreateObjectAction({
  objectType: objSyncOperation,
  apiName: "execute-sync-operation",
  displayName: "Execute Sync Operation",
  description: "Run the export-and-sync pipeline to transfer ledger entries to the Cloudflare R2 Iceberg table.",
  status: "active",
  parameterConfiguration: {
    syncId: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    filesExported: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateGatePolicy = defineCreateObjectAction({
  objectType: objG7GatePolicy,
  apiName: "update-gate-policy",
  displayName: "Update Gate Policy",
  description: "Modify the allowed countries, blocked TLD patterns, or active status of a G7 gate policy.",
  status: "active",
  parameterConfiguration: {
    policyId: reqStr(),
    policyName: reqStr(),
    allowedCountries: reqStr(),
    blockedTldPatterns: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
