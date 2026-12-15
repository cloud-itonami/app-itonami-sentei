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
  description: "Common governed interface for cloud-itonami/app-itonami-sentei under ADR-2608130100 and ADR-0093.",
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

export const objPruningBranch = defineObject({
  apiName: "PruningBranch",
  displayName: "Pruning Branch",
  pluralDisplayName: "Pruning Branchs",
  description: "A branch manifesting on the append-only Datom log that may be subject to post-hoc pruning by the Council.",
  primaryKeyPropertyApiName: "branchId",
  titlePropertyApiName: "branchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    branchId: str(),
    manifestTimestamp: ts(),
    growthPath: str(),
    charterCompliant: bool(),
    violationScore: dbl(),
    datomId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCouncilVote = defineObject({
  apiName: "CouncilVote",
  displayName: "Council Vote",
  pluralDisplayName: "Council Votes",
  description: "A signed vote by a Council member authorizing or rejecting a pruning action.",
  primaryKeyPropertyApiName: "voteId",
  titlePropertyApiName: "voteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    voteId: str(),
    memberId: str(),
    voteTimestamp: ts(),
    voteChoice: str(),
    signatureHash: str(),
    pruneId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPruneRecord = defineObject({
  apiName: "PruneRecord",
  displayName: "Prune Record",
  pluralDisplayName: "Prune Records",
  description: "An append-only, signed record of a pruning action applied to a branch, preserving full history (非終末論).",
  primaryKeyPropertyApiName: "pruneId",
  titlePropertyApiName: "pruneId",
  implementsInterfaces: interfaceMapping,
  properties: {
    pruneId: str(),
    pruneTimestamp: ts(),
    reversible: bool(),
    signedBy: str(),
    historyPreserved: bool(),
    branchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegraftRecord = defineObject({
  apiName: "RegraftRecord",
  displayName: "Regraft Record",
  pluralDisplayName: "Regraft Records",
  description: "A record of a regraft action that heals a mistaken prune, restoring a previously cut branch.",
  primaryKeyPropertyApiName: "regraftId",
  titlePropertyApiName: "regraftId",
  implementsInterfaces: interfaceMapping,
  properties: {
    regraftId: str(),
    originalPruneId: str(),
    regraftTimestamp: ts(),
    healedBy: str(),
    restored: bool(),
    pruneId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCharterRule = defineObject({
  apiName: "CharterRule",
  displayName: "Charter Rule",
  pluralDisplayName: "Charter Rules",
  description: "A rule in the organism charter that defines what constitutes a charter violation for pruning purposes.",
  primaryKeyPropertyApiName: "ruleId",
  titlePropertyApiName: "ruleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ruleId: str(),
    ruleText: str(),
    severityWeight: dbl(),
    active: bool(),
    lastModified: ts(),
    branchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDatomEntry = defineObject({
  apiName: "DatomEntry",
  displayName: "Datom Entry",
  pluralDisplayName: "Datom Entrys",
  description: "An append-only entry on the Datom log representing a fact about the organism's state.",
  primaryKeyPropertyApiName: "datomId",
  titlePropertyApiName: "datomId",
  implementsInterfaces: interfaceMapping,
  properties: {
    datomId: str(),
    subject: str(),
    predicate: str(),
    value: str(),
    appendedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBranchHasPrune = defineLink({
  apiName: "branchHasPrune",
  one: {
    object: objPruningBranch,
    metadata: {
      apiName: "pruneRecords",
      displayName: "pruneRecords",
      pluralDisplayName: "pruneRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPruneRecord,
    metadata: {
      apiName: "prunedBranch",
      displayName: "prunedBranch",
      pluralDisplayName: "prunedBranch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "branchId",
});

export const linkPruneHasVote = defineLink({
  apiName: "pruneHasVote",
  one: {
    object: objPruneRecord,
    metadata: {
      apiName: "votes",
      displayName: "votes",
      pluralDisplayName: "votes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCouncilVote,
    metadata: {
      apiName: "pruneRecord",
      displayName: "pruneRecord",
      pluralDisplayName: "pruneRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "pruneId",
});

export const linkPruneHealedByRegraft = defineLink({
  apiName: "pruneHealedByRegraft",
  one: {
    object: objPruneRecord,
    metadata: {
      apiName: "regrafts",
      displayName: "regrafts",
      pluralDisplayName: "regrafts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegraftRecord,
    metadata: {
      apiName: "healedPrune",
      displayName: "healedPrune",
      pluralDisplayName: "healedPrune",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "pruneId",
});

export const linkBranchViolatesRule = defineLink({
  apiName: "branchViolatesRule",
  one: {
    object: objPruningBranch,
    metadata: {
      apiName: "violatedRules",
      displayName: "violatedRules",
      pluralDisplayName: "violatedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCharterRule,
    metadata: {
      apiName: "violatingBranches",
      displayName: "violatingBranches",
      pluralDisplayName: "violatingBranches",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "branchId",
});

export const linkDatomManifestsBranch = defineLink({
  apiName: "datomManifestsBranch",
  one: {
    object: objDatomEntry,
    metadata: {
      apiName: "manifestedBranches",
      displayName: "manifestedBranches",
      pluralDisplayName: "manifestedBranches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPruningBranch,
    metadata: {
      apiName: "sourceDatom",
      displayName: "sourceDatom",
      pluralDisplayName: "sourceDatom",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "datomId",
});

export const actionProposePrune = defineCreateObjectAction({
  objectType: objPruneRecord,
  apiName: "propose-prune",
  displayName: "Propose Prune",
  description: "Council members propose a signed, reversible prune against a charter-violating branch after it has manifested.",
  status: "active",
  parameterConfiguration: {
    pruneId: reqStr(),
    pruneTimestamp: reqTs(),
    reversible: reqBool(),
    signedBy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCastVote = defineCreateObjectAction({
  objectType: objCouncilVote,
  apiName: "cast-vote",
  displayName: "Cast Vote",
  description: "A Council member casts a signed vote to approve or reject a proposed prune.",
  status: "active",
  parameterConfiguration: {
    voteId: reqStr(),
    memberId: reqStr(),
    voteTimestamp: reqTs(),
    voteChoice: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteRegraft = defineCreateObjectAction({
  objectType: objRegraftRecord,
  apiName: "execute-regraft",
  displayName: "Execute Regraft",
  description: "Heals a mistaken prune by regrafting the branch back, preserving the full history (非終末論).",
  status: "active",
  parameterConfiguration: {
    regraftId: reqStr(),
    originalPruneId: reqStr(),
    regraftTimestamp: reqTs(),
    healedBy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateCharterRule = defineCreateObjectAction({
  objectType: objCharterRule,
  apiName: "update-charter-rule",
  displayName: "Update Charter Rule",
  description: "Modifies the severity weight or activation status of a charter rule.",
  status: "active",
  parameterConfiguration: {
    ruleId: reqStr(),
    ruleText: reqStr(),
    severityWeight: reqDbl(),
    active: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendDatom = defineCreateObjectAction({
  objectType: objDatomEntry,
  apiName: "append-datom",
  displayName: "Append Datom",
  description: "Appends a new fact to the append-only Datom log, potentially manifesting a new branch.",
  status: "active",
  parameterConfiguration: {
    datomId: reqStr(),
    subject: reqStr(),
    predicate: reqStr(),
    value: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
