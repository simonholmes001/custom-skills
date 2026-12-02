# Evidence, execution and reporting

## Evidence request

Use available repository and product documentation first. Ask for missing material facts/documents and wait for answers before making dependent conclusions. Request names/metadata and redacted evidence, never credentials or unnecessary personal data.

Collect system/model inventory, architecture/data flows, intended-purpose statements, instructions/marketing, actual use cases, affected groups, legal entities/roles and jurisdictions, release and modification history, supplier agreements/model information, risk/QMS records, technical documentation, evaluation datasets/results, human-oversight procedures, logging/monitoring, disclosures, training records, incident/complaint procedures and any conformity/registration/authority records.

Record the source and reliability of claimed release dates, provider status, SME/SMC eligibility and exemptions. Do not silently substitute assumptions when supplier evidence is unavailable.

## Evidence packages by duty

| Package | Contents to inspect |
|---|---|
| Classification | Purpose and use evidence; Article 2 scope; roles; each Article 5 screen; exact Annex I/III route or derogation; transparency duties; GPAI status; dates and modification history. |
| Risk and evaluation | Lifecycle risk register; foreseeable misuse; harms to affected groups; controls and residual risk; defined metrics/thresholds and rationale; test methodology, dataset provenance/representativeness, results, limitations and accountable approval. |
| Data governance | Training/validation/test sources, collection purpose/rights, labels/curation, suitability, contextual representativeness, error/bias assessment, gap resolution, access and lawful sensitive-data handling where relied on. |
| Technical documentation | Versioned Annex IV checklist with each field linked to evidence, current instructions, architecture/model/dependency versions, changes, risk/control/testing and post-market plan. Use actual permitted simplifications, not homemade exemptions. |
| Operations | Competent oversight and intervention authority; log generation/control/retention/access; monitoring and drift/feedback review; incident detection/awareness/escalation/reporting; corrective action/suspension/recall readiness; explanation/complaint handling. |
| Supply chain | Provider/deployer allocation, written information/access assistance, supplier model documents and limitations, representative/importer/distributor evidence, change notification and integration constraints. |
| Conformity | Correct legal route, applicable standards/specifications and exact OJ scope, QMS evidence, assessment records, valid certificate where required, declaration/CE evidence and registration fields/updates. A consultant report is not a notified-body certificate. |
| FRIA | Applicability, deployment process/time/frequency, affected people/groups, risks, oversight, mitigation/governance/complaints, current assessment and required notification evidence; specific DPIA cross-references. |
| GPAI provider | Annex XI/XII documents, copyright policy, required public training summary, representative where required, code/alternative compliance evidence; systemic-risk evaluation/mitigation/security/incidents if applicable. |
| Testing | Sandbox or real-world route, actual authority/plan/registration, legal consent and safeguards, oversight, reversibility, time limits, withdrawal/data deletion and final reports where required. |

## Practical technical checks

Select tests from applicable duties and system risks. The following are engineering methods, not invented legal mandates for every AI application. Use authorised synthetic fixtures and isolated environments. Keep tested version, configuration, commands, expected/observed results and limits. A finite adversarial test suite cannot prove that a model will never produce harmful output.

- **Disclosures:** exercise every entry point, embedding, API/client and content-export flow. Verify notice timing/accessibility and separate machine-readable marking from visible labels. Test what survives supported transformations; document limitations without inventing a universal watermark requirement.
- **Human oversight:** demonstrate actual inspection, informed override/reversal/disregard and safe stop, including model/tool failure. Check permissions, time and information available to humans, automation bias and required dual verification where applicable.
- **Performance and bias:** test intended population/context, relevant subgroups, error modes, uncertainty and out-of-distribution cases against justified predefined metrics. Avoid unlawful collection of sensitive data merely to fill a fairness dashboard; assess Article 4a/GDPR if applicable.
- **Robustness/security:** test access boundaries, prompt/tool injection, retrieval poisoning, malicious inputs, training/model integrity, output misuse, model confidentiality and data leakage where relevant. Use benign canaries and controlled destinations, no real data exfiltration. Evaluate controls at system boundaries as well as model responses.
- **Traceability:** recreate a synthetic decision from versioned records without excessive personal-data retention. Verify integrity/access, logging under failures, provider/deployer control, retention exceptions and retrieval for lawful investigation.
- **Monitoring/incidents:** tabletop detection, awareness time, severity/causality, responsible parties, escalation, draft notification, preservation, corrective action and retest. Check Article 73's distinct 15/2/10-day outer limits and immediate duties, GPAI's Article 55 route and GDPR separately. Do not send live reports during a tabletop.
- **Change management:** simulate model/version, prompt, tool-permission, data-source, purpose and deployment-context changes. Assess whether each changes classification, risk, role, documentation or conformity requirements; not every change is automatically a substantial modification.
- **Explanation/complaints:** test whether an affected person can obtain a meaningful explanation for a covered decision and contest through relevant processes. Do not confuse an AI-generated generic explanation with reliable evidence of the actual decision.
- **Prohibition safeguards:** inspect intended functionality and foreseeable misuse, training/design constraints, runtime prevention, abuse correction and safe evaluation evidence. Use non-abusive fixtures and documentation; no creation of child-abuse or non-consensual intimate material.

A live trial affecting people is not an ordinary unit test. Determine whether Articles 57–61/76 and other laws apply before any real-world experiment. Review work alone does not authorise such a trial.

## Obligation matrix

One row per distinct duty/condition:

`ID | Article/paragraph or annex point + source/version | System/use case | Entity/role | Trigger | Exemption and evidence | Applicability | Application date/transition | Evidence | Test/result | Design/operation assessment | Status | Quality | Finding/action/owner/deadline`

Applicability: `Applicable now`, `Not yet applicable` (with date/condition), `Not applicable` (reason and evidence), `Undetermined`.
Control status, independently: `Evidenced`, `Partial`, `Gap`, `Not evidenced`, `Not tested`.
Evidence quality: `Verified` (source and concrete facts), `Derived` (explicit inference), `Assumption` (unresolved).

A future obligation may already have evidenced controls or a preparation gap; it is not automatically a present legal breach. An unknown classification cannot support a “low risk” verdict. A source-read coverage count is not a compliance score.

## Findings and final report

Each finding contains the exact duty and source, affected version/use case/role, observed facts, reasoning, current/future status, impact on people, confidence limits, priority, correction, owner and testable closure criterion. Distinguish evidenced non-compliance, missing evidence, unresolved interpretation and voluntary improvement.

Report:

1. Scope/date, systems/model versions, roles, jurisdictions and assessed market/use dates.
2. Source Coverage Summary: current legal version; every article/recital/annex disposition; sources read versus retrieved; exclusions and source-verification limits.
3. Classification and exception decisions, with evidence and unresolved questions.
4. Present-obligation matrix plus separately dated future-obligation plan.
5. Findings prioritised by harm, prohibited practice, missing mandatory prerequisites and operational failure; do not make unsupported fine predictions.
6. Executed tests/results and inspected governance/supplier evidence, listed distinctly.
7. Remediation backlog, responsible owners, dependencies, acceptance/retest criteria and required legal/authority decisions.
8. Evidence Quality Notes and Assumptions and Residual Risks, including missing vendor evidence, national/sectoral-law dependencies and untested environments.

Do not issue certification, sign declarations, affix CE, register systems, contact authorities or deploy as a side effect of assessment. Prepare concrete materials if requested and follow the user's authorisation boundaries for submission or changes.

Complete coverage requires all systems/roles and every main-text article/annex to have a disposition. If facts or source access prevent closure, report an incomplete assessment with the exact remaining work. Reassess after significant changes to purpose, model, data, tools, role, market, law, incidents or control operation.
