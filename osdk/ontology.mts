import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCharterRule = defineObject({
  apiName: "CharterRule",
  displayName: "Charter Rule",
  pluralDisplayName: "Charter Rules",
  description: "A governance rule in the organism's charter that defines what constitutes a charter violation and triggers pruning eligibility.",
  primaryKeyPropertyApiName: "charterRuleId",
  titlePropertyApiName: "charterRuleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    charterRuleId: str(),
    ruleText: str(),
    severity: str(),
    isActive: bool(),
    lastModifiedAt: ts(),
    pruneRecordId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCouncilVote = defineObject({
  apiName: "CouncilVote",
  displayName: "Council Vote",
  pluralDisplayName: "Council Votes",
  description: "A signed vote by a Council member on a proposed prune or regraft action, recorded on the append-only Datom log.",
  primaryKeyPropertyApiName: "voteId",
  titlePropertyApiName: "voteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    voteId: str(),
    voterId: str(),
    voteChoice: str(),
    signatureDigest: str(),
    castAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDatomEntry = defineObject({
  apiName: "DatomEntry",
  displayName: "Datom Entry",
  pluralDisplayName: "Datom Entrys",
  description: "An immutable entry on the append-only Datom log representing a branch manifestation or governance event.",
  primaryKeyPropertyApiName: "datomId",
  titlePropertyApiName: "datomId",
  implementsInterfaces: interfaceMapping,
  properties: {
    datomId: str(),
    branchRef: str(),
    entryType: str(),
    payloadDigest: str(),
    appendedAt: ts(),
    branchId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPruneRecord = defineObject({
  apiName: "PruneRecord",
  displayName: "Prune Record",
  pluralDisplayName: "Prune Records",
  description: "A signed, reversible record of a pruning action applied to a charter-violating branch.",
  primaryKeyPropertyApiName: "pruneRecordId",
  titlePropertyApiName: "pruneRecordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    pruneRecordId: str(),
    targetBranchId: str(),
    violatedRuleIds: str(),
    prunedAt: ts(),
    voteId: str(),
    branchId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPruningBranch = defineObject({
  apiName: "PruningBranch",
  displayName: "Pruning Branch",
  pluralDisplayName: "Pruning Branchs",
  description: "A branch of the organism's growth tree that may be subject to post-hoc pruning by the Council.",
  primaryKeyPropertyApiName: "branchId",
  titlePropertyApiName: "branchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    branchId: str(),
    rootRef: str(),
    manifestationDigest: str(),
    isPruned: bool(),
    manifestedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegraftRecord = defineObject({
  apiName: "RegraftRecord",
  displayName: "Regraft Record",
  pluralDisplayName: "Regraft Records",
  description: "A record of a regraft action that reverses a mistaken prune, healing the organism without deleting history.",
  primaryKeyPropertyApiName: "regraftRecordId",
  titlePropertyApiName: "regraftRecordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    regraftRecordId: str(),
    originalPruneId: str(),
    healingDigest: str(),
    regraftedAt: ts(),
    pruneRecordId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCharterRuleViolations = defineLink({
  apiName: "charterRuleViolations",
  one: {
    object: objPruneRecord,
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
      apiName: "pruneRecords",
      displayName: "pruneRecords",
      pluralDisplayName: "pruneRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "pruneRecordId",
});

export const linkCouncilVotesOnPrune = defineLink({
  apiName: "councilVotesOnPrune",
  one: {
    object: objCouncilVote,
    metadata: {
      apiName: "pruneRecord",
      displayName: "pruneRecord",
      pluralDisplayName: "pruneRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPruneRecord,
    metadata: {
      apiName: "votes",
      displayName: "votes",
      pluralDisplayName: "votes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "voteId",
});

export const linkBranchDatomEntries = defineLink({
  apiName: "branchDatomEntries",
  one: {
    object: objPruningBranch,
    metadata: {
      apiName: "datomEntries",
      displayName: "datomEntries",
      pluralDisplayName: "datomEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDatomEntry,
    metadata: {
      apiName: "branch",
      displayName: "branch",
      pluralDisplayName: "branch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "branchId",
});

export const linkPruneRegraftHistory = defineLink({
  apiName: "pruneRegraftHistory",
  one: {
    object: objPruneRecord,
    metadata: {
      apiName: "regraftRecords",
      displayName: "regraftRecords",
      pluralDisplayName: "regraftRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegraftRecord,
    metadata: {
      apiName: "pruneRecord",
      displayName: "pruneRecord",
      pluralDisplayName: "pruneRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "pruneRecordId",
});

export const linkBranchPruneTargets = defineLink({
  apiName: "branchPruneTargets",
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
      apiName: "branch",
      displayName: "branch",
      pluralDisplayName: "branch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "branchId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "senteiPruningCouncilToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "senteiPruningCouncilGovernedRecords",
      displayName: "senteiPruningCouncilGovernedRecords",
      pluralDisplayName: "senteiPruningCouncilGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCharterRule,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "senteiPruningCouncilToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "senteiPruningCouncilDomainItems",
      displayName: "senteiPruningCouncilDomainItems",
      pluralDisplayName: "senteiPruningCouncilDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCharterRule,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionProposePrune = defineCreateObjectAction({
  objectType: objPruneRecord,
  apiName: "propose-prune",
  displayName: "Propose Prune",
  description: "Propose a signed prune action against a charter-violating branch, requiring Council member authority.",
  status: "active",
  parameterConfiguration: {
    pruneRecordId: reqStr(),
    targetBranchId: reqStr(),
    violatedRuleIds: reqStr(),
    prunedAt: reqTs(),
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
  description: "Record a Council member's signed vote on a proposed prune or regraft action.",
  status: "active",
  parameterConfiguration: {
    voteId: reqStr(),
    voterId: reqStr(),
    voteChoice: reqStr(),
    signatureDigest: reqStr(),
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
  description: "Reverse a mistaken prune by executing a regraft, healing the organism without deleting history.",
  status: "active",
  parameterConfiguration: {
    regraftRecordId: reqStr(),
    originalPruneId: reqStr(),
    healingDigest: reqStr(),
    regraftedAt: reqTs(),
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
  description: "Modify an existing charter rule's text, severity, or active status.",
  status: "active",
  parameterConfiguration: {
    charterRuleId: reqStr(),
    ruleText: reqStr(),
    severity: reqStr(),
    isActive: reqBool(),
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
  description: "Append a new immutable entry to the append-only Datom log for a branch manifestation or governance event.",
  status: "active",
  parameterConfiguration: {
    datomId: reqStr(),
    branchRef: reqStr(),
    entryType: reqStr(),
    payloadDigest: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
