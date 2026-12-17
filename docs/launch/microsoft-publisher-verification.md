# Microsoft Entra publisher verification + `Mail.Read` for personal Microsoft accounts — checklist

**Status:** DRAFT checklist. No accounts have been created and nothing has been submitted. Sources were checked on 2026-12-15.

---

## 1. Key findings

- **`Mail.Read` (delegated) works for personal Microsoft accounts** (Outlook.com/Hotmail/Live). Microsoft Graph permissions reference:
  > "The Mail.Read delegated permission is available for consent in personal Microsoft accounts." "AdminConsentRequired: No" (delegated). "Mail.Read is valid for both Microsoft accounts and work or school accounts."

  Source: https://learn.microsoft.com/en-us/graph/permissions-reference
- **Least privilege:** for `GET /me/messages`, Microsoft lists **`Mail.ReadBasic`** as least-privileged for personal accounts (https://learn.microsoft.com/en-us/graph/api/user-list-messages?view=graph-rest-1.0). `Mail.ReadBasic` excludes the message **body**, and the transaction amount is only in the body. So `Mail.Read` is justified. Write that justification down; no Microsoft review form asks for it, but keep it for the privacy policy and audits.
- **Publisher verification is free and needs no license, but it has hard prerequisites:**
  - a verified **Microsoft AI Cloud Partner Program (CPP, formerly MPN)** account (Partner Global Account);
  - an app registered with a **work/school (Entra) account**, not a personal MSA;
  - a **DNS-verified custom domain** that matches the CPP verification email domain;
  - MFA.

  Source: https://learn.microsoft.com/en-us/entra/identity-platform/publisher-verification-overview
- **Is it mandatory for Luca?** *Uncertain.* The documented hard block applies to **Entra work/school tenants**:
  > "Beginning November 2020, if risk-based step-up consent is enabled, users can't consent to most newly registered multitenant apps that aren't publisher verified… which request consent from users in tenants that aren't the tenant where the app is registered."

  For multitenant apps registered after 2020-11-30 that aren't verified, the consent prompt shows **"unverified"** (https://learn.microsoft.com/en-us/entra/identity-platform/howto-configure-publisher-domain). For **personal accounts only**, Microsoft doesn't document a hard block. However, a mail-read consent screen showing "unverified" will hurt trust and conversion.

  **Recommendation:** treat publisher verification as required for launch. Users with work/school accounts would be blocked anyway in many tenants.

---

## 2. Checklist

### A. Company and domain (owner)

- [ ] Colombian legal entity: none yet (the owner operates as a natural person, NIT [NIT]). CPP enrollment requires "authority to sign agreements on the organization's behalf and can produce legal documents during the verification process". Some countries also require a Registration ID; for Colombia, expect the NIT. *Verify in Partner Center.* Source: https://learn.microsoft.com/en-us/partner-center/enroll/mpn-create-a-partner-center-account
- [ ] Own the domain `web-projects.app` (the same one used for Google verification).
- [x] Set up a mailbox on that domain for CPP verification: `desarrollo@luca.web-projects.app` (Cloudflare Email Routing, live 2026-12-17; [email-setup.md](email-setup.md)). Microsoft rejects personal mail domains (gmail.com, outlook.com…) and `*.onmicrosoft.com` for this purpose.

### B. Microsoft Entra tenant (work account)

- [ ] Create a work account / Entra tenant. CPP enrollment says: "Don't use Personal Azure free or trial accounts, Azure Government tenants, Legacy EA-only constructs, or Microsoft Accounts (MSA, Hotmail, or Outlook.com)". "Create work account sets up a tenant, an organization billing account which serves as legal entity."
- [ ] Add `web-projects.app` as a **custom domain** in the tenant and verify it via a DNS TXT record.
- [ ] Turn on **MFA** for the admin user(s). Publisher verification requires "Microsoft Entra multifactor authentication".
- [ ] Give the user who will run verification **Application Administrator** or **Cloud Application Administrator** in Entra.
- [ ] Not supported: Azure AD B2C tenants and national clouds.

### C. AI Cloud Partner Program (Partner Center)

- [ ] Enroll in the **Microsoft AI Cloud Partner Program** as a Global admin of the tenant above: Partner Center → join → "Partner". Accept the agreement.
- [ ] Complete **verification** (legal entity + email). Track it in Partner Center → Account settings → Legal info. "Enrollment is Active only once vetting is Authorized."
- [ ] Note the **Partner One ID of the Partner Global Account (PGA)**. Not a *location* ID: "location Partner One IDs aren't supported for the publisher verification process."
- [ ] Give the verifying user **CPP Partner Admin** or **Account Admin** in Partner Center.
- [ ] The **CPP verification email domain** must match the app's publisher domain or a DNS-verified domain in the tenant.
- [ ] Timing: *uncertain*. Microsoft doesn't give an SLA for CPP vetting. In practice it takes from days to a few weeks, and longer if documents are requested.

### D. App registration (Entra admin center → App registrations)

- [ ] Register "Luca" **while signed in with the work account** in the tenant above ("Apps that are registered by using a Microsoft account can't be publisher verified").
- [ ] **Supported account types:**
  - Option 1: "Accounts in any organizational directory and personal Microsoft accounts" — multitenant + MSA. This is the scenario publisher verification is designed for.
  - Option 2: "Personal Microsoft accounts only".
  - *Uncertain* whether verification/badge behaves identically for personal-only registrations. Microsoft says publisher verification is "primarily for developers who build multitenant apps".
  - **Recommendation:** use option 1 unless you want to exclude work accounts.
- [ ] **Platform:** Android. Redirect URI `msauth://[PACKAGE_NAME]/[BASE64_URL_ENCODED_SIGNATURE_HASH]`, using the **Play App Signing** certificate hash. Public client, MSAL Android, with no client secret, since the app runs on the phone.
- [ ] **API permissions** (delegated): `openid`, `profile`, `email`, `offline_access`, `User.Read`, `Mail.Read`. Do **not** add `Mail.ReadWrite`, `Mail.Send` or any application permissions.
- [ ] **Branding & properties:**
  - Name "Luca", logo.
  - Home page URL `https://luca.web-projects.app`.
  - Terms of service URL `https://luca.web-projects.app/terminos`.
  - **Privacy statement URL** `https://luca.web-projects.app/privacidad`.
  - **Publisher domain** = `web-projects.app` (not `*.onmicrosoft.com`). See https://learn.microsoft.com/en-us/entra/identity-platform/howto-configure-publisher-domain
- [ ] Accept the **Microsoft identity platform for developers Terms of Use**.

### E. Run publisher verification

Source: https://learn.microsoft.com/en-us/entra/identity-platform/mark-app-as-publisher-verified

- [ ] Sign in with MFA as the user who holds both roles.
- [ ] App registrations → Luca → **Branding & properties** → **Add Partner ID to verify publisher** → enter the PGA Partner One ID → **Verify and save**.
- [ ] Confirm the **blue verified badge** next to the publisher display name.
- [ ] Test the consent prompt with a personal Outlook.com account. Use `prompt=consent` **only in testing**.
- [ ] If it fails, see https://learn.microsoft.com/en-us/entra/identity-platform/troubleshoot-publisher-verification. Common causes: wrong (location) Partner ID, roles, MFA, a domain mismatch.

### F. Same privacy and handling commitments as Gmail

- [ ] The in-app disclosure before MSAL sign-in should match the Gmail one (`google-play-permissions.md` §3.3, with "continuar con Microsoft").
- [ ] Processing is on device. Tokens go in Android Keystore (MSAL token cache encrypted). Only known financial senders are fetched (`$filter` on `from/emailAddress/address`). There is no server access.
- [ ] Privacy policy §7 covers Microsoft data. Add the Microsoft consent-revocation URL once verified. The draft has `https://account.live.com/consent/Manage` marked [VERIFICAR].

### G. Not required (for awareness)

- **Microsoft 365 App Compliance / Publisher Attestation / App Certification:** optional. Microsoft calls them "complementary programs". Publisher verification is "the first step".
- There are no fees: "Microsoft doesn't charge developers for publisher verification. No license is required."
- There is no Google-style restricted-scope review or security assessment for `Mail.Read` on personal accounts in the docs consulted. *Uncertain:* Microsoft may change consent policies for consumer accounts. Re-check before launch.

---

## 3. Open points for the owner

1. Company legal documents and NIT ready for CPP vetting. Who signs the CPP agreement?
2. Domain + a domain mailbox. Must be the same domain as the Google OAuth verification and the privacy policy.
3. Decide the account types: work + personal, or personal only.
4. Play App Signing certificate hash for the MSAL redirect URI.

## Sources

- Publisher verification overview: https://learn.microsoft.com/en-us/entra/identity-platform/publisher-verification-overview
- Mark an app as publisher verified: https://learn.microsoft.com/en-us/entra/identity-platform/mark-app-as-publisher-verified
- Troubleshoot publisher verification: https://learn.microsoft.com/en-us/entra/identity-platform/troubleshoot-publisher-verification
- Configure publisher domain: https://learn.microsoft.com/en-us/entra/identity-platform/howto-configure-publisher-domain
- CPP enrollment: https://learn.microsoft.com/en-us/partner-center/enroll/mpn-create-a-partner-center-account
- Graph permissions reference (Mail.Read): https://learn.microsoft.com/en-us/graph/permissions-reference
- List messages (least-privileged permissions): https://learn.microsoft.com/en-us/graph/api/user-list-messages?view=graph-rest-1.0
- User consent settings (verified-publisher consent policy): https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/configure-user-consent
