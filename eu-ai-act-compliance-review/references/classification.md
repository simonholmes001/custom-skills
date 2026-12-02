# Classification and applicability protocol

Read current Articles 2–6, 25, 50–55, 111–113 and relevant annexes. The classifications below are cumulative: a system can be high-risk and subject to transparency obligations, while its model supplier has separate GPAI duties.

## 1. System facts and territorial scope

For each feature record: system/model identifiers and versions; intended purpose evidenced by instructions, marketing and actual design; actual use; affected people and locations; decisions and effects; input/output modalities; human oversight; autonomy; providers and downstream integrations; release/distribution strategy; placement/use dates; modifications; and evidence owner.

Use Article 3 definitions. Do not equate any algorithm with an AI system, or assume a deterministic runtime excludes AI. Distinguish model, system, GPAI model, GPAI system, provider, deployer, product manufacturer, importer, distributor and authorised representative.

Apply Article 2 to EU market placement/putting into service, EU deployers and third-country providers/deployers whose outputs are used in the Union. Test exclusions individually: exclusively military/defence/national security; qualifying third-country authority cooperation with safeguards; sole scientific research; pre-market R&D (not real-world testing); purely personal non-professional deployer activity. Identify other-law dependencies. Internal business use is not automatically personal or research use.

For Annex I Section B products apply Article 2(2)'s restricted provision set and sectoral-law route; do not apply the Section A route indiscriminately. Article 2(13) limitations require the applicable legal conditions/instruments, not a unilateral assertion of equivalence.

For free/open-source systems, test Article 2(12): high-risk systems and systems within Articles 5 or 50 remain exceptions to the exclusion. Separately test GPAI exceptions under Articles 53/54; open weights do not automatically satisfy an open-source licence exception.

## 2. Roles and changes

Classify the entity for each activity, not once for the whole company. Obtain contracts, branding, instructions, integration boundaries and modification history.

- Provider duties can arise from developing or having a system developed and placing it on the market or putting it into service under one's name/trademark, including own use where the definition applies.
- Professional use can make an entity a deployer. It can simultaneously be provider.
- Article 25 can shift provider responsibility through rebranding a high-risk system, substantial modification, or changing the purpose of an existing non-high-risk system so that it becomes high-risk. Apply its precise conditions and cooperation exceptions.
- Product manufacturers, importers, distributors and representatives have distinct obligations. Contract allocation does not erase statutory duties.
- Third-party GPAI API use alone does not establish that the integrator provides the underlying model. Assess modification/fine-tuning and release facts separately; do not invent a universal compute/percentage threshold from the main text.

## 3. Prohibited practices: Article 5

Screen every use case and reasonably foreseeable misuse against each point. Preserve the thresholds, purpose/effect tests and exceptions; do not reduce these to labels such as “all persuasion prohibited”.

| Provision | Screen |
|---|---|
| 5(1)(a) | Subliminal or purposefully manipulative/deceptive techniques materially distorting behaviour by impairing informed decisions, with the specified significant-harm consequence/likelihood. |
| 5(1)(b) | Exploitation of age, disability or social/economic vulnerability with material behavioural distortion and specified significant harm. |
| 5(1)(ba), (1a), (1b) | Non-consensual realistic intimate material involving an identifiable person; apply exact consent, generation/manipulation and provider/deployer conditions and unchanged-exposure/nature exception. |
| 5(1)(bb), (1a) | Child sexual abuse material/performance as defined by the referenced Directive; any national-law defence needs actual legal substantiation. |
| 5(1)(c) | Social scoring over time leading to unrelated-context or unjustified/disproportionate detrimental treatment. |
| 5(1)(d) | Individual criminal-offending risk prediction based solely on profiling/personality; distinguish tightly defined support of a human assessment already based on objective/verifiable crime-linked facts. |
| 5(1)(e) | Untargeted scraping of internet/CCTV facial images to create or expand facial-recognition databases. |
| 5(1)(f) | Emotion inference in workplaces/education; substantiate the medical/safety exception if claimed. |
| 5(1)(g) | Individual biometric categorisation to infer specified sensitive attributes; analyse exact lawful labelling/filtering and law-enforcement boundaries. |
| 5(1)(h), (2)–(7), Annex II | Real-time remote biometric identification in publicly accessible spaces for law enforcement: only listed purposes, strict necessity/proportionality, national authorisation, targeted scope, FRIA/registration and oversight/notification conditions. |

For 5(1)(ba)/(bb), assess the amended provider standard: intended generation/manipulation, or reasonably foreseeable and reproducible outcome without significant technical modification and without reasonable/adequate prevention and corrective safeguards. The deployer prohibition concerns use for that purpose. Apply the 2 December 2026 start date. Inspect safeguards and lawful safe test evidence; do not create abusive material to test the prohibition.

For real-time law-enforcement exceptions, verify specific authorisation before use, or a substantiated urgency route with request within 24 hours; cessation/deletion on refusal; no adverse legal decision solely from system output; actual national permission. The listed-offence route requires Annex II and the specified maximum-sentence threshold. Do not generalise this exception to commercial surveillance. Post-remote identification has separate Article 26(10) rules.

An evidenced prohibited practice is a priority finding. Record the legal/factual basis and recommend containment through the authorised owner; do not silently disable production during a review.

## 4. High-risk routes

### Article 6(1) and Annex I

Check both the product/safety-component condition and the third-party product conformity-assessment condition. Identify exact legislation and Section A/B entry, and the actual procedure required by that legislation. Being inside a regulated product alone is insufficient. Apply amended 6(1a)–(1c): solely non-safety assistance/optimisation/convenience functions; failure/malfunction endangering health/safety; and third-party assessment required solely for non-health/safety risks. Do not let a convenience label override a dangerous failure mode.

### Article 6(2) and Annex III

Inspect every listed use case under all eight areas, including subpoints:

1. Biometrics: remote identification, specified categorisation and emotion recognition; distinguish verification-only authentication.
2. Safety components for critical digital infrastructure, road traffic, water, gas, heating and electricity.
3. Education/training admission, assignment, learning evaluation/steering, level assessment and test misconduct monitoring.
4. Employment/self-employment recruitment/targeted advertising/filtering, work terms/promotion/termination, trait/behaviour-based task allocation and performance monitoring.
5. Essential public benefits/services, personal creditworthiness (with financial-fraud detection exception), life/health insurance risk/pricing, emergency-call classification/dispatch and healthcare triage.
6. Specified law-enforcement victim risk, polygraph-like tools, evidence reliability, offending/reoffending and profiling uses, where legally permitted.
7. Specified migration/asylum/border polygraph-like tools, risk assessment, application/evidence assessment and identification, with travel-document verification boundary.
8. Judicial/alternative dispute-resolution assistance and election/referendum/voting influence, with the stated ancillary campaign-administration boundary.

For a proposed Article 6(3) derogation, prove the lack of significant risk and applicable narrow procedural/completed-human-activity/pattern-review/preparatory condition. **Annex III systems profiling natural persons remain high-risk.** A human approval button or “assistive” marketing claim is not sufficient. Record the 6(4) assessment and 49(2) registration requirements, dates and current annex fields. If facts are insufficient, classification is `Undetermined`, not low risk.

## 5. Transparency independently of high risk

Apply each Article 50 duty separately:

- Provider: direct interaction disclosure unless obvious under the contextual reasonable-person test; inspect vulnerable audiences and the exact law-enforcement exception.
- Provider: synthetic audio/image/video/text output machine-readable marking and detectability, with technical feasibility and exact standard-editing/unchanged-input or lawful-criminal-purpose exceptions. A visible label is not automatically machine-readable marking.
- Deployer: inform people exposed to emotion recognition/biometric categorisation, with data-protection compliance and the exact permitted-law-enforcement exception.
- Deployer: deepfake disclosure; artistic/fictional/satirical treatment limits the manner of disclosure rather than erasing it. Public-interest text disclosure has its own human-review/editorial-responsibility exception, which does not automatically exempt provider marking.
- Required information must be clear/distinguishable, accessible and provided by first interaction/exposure at the latest.

## 6. GPAI and systemic risk

Identify whether the assessed entity places a GPAI model on the market. If it only uses a supplier's model, review supplier information and integration duties without assigning all model-provider duties automatically.

Apply Articles 51/52 and Annex XIII: high-impact capabilities, designation and the training-compute presumption (baseline greater than 10^25 FLOPs; verify current threshold). Other criteria and Commission designation can matter below that presumption. The Annex XIII business-user reach criterion is not a standalone universal exemption/threshold. Check required notification within two weeks where 52(1) is triggered, reasoned rebuttal and designation/reassessment procedure.

Route model providers to Articles 53/54 and Annexes XI/XII. Systemic-risk providers also require Article 55. Validate every open-source exception separately: required licence/availability conditions, excluded systemic-risk models, and continuing copyright/training-summary duties. Do not require app deployers to possess model weights or undisclosed training datasets merely because their vendor is a GPAI provider.

## 7. Dates and conclusion

For every obligation record the article, role, statutory start date, relevant transitional facts, effective assessment date and resulting status. Use sources.md as a checked baseline and re-read Articles 111/113. Do not equate “not yet applicable” with satisfied. Put future duties in a dated implementation plan; legal dependencies and other laws can already apply.

Classification record: `System/use case | Evidence | Article 2 scope | Roles | Article 5 result | Article 6 route/exception | Article 50 duties | GPAI/systemic role | Dates/transitions | Other-law dependencies | Confidence | Unresolved decision/owner`.
