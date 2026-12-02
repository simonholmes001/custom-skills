# Required attack coverage

Read every row when preparing the coverage ledger. Select concrete tests appropriate to the architecture and authorised scope; explain exclusions.

| Area | Required review and testing |
|---|---|
| Discovery and exposure | Public routes, alternate hosts, forgotten deployments, debug endpoints, metrics, backups, source maps and API schemas. |
| Credential attacks | Credential stuffing, password spraying, brute force and dictionary-style attempts using synthetic accounts within agreed limits; default credentials, enumeration, rate limits, lockout, recovery and alerts. |
| Authentication | Registration, email verification, password reset, email changes, MFA enrolment/removal/recovery, magic links and support impersonation. Check whether registration accepts an administrator role or other privileged fields. |
| Federation and tokens | OAuth, OIDC and SAML flows; redirect validation, state, nonce, PKCE, signatures, issuer, audience, expiry and key rotation. |
| Sessions | Session fixation, rotation, expiry, logout, revocation and refresh-token reuse. Simulate stolen-cookie or token replay using tester-owned sessions. Check cookie attributes, storage and accidental disclosure. |
| Access control | Change URL and body identifiers; browse administrator paths; call hidden APIs; vary methods and properties. Test horizontal and vertical privilege escalation, mass assignment and cross-tenant access. |
| Injection | SQL, NoSQL, operating-system command, template, expression, LDAP and XPath injection. Trace input to execution sinks and validate parameterisation and safe APIs. |
| Browser attacks | Reflected, stored and DOM XSS—including script-like usernames—plus CSRF, unsafe redirects, clickjacking, CORS, postMessage and HTML/Markdown rendering. |
| Server parsers and files | Insecure deserialisation, XXE, path traversal, file inclusion, uploads, archive extraction, symlinks and unsafe document or image processing. |
| Server requests | SSRF, unsafe URL fetching, webhook destinations, redirects, DNS handling, proxy trust, host headers, request smuggling and cache poisoning. Use controlled receivers and mock metadata services. |
| Business logic and payments | Fake payment confirmations, forged or replayed webhooks, client-controlled prices, negative/zero/fractional/overflow quantities, refund abuse, coupons, balances, workflow skipping and idempotency. Use payment sandboxes. |
| Concurrency and resource abuse | Inventory and balance races, repeated redemption, expensive queries, GraphQL complexity, uploads, decompression, regex, background jobs and missing quotas. |
| Secrets and sensitive data | API keys in browser code, .env files in Git history, build artefacts, logs, traces, errors, caches, exports, backups and local storage. Report secret locations without exposing or using their values. |
| Known vulnerabilities | Public-facing VPNs, firewalls, email servers, web servers, runtimes and databases. Verify deployed versions, vendor advisories, patch/backport evidence, prerequisites and reachability. |
| Cloud configuration | Public buckets/blobs, anonymous listing/read/write, snapshots, overly broad identities, IAM trust, metadata access, secret stores and network boundaries. |
| Management interfaces | Exposed SSH, RDP, Kubernetes APIs/dashboards, Docker sockets, databases and administrator panels; default accounts, excessive privileges and weak isolation. |
| Supply chain | Malicious or hijacked packages, typosquatting, ownership changes, install hooks, transitive dependencies, lock files, integrity checks, CI actions, runners, PR trust and build credentials. |
| Vendors and updates | MSP and contractor access, integrations, delegated support, signing paths, compromised updates, offboarding, revocation and rollback. |
| Malware resilience | Upload scanning, quarantine, sandboxing, execution restrictions, egress, alerting, credential revocation and recovery. Use benign approved fixtures and tabletop scenarios. |
| Native and memory safety | Buffer errors, use-after-free, integer/length errors, unsafe native interfaces and concurrency. Use bounded fuzzing and sanitizers in isolated builds. |
| Mobile and desktop | Binary secrets, keychain/keystore use, backups, local databases, IPC/deep links, WebViews, TLS validation, signing and update integrity. |
| Previously unknown flaws | Source analysis, threat modelling and bounded fuzzing; minimise reproductions and verify the failing invariant. Do not equate a crash with code execution or promise zero-day discovery. |

Add domain-specific fraud, insider abuse, availability and recovery scenarios based on the threat model. Physical access, social engineering, phishing and wireless testing require separate scope decisions.
