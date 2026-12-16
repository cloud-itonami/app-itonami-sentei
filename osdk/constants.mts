export const REPO_FULL_NAME = "cloud-itonami/app-itonami-sentei" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-sentei-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.senteipruningcouncil" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSentei" as const;
export const ONTOLOGY_DISPLAY_NAME = "Sentei Pruning Council Ontology" as const;
export const ONTOLOGY_SUMMARY = "Post-hoc governance pruning organ for the Tamaki artificial organism, where the Council proposes, votes, and reversibly prunes charter-violating branches from an append-only Datom log." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "senteiPruningCouncilToRepositoryAnchor",
    "fromObject": "CharterRule",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "senteiPruningCouncilToCanonicalParent",
    "fromObject": "CharterRule",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/sentei-pruning-council-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CharterRule": "charterRuleId",
  "CouncilVote": "voteId",
  "DatomEntry": "datomId",
  "PruneRecord": "pruneRecordId",
  "PruningBranch": "branchId",
  "RegraftRecord": "regraftRecordId"
} as const;
export const ACTION_BINDINGS = {
  "propose-prune": {
    "objectType": "PruneRecord",
    "primaryKey": "pruneRecordId"
  },
  "cast-vote": {
    "objectType": "CouncilVote",
    "primaryKey": "voteId"
  },
  "execute-regraft": {
    "objectType": "RegraftRecord",
    "primaryKey": "regraftRecordId"
  },
  "update-charter-rule": {
    "objectType": "CharterRule",
    "primaryKey": "charterRuleId"
  },
  "append-datom": {
    "objectType": "DatomEntry",
    "primaryKey": "datomId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
