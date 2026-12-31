# Milestone 22.1 — Restore original demonstration screenshots

30 December 2026

The website owner confirmed that the names, identifiers, salaries and other employee records in the supplied product screenshots are fictitious demonstration data. This revision restores the original Milestone 21.1 screenshot assets, references and captions, including the original sample payslip and mobile screens. No other website features or visuals have changed.

Every other Milestone 22 change remains intact:
- Next.js and eslint-config-next 16.5.2; cross-spawn 7.1.1.
- Strict contact input validation and bounded body parsing.
- Per-instance contact form rate limit and concurrent email cap.
- X-Powered-By disabled.
- Original SMTP environment variables, routing, domain, GA4, SEO and design retained.

The one-time Vercel Firewall rule described in MILESTONE-22.md is still required for platform-level rate limiting. No new environment variable or paid storage service is needed. Actual SMTP delivery, live security checks and PageSpeed require testing after deploying to the existing Vercel project.

The original demonstration screenshots must not be replaced by new images containing real employee data.

## Validation
- All nine restored screenshot files matched the original Milestone 21.1 bytes, and each was served successfully by the newly built local server.
- Security-critical source, package.json and lockfile matched Milestone 22 byte-for-byte. The last full dependency scan of this unchanged dependency set found 0 critical, 0 high and 4 moderate findings.
- Production build and TypeScript passed; 41 static pages generated.
- All 35 sitemap routes returned HTTP 200 with X-Powered-By absent.
- Contact API smoke test passed: invalid phone rejected; valid synthetic enquiry reached SMTP-disabled branch. No real emails were sent.
