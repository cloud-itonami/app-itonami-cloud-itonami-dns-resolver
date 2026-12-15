export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-dns-resolver" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-dns-reso-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.clouditonamidnsresolver" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiDnsResolver" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami DNS Resolution Ontology" as const;
export const ONTOLOGY_SUMMARY = "Bounded, G7-gated active DNS resolution against public domain lists (Tranco top-1M or Common Crawl web-graph) landing in Cloudflare R2 Data Catalog as Apache Iceberg tables." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/cloud-itonami-dns-resolver-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DomainListSource": "sourceId",
  "ResolutionTick": "tickId",
  "LedgerEntry": "entryId",
  "IcebergTable": "tableId",
  "G7GatePolicy": "policyId",
  "SyncOperation": "syncId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-resolution-tick": {
    "objectType": "ResolutionTick",
    "primaryKey": "tickId"
  },
  "complete-resolution-tick": {
    "objectType": "ResolutionTick",
    "primaryKey": "tickId"
  },
  "refresh-domain-list-source": {
    "objectType": "DomainListSource",
    "primaryKey": "sourceId"
  },
  "execute-sync-operation": {
    "objectType": "SyncOperation",
    "primaryKey": "syncId"
  },
  "update-gate-policy": {
    "objectType": "G7GatePolicy",
    "primaryKey": "policyId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
