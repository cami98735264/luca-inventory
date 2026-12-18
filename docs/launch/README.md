# Launch paperwork (drafts)

Drafts prepared on 2026-12-15 for the Android launch (decision A3). **Nothing has been submitted.** Each file cites the official sources it was checked against and marks what is uncertain. The responsable is the owner as a natural person. The privacy policy is **published** at https://luca.web-projects.app/privacidad (2026-12-17, Colombia) with the name and city only; a business address and phone are pending (owner).

**Domain (owner, 2026-12-15): `web-projects.app`.** Luca's site is `https://luca.web-projects.app` (home, `/privacidad`, `/terminos`); `web-projects.app` is the domain verified with Google (authorized domain) and Microsoft (publisher domain); the forwarding inbox for bank alerts will be `<random>@alertas.web-projects.app` (designed, **not built**: no Email Worker yet). **Public email (2026-12-17):** `soporte@`, `privacidad@` and `desarrollo@luca.web-projects.app` receive through Cloudflare Email Routing (live); sending through Mailgun on `mg.web-projects.app` waits on owner steps. See [`email-setup.md`](email-setup.md). The domain is on the owner's Cloudflare account. **Live since 2026-12-17 (Colombia):** the landing page with a waitlist and the privacy policy at `/privacidad` ([`docs/site/landing-page.md`](../site/landing-page.md), [decision 0018](../decisions/0018-public-site-and-waitlist.md); code in the public repo `cami98735264/luca-landing-website`). Terms come later.

| File | What it is | Needs |
| --- | --- | --- |
| [`politica-de-privacidad.md`](politica-de-privacidad.md) | Privacy policy in Spanish under Ley 1581 de 2012 and Decreto 1377 de 2013, including Google's "Limited Use" disclosure for Gmail data | Company details, a lawyer's review (points listed at the top), an English version for Google's reviewers |
| [`google-play-permissions.md`](google-play-permissions.md) | Play Permissions Declaration for `READ_SMS`/`RECEIVE_SMS` under the "SMS-based money management" exception, in-app disclosure text, demo video checklist, notification-listener notes, Data safety answers | Retention and logging decisions; accepting that the SMS exception can be refused |
| [`gmail-oauth-verification.md`](gmail-oauth-verification.md) | Google OAuth restricted-scope verification for `gmail.readonly`: justification, consent-screen fields, demo video script, CASA analysis, timeline (about 6 weeks plus CASA) | Verified domain, budget for CASA Tier 2 |
| [`email-setup.md`](email-setup.md) | Public addresses on web-projects.app: Email Routing (live), Mailgun sending, SPF/DKIM/DMARC, Google consent-screen and Play contact fields, owner click paths | Mailgun account, a DNS token (or records by hand), Google consent-screen edits |
| [`microsoft-publisher-verification.md`](microsoft-publisher-verification.md) | Microsoft Entra publisher verification checklist and why `Mail.Read` (not `Mail.ReadBasic`) | AI Cloud Partner Program account, work account, DNS-verified domain |

## Key findings
- **CASA is not settled.** Google's developer docs tie the annual assessment to third-party servers, but the Cloud Help Center says restricted scopes "must undergo an annual security assessment". Plan for it.
- **Play SMS exception:** "SMS-based money management" is a listed temporary exception, subject to review; it is unchanged by the policy update of 27 Jan 2027. The app must keep working without SMS.
- **RNBD (SIC database registry):** only required above 100,000 UVT in total assets (Decreto 090 de 2018). Not required for now; re-check yearly. Every other Ley 1581 duty applies.
- **International transfers:** the SIC lists the US as adequate (Circular Externa 005 de 2017); the policy also asks for express consent and relies on processor contracts.

## Open decisions for the owner
1. ~~Company legal name, NIT and privacy email~~ Given 2026-12-16: the responsable is the owner as a natural person (no company yet), NIT [NIT]; the NIT is not published (not required); the privacy email is now the public `privacidad@luca.web-projects.app` (2026-12-17) (owner, 2026-12-16), like the address and phone. **Still missing: a business address and phone** for the policy (not the home address or personal phone). Microsoft's partner programme still needs a legal entity.
2. Retention periods and Cloudflare logs (change the Data safety answers). *Decided 2026-12-15/16 ([0007](../decisions/0007-crash-reports-and-backup-scope.md)):* a crash reporter ships: Sentry, ~~on by default~~ off until the person says yes, asked once (owner, 2026-12-18; 0007 addendum).
3. ~~Whether movements read from Gmail go into the encrypted backup~~ Decided 2026-12-15: yes, end-to-end encrypted like any movement ([0007](../decisions/0007-crash-reports-and-backup-scope.md)).
4. Budget for CASA; company documents for Microsoft's partner programme.
