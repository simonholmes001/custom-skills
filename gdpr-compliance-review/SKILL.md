---
name: gdpr-compliance-review
description: Review an application's GDPR compliance across processing purposes, data flows, individual rights, security, processors, transfers and organisational accountability, with article-level evidence and remediation. Use for a GDPR assessment, privacy gap analysis or pre-release compliance review.
metadata:
  category: compliance
  subdomain: data-protection
  owner: custom
---

# GDPR Compliance Review

Produce a source-grounded assessment of the application and the organisation's processing under Regulation (EU) 2016/679. Assess implementation and operating evidence, not just policies. A completed checklist is not certification or a guarantee of legal compliance.

## Sources and scope

First read [sources.md](references/sources.md). Verify the current official text and record the assessment date, legal version and source limitations. The user-specified readable source is [gdpr-info.eu](https://gdpr-info.eu/); the Official Journal text controls. Recitals inform interpretation; they do not independently create an obligation or override an article.

For a comprehensive review, use the whole [coverage map](references/coverage.md) and [assessment protocol](references/assessment.md). Account for all 99 articles and all 173 recitals, including provisions addressed to authorities. Read the actual paragraphs, exceptions and relevant recitals before deciding applicability or making a finding. Do not silently omit provisions because they appear administrative. For a narrow request, state the limited coverage and do not call it a full GDPR review.

## Workflow

1. **Establish facts.** Identify legal entities, establishments, relevant countries, users and data subjects, controller/processor/joint-controller roles per processing activity, environments, version/commit, and assessment boundaries. Inventory the complete data lifecycle: collection, use, sharing, storage, access, retention, deletion and recovery. Include clients, backend, cloud, telemetry, support, suppliers, AI prompts, retrieval indexes and training pipelines where present.
2. **Determine applicability.** Apply Articles 2–4 to each activity. Identify national-law dependencies and other applicable legal regimes without claiming to have reviewed them. Record the legal and factual basis for every exemption. Ask material factual questions together and wait for answers before making dependent conclusions; never invent business practices, consent, contracts or legal authority.
3. **Build the obligation matrix.** Expand each applicable article into its distinct duties, conditions and exceptions. Record exact article/paragraph, source URL/version, activity, responsible role, evidence needed and verification method. Separate legal applicability from control status. Preserve unknowns.
4. **Review lawfulness and governance.** Follow the coverage map through purposes and legal bases, principles, sensitive/criminal data, transparency, rights, accountability, processor contracts, international transfers, DPIA, DPO and incident readiness. Inspect signed/current documents and actual operations. A vendor claim or a policy alone is not proof.
5. **Validate the application.** Trace real implementation paths and use synthetic accounts/data for authorised tests in an appropriate environment. Follow [assessment.md](references/assessment.md) for rights, retention, consent, disclosure and security checks. Record actual results and limits. Source inspection does not prove a deployed configuration or an operational process works.
6. **Report and remediate.** Deliver the matrix, findings, evidence gaps, national-law dependencies and prioritised actions with owners and retest criteria. Distinguish current non-compliance evidence from missing evidence and recommendations. If remediation is requested, follow repository delivery rules and regression-test changes.
7. **Close coverage honestly.** Reconcile every article, recital and processing activity. Report what was read, tested, excluded and unresolved. Do not issue an unqualified “GDPR compliant” verdict where scope, legal interpretation, contracts or operating evidence remain unresolved.

## Decision rules

- Use `Applicable / Not applicable with reason / Undetermined` for scope, and `Evidenced / Partial / Gap / Not evidenced / Not tested` for controls. Label conclusions `Verified / Derived / Assumption` separately.
- Consent is one possible legal basis, not the default for all processing. Article 9 conditions supplement Article 6. Public availability of data does not remove GDPR obligations.
- Pseudonymised, encrypted, hashed or embedded data is not automatically anonymous. Assess identifiability in context, including linkage and access by others.
- A small company is not generally exempt. Article 30(5), representative and DPO exceptions each have their own tests.
- There is no universal GDPR retention period, mandatory hosting country, blanket deletion exception or blanket right to erase everything. Link each decision to its purpose and exact legal basis.
- Passing security tests does not establish lawfulness, fairness or accountability. A privacy notice cannot cure unlawful processing.
- Treat legal interpretations requiring jurisdiction-specific advice as explicit decision items for the accountable owner/DPO/legal adviser. Continue evidence work; do not fabricate a legal conclusion.
- Protect evidence itself: minimise/redact personal data, use restricted storage and a retention plan. Do not copy production personal data into public issues, external AI tools or test fixtures. Review authority does not authorise contacting data subjects/regulators, changing production, deleting real data or submitting declarations.

## Deliverable

Use the report structure in [assessment.md](references/assessment.md). Always include a Source Coverage Summary, Evidence Quality Notes, and Assumptions and Residual Risks. State precisely which application version and processing activities the conclusions cover.
