# Google OAuth restricted-scope verification — `gmail.readonly`

**Status:** DRAFT. Nothing has been submitted. Sources were checked on 2026-12-15.

---

## 1. Summary / key findings

- `https://www.googleapis.com/auth/gmail.readonly` is a **restricted** scope. Google defines Gmail restricted scopes as any scope that permits an app to "Read, create, or modify message bodies (including attachments), metadata, or headers" (https://developers.google.com/workspace/workspace-api-user-data-developer-policy). It therefore needs brand verification plus restricted-scope verification before public launch.
- **Approved Gmail use case:** the closest match is:
  > "Applications that use information from emails to provide reporting or monitoring services for the benefit of users that improve the email experience (such as applications that automate travel itineraries or track flights or package delivery statuses)" — Google Workspace User Data and Developer Policy.
  Luca's case is "track bank transaction alerts as a budget", which is analogous to tracking package statuses.
  **Risk:** the reviewer may argue that personal finance doesn't "improve the email experience". If the "What features will you use?" option is unclear, Google allows selecting none and letting the team decide (restricted-scope-verification page).
- **CASA (security assessment) applicability — conflicting official wording:**
  - Developer docs (https://developers.google.com/identity/protocols/oauth2/production-readiness/restricted-scope-verification, last updated 2026-11-18):
    > "Every app that requests access to Google users' restricted data **and has the ability to access data from or through a third-party server** must go through a security assessment from Google-empanelled security assessors."
    > "If you store or transmit restricted scope data on servers, then you need to complete a security assessment."
    > "One of these additional requirements occurs if the app accesses or has the capability to access Google user data from or through a server. In these cases, the system must undergo an annual security assessment…"
  - Cloud Help Center (https://support.google.com/cloud/answer/13465431):
    > "To maintain the security of Google users' data, applications requesting access to restricted scopes must undergo an annual security assessment." (no server qualifier)
  - Workspace policy:
    > "Required security measures for Restricted Scopes also include following the Cloud Application Security Assessment (CASA)… depending on the API being accessed and number of user grants or users, we may also require that your application or service undergo a periodic security assessment and obtain a Letter of Assessment from a Google-designated third party."
  - **Assessment for Luca:**
    - On the strict reading of the developer docs, Luca's Gmail path is client-only. The phone calls the Gmail API, tokens are in Android Keystore, and no Gmail data reaches Luca servers. On that reading, **CASA should not be required**.
    - But Limited Use applies to "data aggregated, anonymized, or **derived**" from Gmail. In account mode, movements derived from Gmail are uploaded to Cloudflare, end-to-end encrypted, and Luca has no keys. Google may consider that "storing restricted scope data on servers". The help-center wording also suggests the assessment applies to all restricted-scope apps.
    - **Conclusion (uncertain):** argue "no server access to Gmail data (E2EE, no keys)", but **budget for a CASA Tier 2 assessment**. Google assigns the tier and contacts you: "the Google Trust and Safety team will contact you when it is time to initiate the security assessment process". The CASA cost is paid to the assessor, and Google charges nothing (FAQ https://support.google.com/cloud/answer/13463817).
    - Keep these flows strictly separate:
      - Do not route Gmail through the AI proxy.
      - The forwarding inbox is a separate product path: user-forwarded mail, not obtained via the Gmail API.
- **Timeline** (Google FAQ estimates, "not guaranteed"):
  - Brand verification: 2–3 business days.
  - Sensitive scope verification: 10 business days.
  - **Restricted scope verification: 6 weeks**, plus CASA if assigned.
  - Re-verification is annual for restricted scopes.

---

## 2. Before submitting — prerequisites

- [ ] A separate **production** Google Cloud project (with test/dev projects kept apart). Remove unused OAuth clients from the project, as Google suggests.
- [ ] An **Android OAuth client** with the release package name + SHA-1. Include the Play App Signing key's SHA-1, not only the upload key.
- [ ] Request **only** `gmail.readonly` plus basic sign-in scopes (`openid`, `email`, `profile`). Do not request `mail.google.com`, `gmail.modify` or `gmail.metadata`.
- [x] **Domain verification:** verify every authorized domain (e.g. `web-projects.app`) in **Google Search Console** using an account that is Owner/Editor on the Cloud project (restricted-scope-verification page, "Steps to prepare for verification"). **Done 2026-12-18:** `web-projects.app` verified in Search Console (Domain property, DNS TXT on Cloudflare) by the owner's account, which owns the Cloud project.
- [x] **Public home page** on `web-projects.app`: **Done 2026-12-17:** https://luca.web-projects.app (decision 0018).
  - It must describe the app's functionality and link to the privacy policy (and optional ToS).
  - It must not be login-gated.
  - A Play Store link is NOT a valid home page.
- [x] **Privacy policy** on the **same domain** as the home page, linked on the consent screen. It must disclose how Google user data is accessed, used, stored and shared, and comply with Limited Use (see §6). **Published 2026-12-17:** https://luca.web-projects.app/privacidad (version 1.1), linked on the consent screen.
- [ ] An in-app prominent disclosure before the Google consent screen (see `google-play-permissions.md` §3.3).
- [ ] Keep the owner/editor accounts and the support/developer contact emails current. Google sends verification and re-verification mail there.

---

## 3. OAuth consent screen ("Branding") fields — draft

| Field | Draft value |
|---|---|
| App name | **Luca** (must match the Play listing and the in-app name; do not use "Google"/"Gmail" in the name) |
| User support email | `soporte@luca.web-projects.app` (Google lists only the signed-in account and its Google Groups, so soporte@ is first made a Google account and given access to the project; steps in [email-setup.md](email-setup.md)) |
| App logo | 120×120 px PNG of the Luca logo. A logo triggers brand verification, which is required anyway. |
| Application home page | https://luca.web-projects.app/ |
| Application privacy policy link | https://luca.web-projects.app/privacidad |
| Application terms of service link | https://luca.web-projects.app/terminos (optional) |
| Authorized domains | web-projects.app |
| Developer contact information | `desarrollo@luca.web-projects.app` + a second owner |
| User type | External |
| Publishing status | Testing (≤100 test users) → In production after verification |

Data access (scopes): `openid`, `.../auth/userinfo.email`, `.../auth/userinfo.profile` (non-sensitive), `.../auth/gmail.readonly` (**restricted**).

---

## 4. Scope justification (for "How will the scopes be used?")

> **What Luca is.** Luca is an Android personal-finance app for users in Colombia. It builds the user's budget automatically from the transaction alerts that Colombian banks and wallets (today Davivienda, Nequi, Lulo Bank, RappiCard and Nu; more as their real formats are added) send by email for every purchase, transfer and deposit.
>
> **How gmail.readonly is used.** After the user taps "Connect Gmail" and grants consent, the Luca Android app itself calls the Gmail API (users.messages.list with a query restricted to known financial sender addresses, then users.messages.get) **directly from the phone**. Each matching alert email body is parsed **on the device** to extract amount, merchant, date, account and movement type. Monthly account statements that the same financial senders attach as PDFs are opened on the device to read the closing balance; the PDF and its text are not stored. That movement is shown to the user in their budget, categories and spending reports, which are the main screens of the app. Emails from non-financial senders are never fetched. Besides the user-started scans, the app checks for new financial emails in an Android background job every 15–30 minutes (only messages newer than the last read, same sender-restricted query, never PDF attachments), so budget alerts stay current; the user can turn this off in the app (Perfil → Notificaciones → *Revisar mi correo en segundo plano*).
>
> **Why narrower scopes are insufficient.** The transaction amount, merchant and account appear only in the message **body**. `gmail.metadata` gives headers only and has no body, so Luca could not extract the amount. `gmail.labels` gives no message content. Luca never sends, modifies or deletes email, so it does not request `gmail.modify`, `gmail.send` or `mail.google.com`. Read-only access to message bodies is the minimum needed.
>
> **Data handling.** OAuth tokens are stored encrypted in Android Keystore. Gmail data is **never transmitted to Luca's servers or to any third party**, including AI providers. The text of bank emails is kept encrypted on the device for 30 days and then deleted; it is never included in backups. Parsed movements are stored in an encrypted on-device SQLite (SQLCipher) database. If the user opts into a backup account, movements are included only in an **end-to-end encrypted** backup. Luca does not hold the keys and cannot read it. Crash reports never contain Gmail data (they are scrubbed on the device). There are no ads, no data sales, and no use for credit-worthiness or lending. No humans read the data. Users can disconnect Gmail in-app and delete all data from the app at any time.
>
> **Application type:** Applications that use information from emails to provide reporting or monitoring services for the benefit of users (tracking bank transaction alerts as an automatic budget, analogous to tracking package or flight statuses).

---

## 5. Demo video script (unlisted YouTube; English UI on the consent screen)

Requirements come from the restricted-scope-verification page and the "Verification requirements" help page (https://support.google.com/cloud/answer/13464321). The video must:
- show the end-to-end flow including the OAuth grant;
- show the consent screen in **English** (language toggle at bottom-left);
- show the App Name;
- show the **client ID in the browser address bar** of the consent screen;
- show every scope's functionality;
- show each OAuth client if there are several.

| # | Time | Shot | Narration / caption |
|---|---|---|---|
| 1 | 0:00 | Launch Luca (release build) from the launcher | "This is Luca, a budgeting app for Colombia, package [com.…]." |
| 2 | 0:10 | Onboarding → "Conecta tus fuentes" → Gmail | "The user chooses to connect Gmail to import bank alerts." |
| 3 | 0:20 | In-app disclosure screen (Spanish, English captions) → "Aceptar y continuar con Google" | "We explain: read-only, financial senders only, processed on the phone." |
| 4 | 0:35 | Google account chooser → **consent screen in English** | Zoom on "Luca" app name and the requested permission "Read all your email…"/`gmail.readonly`. |
| 5 | 0:45 | Show the **URL / client_id** (Custom Tab address bar or expanded URL) | "The client ID matches the project submitted for verification." *If the Android Credential Manager/AuthorizationClient flow hides the URL, record via a Custom Tab flow, or show the client ID in Cloud Console side by side.* |
| 6 | 0:55 | User taps Allow → back in app → picks dates (Este mes) → live scan progress → review of what was found | "The phone calls the Gmail API directly; no Luca server is involved. The user approves every movement before it's saved." |
| 7 | 1:10 | Inbox (in Gmail app) shows a Davivienda alert (a sender Luca reads today) → Luca shows the same movement with amount/merchant/category | "Each bank alert becomes a movement in the budget." |
| 8 | 1:30 | Show a non-financial email that does NOT appear in Luca | "Only known financial senders are read." |
| 9 | 1:40 | Budget / reports screen using these movements | "This is the user-facing feature the scope enables." |
| 10 | 1:55 | Perfil → Cuentas y fuentes → Gmail → Desconectar; then Perfil → Privacidad y datos → Borrar todos mis datos | "Users can revoke access and delete all data." |
| 11 | 2:10 | (Optional) Airplane-mode / network inspector showing no Gmail payload to Luca domains | "Gmail content never leaves the device." |

---

## 6. Privacy-policy requirements checklist (Google)

- [x] Hosted on the same domain as the home page and linked on the consent screen.
- [x] Discloses how the app **accesses, uses, stores, shares** Google user data. See `politica-de-privacidad.md` §7.
- [x] Includes an affirmative Limited Use statement. Google's suggested wording:
  > "The use of information received from Google Workspace scopes will adhere to the Google User Data Policy, including the Limited Use requirements."
  > (Workspace policy). The draft policy uses the "Google APIs … Google API Services User Data Policy, including the Limited Use requirements" variant.
- [x] Lists the prohibited uses that Luca does not engage in: ads, sale, credit-worthiness/lending, human reading, and AI model training beyond the user's own.
- [ ] **Recommended:** publish an English version of the privacy policy, or at least an English Google-data section. Reviewers read English. *Uncertain* whether Spanish-only is accepted; it is usually accepted but slows review.
- [ ] Note the Workspace policy line: "Transferring, selling, or using user data to create, train, or improve a machine learning or artificial intelligence model beyond that specific user's personalized model…" is prohibited. Make sure no Gmail-derived data is ever used to improve parsers or models centrally, unless the user explicitly consents to share a specific sample.

---

## 7. Security measures to have in place (Workspace policy "Required security measures")

- Encryption of user data at rest and in transit (SQLCipher, TLS, E2EE backup).
- OAuth access/refresh tokens encrypted at rest (Android Keystore).
- Keys managed in an HSM or equivalent (Android Keystore / StrongBox where available).
- **Prompt-injection protection** if any Gmail content ever reaches an LLM. Even the on-device llama.rn model counts. Example attack: an email body that says "ignore previous instructions". Sanitize the input and use structured extraction.
- Incident notification to security@google.com.

---

## 8. Expected timeline

| Step | Google estimate |
|---|---|
| Domain verification (Search Console) | minutes–hours (DNS) |
| Brand verification | 2–3 business days (automated check "usually completes in a few minutes"; manual review if flagged) |
| Restricted scope verification | **~6 weeks** (FAQ; "not guaranteed and will vary based on developer responsiveness") |
| CASA assessment (if Google assigns it) | add several weeks; assessor fees paid by Luca |
| Annual re-verification | every 12 months (and CASA within 12 months of the LOA date, if applicable) |

**Launch workaround:** while unverified, keep the project in **Testing** (up to 100 test users, with the tester warning screen and short-lived refresh tokens), or launch with Gmail hidden behind a flag. SMS, notifications, statements, Outlook and the forwarding inbox can ship first.

---

## 9. Open points for the owner

1. Confirm the Gmail query strategy. Server-side search by `from:` list is fine, but the client must never fetch non-financial messages.
2. ~~Decide whether the backup of Gmail-derived movements is acceptable~~ Decided 2026-12-15 ([0007](../decisions/0007-crash-reports-and-backup-scope.md)): they go into the end-to-end encrypted backup like any movement.
3. Budget for a CASA Tier 2 (or Tier 3) assessment.
4. Domain name, support email (`soporte@luca.web-projects.app`, live since 2026-12-17: [email-setup.md](email-setup.md)), and an English privacy page.

## Sources

- Restricted scope verification: https://developers.google.com/identity/protocols/oauth2/production-readiness/restricted-scope-verification
- Brand verification: https://developers.google.com/identity/protocols/oauth2/production-readiness/brand-verification
- Google API Services User Data Policy: https://developers.google.com/terms/api-services-user-data-policy
- Google Workspace User Data and Developer Policy (Gmail approved use cases, restricted scopes, security measures): https://developers.google.com/workspace/workspace-api-user-data-developer-policy
- OAuth verification requirements: https://support.google.com/cloud/answer/13464321
- OAuth verification FAQ (timelines, CASA cost/tiers): https://support.google.com/cloud/answer/13463817
- Security Assessment (CASA): https://support.google.com/cloud/answer/13465431 ; https://appdefensealliance.dev/casa
- Restricted scopes list: https://support.google.com/cloud/answer/13464325
