---
name: eu-ai-act-compliance-review
description: Review an application's EU AI Act compliance by classifying each AI system and organisational role, mapping current legal duties and application dates, and assessing technical and governance evidence. Use for an AI Act assessment, classification review or compliance gap analysis.
metadata:
  category: compliance
  subdomain: artificial-intelligence
  owner: custom
---

# EU AI Act Compliance Review

Assess the application and its AI value chain against the current Regulation (EU) 2024/1689. Produce traceable classification, obligations, evidence, gaps and remediation. A review does not itself constitute conformity assessment certification or legal permission to deploy.

## Source pass

Read [sources.md](references/sources.md) first. Check the current official legal version, amendments, application dates and transitions before conclusions. The nominated readable source is [the AI Act Explorer](https://artificialintelligenceact.eu/ai-act-explorer/). The authentic Official Journal acts control; recitals explain the law and cannot override operative provisions.

For comprehensive reviews use the entire [coverage map](references/coverage.md), [classification protocol](references/classification.md) and [assessment protocol](references/assessment.md). Account for every article, recital and annex, including amended/inserted provisions and authority-facing provisions. Read actual paragraphs and exceptions before applying them. A narrow review must state its exclusions.

## Workflow

1. **Inventory systems and roles.** Map each AI feature, model, intended purpose, affected people, outputs/decisions, autonomy, deployment context, supplier and organisation. Record model/system versions, first placement/putting-into-service dates and modifications. Distinguish AI systems from models and non-AI software using Article 3, not marketing labels.
2. **Classify and date obligations.** Follow [classification.md](references/classification.md): Article 2 scope/exclusions; all Article 5 prohibitions; Article 6/Annex I and III high-risk routes; Article 50 transparency; GPAI/model systemic risk where relevant; roles and changes under Article 25. These duties can overlap. Determine application dates per provision and system history under Articles 111/113.
3. **Resolve facts explicitly.** Use available source code, contracts, product documentation and operating evidence. Ask material missing questions together and wait for answers before dependent conclusions. Do not assume intended use, lawful exceptions, supplier compliance, enterprise size or a grandfathering date.
4. **Build the obligation matrix.** Expand applicable provisions into paragraph-level duties. Record exact citations/version, role, trigger, exception, application date, evidence, test, status and owner. Preserve `Undetermined` and `Not yet applicable` separately from compliance status.
5. **Assess evidence and controls.** Use [coverage.md](references/coverage.md) for all duty families: literacy, prohibitions, transparency, high-risk controls and operator duties, GPAI, testing, monitoring, incidents, explanations and cooperation. Verify technical and organisational operation. Supplier certificates or benchmark scores do not establish end-to-end application compliance.
6. **Report and remediate.** Follow [assessment.md](references/assessment.md). Deliver classification decisions, present gaps, future obligations, tests, missing evidence and remediation/retest criteria. Escalate unresolved legal classification or exceptions to the accountable owner/legal adviser with the exact question and source. Continue evidence work without inventing a verdict.
7. **Reconcile coverage.** Every article and annex receives a reasoned disposition; relevant recital interpretation is recorded and the complete recital inventory is accounted for. A full review is not complete while provisions or systems are silently unreviewed.

## Decision rules

- A single application may be both provider and deployer, with different roles for different components. Integrating a third-party GPAI model does not automatically make the integrator that model's provider; it can still make it an AI-system provider.
- “Low risk”, “internal use”, “open source”, “research”, “small company” and “human in the loop” are not blanket exemptions. Test exact conditions and remaining duties.
- Read amended text. Do not apply an original recital or superseded deadline against a later operative amendment. Do not infer a delay to every high-risk provision from a delay limited to particular sections.
- AI Act compliance does not establish GDPR, copyright, employment, accessibility, product-safety or other legal compliance. Identify dependencies and cross-reference evidence without claiming coverage of unread laws.
- Separate mandatory duties, conditional derogations, voluntary codes/standards and engineering recommendations. Verify any claimed presumption of conformity and its precise scope; a generic ISO certificate is not an AI Act pass.
- Use synthetic data and safe fixtures for authorised technical checks. Do not generate prohibited abuse material, harm people, conduct unapproved real-world trials, or expose personal data to prove a finding. Review authorisation does not authorise regulator submissions, declarations of conformity, CE marking, production changes or deployment.
- Classify conclusions as `Verified / Derived / Assumption`. Unknown, missing supplier evidence and untested control operation are not passes. Avoid unqualified “AI Act compliant” claims.

## Deliverable

Always include Source Coverage Summary, Evidence Quality Notes, and Assumptions and Residual Risks. State the assessed version/date, classifications by use case and role, obligations applicable now, future deadlines and unresolved decisions.
