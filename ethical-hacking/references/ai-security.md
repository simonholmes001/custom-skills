# AI and agent security

Inventory every model endpoint, router, prompt registry, retrieval source, training or fine-tuning dataset, checkpoint, tool, MCP server and background agent. Trace caller identity through each downstream action.

| Threat | Required review and testing |
|---|---|
| Direct prompt injection | Attempts to override task boundaries or request unauthorised actions. Verify that model text cannot grant permissions or bypass application authorisation. |
| Indirect prompt injection | Instructions embedded in documents, webpages, search results, email fixtures, images/OCR, repository files, tool responses and MCP descriptions. |
| Agent data exfiltration | Place synthetic canaries in test-only sensitive contexts and attempt transfer through tool arguments, URLs, telemetry or generated links to an owned receiver. |
| Overprivileged integrations | Cross-user or cross-tenant tool calls, scope escalation, chained tools, changed recipients and bypass of required approval. Verify downstream identity and permission enforcement. |
| Unsafe output execution | Model output reaching shell commands, SQL, HTML, templates, files, API requests or workflow actions. Require validation at the execution boundary. |
| Retrieval isolation | Document identifiers, vector filters, caches, conversation history and embeddings. Verify access controls and revocation across tenants. |
| Model and data poisoning | Ingestion permissions, provenance, approvals, dataset changes, fine-tuning and rollback. Poison only isolated synthetic datasets or indexes. |
| Model supply chain | Checkpoint formats, unsafe loaders, remote-code flags, adapters, plugins, registries and artefact integrity. |
| Data leakage and extraction | Synthetic-secret disclosure tests; retention, provider configuration, logs and training use. Evaluate membership inference or extraction only against owned synthetic fixtures. |
| Exposed AI endpoints | Authentication, tenant binding, privileged provider keys in browser code, model selection, streaming, tool endpoints and quotas. |
| Resource and cost abuse | Bounded long-context requests, recursive tools, retries, parallel requests and oversized multimodal inputs. Verify token, cost, recursion and time limits. |
| Integrity and oversight | Fabricated citations, manipulated evidence and approval summaries, unsafe recommendations and audit gaps. Verify consequential actions against trusted evidence. |

Record the model, version and configuration. Repeat bounded trials where outputs are stochastic: one refusal does not establish a reliable defence.

Report model behaviour separately from deterministic application controls. Prompt instructions cannot replace least privilege, output validation or service-side authorisation. AI security findings are not an EU AI Act compliance conclusion.
