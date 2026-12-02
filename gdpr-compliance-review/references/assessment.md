# Assessment execution and report

## Evidence request

Start with available repository and connected documents. Request only missing material, never secret values. If a necessary factual question is asked, wait for the answer rather than treating elapsed time as confirmation.

Collect:

- Product purposes, entity/role map, countries, user groups/children, environments and release/version.
- Processing inventory/ROPA; data-flow diagrams; schemas; APIs/events; SDKs/cookies; telemetry, support and analytics configuration; data stores, replicas, backups, search/vector indexes, exports and caches.
- Lawful-ground records, legitimate-interest assessments, consent notices/versions/records, child/parental arrangements and special-category/criminal-data authority.
- Current privacy notices and their actual presentation paths, rights-request records/procedures, retention schedule and deletion/restore procedures.
- Signed processor/joint-controller terms, subprocessor list, supplier assessment, transfer instruments and actual processing/access locations.
- Security risk assessment, access reviews, incident register/exercises, restore/testing evidence, DPIA screening/assessments, DPO/representative decisions and relevant authority decisions.

Record missing documents as `Not evidenced`, not as proof they do not exist. Do not equate an unsigned template with an executed agreement or a proposed control with an operating one.

## Processing inventory

For each activity capture: ID; accountable entity and role; purposes; people/categories; data/derived data; source; Article 6 ground; Article 9/10 condition if relevant; systems; recipients/processors; locations/remote access; transfer route; retention trigger/duration/rationale; deletion/backup treatment; access; notices/rights; risk; DPIA decision; evidence owner. Map AI training, retrieval, inference, monitoring and product improvement as distinct purposes when they actually differ.

## Practical verification

Choose checks based on actual applicability. These are engineering methods to substantiate duties, not additional statutory wording. Use an authorised test environment and synthetic data; record if live configuration cannot be verified.

| Area | Useful checks and evidence |
|---|---|
| Collection/minimisation | Trace UI → API → storage → processors, including optional fields and hidden SDK collection. Compare purpose/notice to actual event payloads, logs and support exports. Reject unnecessary fields and prevent client-side bypass of server rules. |
| Consent | Test no preselection, purpose-specific choice, refusal, withdrawal, changed purposes and version tracking. Verify withdrawal reaches queues, SDKs and downstream systems; distinguish processing legitimately continuing on another previously established basis. Do not retrospectively switch grounds just to defeat withdrawal. |
| Transparency | Compare notices with actual recipients, purposes, retention and transfers. Inspect every collection route, guest/imported data, mobile permission prompts and indirect data imports. Product permission dialogs alone are not complete GDPR notices. |
| Access/portability | Seed a synthetic person's data across stores, logs and processors. Verify completeness, secure identity verification/delivery, machine-readable portability where applicable, and no leakage of another person's data. Check retry and failure handling. |
| Rectification/restriction/objection | Verify corrections propagate; restriction blocks ordinary use; marketing objections stop targeting and profiling; suppressed jobs cannot restart via retries or reimports. Inspect meaningful review of non-marketing objections. |
| Erasure/retention | Exercise expiration and erasure with legal-retention exceptions. Verify primary stores, replicas, search/vector indexes, caches, exports, processors and scheduled jobs. Assess backup expiry/isolation and reapplication of deletions after restore; do not claim immediate per-record backup deletion is invariably mandated. |
| Access/security | Inspect authentication/authorisation, tenant separation, support/admin access, secrets, transport/storage protection, audit access, log redaction, vulnerability management, backups and restoration. Record tested versus inferred behaviour. |
| Automated decisions | Trace the decision and its real effects. Test human intervention, override and appeal with someone competent and authorised; a rubber-stamp approval button is insufficient evidence. Verify information about logic/significance/consequences where required without demanding blanket source-code disclosure. |
| Suppliers/transfers | Compare contracts and region settings to actual APIs, subprocessors, disaster recovery, support and telemetry access. Confirm the specific transfer instrument and scope; a cloud region or vendor badge is not sufficient. |
| Breaches | Tabletop discovery → awareness → risk → escalation → draft notification → recovery. Verify controller 72-hour assessment, processor escalation, high-risk subject communication, phased updates and all-breach records. Do not send real notifications during an exercise. |
| AI data lifecycle | Inspect prompts, attachments, chat history, embeddings, retrieval access, training/evaluation sets and provider retention/training settings. Test tenant isolation and rights propagation. Do not assert embeddings are anonymous or promise model unlearning without validated capability and legal assessment. |

Use current repository tools appropriate to the accepted stack. Review work does not authorise unbounded penetration testing or production mutation. If a test cannot safely be performed, record the gap and a concrete evidence/test plan.

## Obligation matrix

Use one row per distinct duty or condition:

`ID | Article/paragraph + URL/version | Activity/entity/role | Duty and trigger | Exception/grounds | Applicability and rationale | Evidence requested/observed | Design assessment | Operating test/result/date | Status | Evidence quality | Finding/owner/action/due date`

Keep applicability (`Applicable`, `Not applicable`, `Undetermined`) independent of status (`Evidenced`, `Partial`, `Gap`, `Not evidenced`, `Not tested`). A claim is `Verified` only with authoritative legal support and concrete factual evidence; `Derived` identifies inference; `Assumption` remains unresolved. “Not applicable” requires reasons and evidence, not an empty checkbox.

## Finding record

Include exact source and paragraph, affected activity/version, observed facts, requirement, reasoning, impact on people, priority with rationale, evidence limitations, recommended correction, owner, completion criterion and retest. Distinguish:

- Evidenced breach of a requirement.
- Missing evidence or unperformed verification.
- Unresolved legal interpretation or national-law dependency.
- Optional improvement beyond the legal minimum.

Prioritise actual unlawful processing, blocked rights, serious exposure, unmitigated DPIA risk and missed incident deadlines above cosmetic documentation improvements. Do not manufacture a numerical “compliance percentage” that treats unknowns as passes.

## Report structure

1. Scope, date, product/release, entities/roles and processing inventory.
2. Source Coverage Summary: current version; each article/recital disposition; primary/mirror use; additional sources read; excluded laws; missing source verification.
3. Applicability decisions and national/sectoral dependencies.
4. Article/paragraph obligation matrix and evidence index.
5. Prioritised findings and concrete remediation backlog.
6. Tests actually executed, results and environment; document/source inspections listed separately.
7. Evidence Quality Notes: verified facts, derivations, assumptions, unavailable evidence and confidence limits.
8. Assumptions and Residual Risks: outstanding decisions, owners, follow-up evidence and re-review triggers.

Finish only when every article and all in-scope activities have a disposition. If access or legal input prevents completion, deliver an explicitly incomplete assessment identifying what remains. A complete review can conclude that compliance has not been demonstrated; completeness and a positive verdict are different things.

## Maintenance

Reassess when purpose, data, suppliers, transfers, jurisdictions, retention, automated decision-making, architecture or law changes; also after relevant incidents/control failures. Reuse earlier evidence only if its version, scope and continuing validity are established.
