<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-sentei — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-sentei-v1`
- **Display Name**: Sentei Pruning Council Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `senteiPruningCouncilToRepositoryAnchor` -> `gov.RepositoryAnchor`, `senteiPruningCouncilToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CharterRule` (PK: `charterRuleId`) — A governance rule in the organism's charter that defines what constitutes a charter violation and triggers pruning eligibility.
- `CouncilVote` (PK: `voteId`) — A signed vote by a Council member on a proposed prune or regraft action, recorded on the append-only Datom log.
- `DatomEntry` (PK: `datomId`) — An immutable entry on the append-only Datom log representing a branch manifestation or governance event.
- `PruneRecord` (PK: `pruneRecordId`) — A signed, reversible record of a pruning action applied to a charter-violating branch.
- `PruningBranch` (PK: `branchId`) — A branch of the organism's growth tree that may be subject to post-hoc pruning by the Council.
- `RegraftRecord` (PK: `regraftRecordId`) — A record of a regraft action that reverses a mistaken prune, healing the organism without deleting history.
