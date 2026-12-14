# Third-party brand assets

> Official logos of other companies (sign-in providers, mail services, banks and wallets, AI providers) used **only in Luca's design mockups** (`screens/`). Every file here was downloaded from the owner's official resources or from a public logo library. None of them was drawn, traced or recoloured for Luca. These marks are trademarks of their owners; Luca claims no rights over them.

## Rules

- **Never draw, retype or recolour a third-party logo.** If a mark is needed and missing, download it from an official source, add it here, and record it in the table below.
- Files are kept **unmodified**. Any cropping or sizing happens in CSS (e.g. `.gmark` in `screens/_kit/kit.css` shows only the G of Google's official icon button).
- **Before shipping the real app**, re-check each provider's current brand guidelines:
  - Sign-in buttons: [Google Identity branding](https://developers.google.com/identity/branding-guidelines), [Sign in with Apple HIG](https://developer.apple.com/design/human-interface-guidelines/sign-in-with-apple), [Microsoft identity branding](https://learn.microsoft.com/en-us/entra/identity-platform/howto-add-branding-in-apps).
  - Bank and wallet logos: written permission or partner guidelines from each institution before any public or production use.

## Sources (retrieved 2026-12-14)

| File | Brand | Source | Notes |
| --- | --- | --- | --- |
| `sign-in/google-signin-icon-light-square.svg` | Google | Google Identity "Sign in with Google" branding assets, [`signin-assets.zip`](https://developers.google.com/static/identity/images/signin-assets.zip) → `Android + Web/SVG/Light/…Show text=No, Shape=Square…svg` | Official icon-only button; mockups crop it to the G with CSS |
| `sign-in/apple-logo-only-black-on-light@3x.png` | Apple | Apple's official button service, logo-only asset: `https://appleid.cdn-apple.com/appleid/button/logo?height=44&width=44&color=white&border=false&scale=3` | Used inside the shared white-with-outline sign-in button, as Apple's guidelines allow for custom buttons. It replaced the full-button image, whose text was bigger than Google's and Microsoft's |
| `sign-in/microsoft-symbol.svg` | Microsoft | Microsoft identity platform branding guidelines, [`ms-symbollockup_mssymbol_19.svg`](https://learn.microsoft.com/en-us/entra/identity-platform/media/howto-add-branding-in-apps/ms-symbollockup_mssymbol_19.svg) | Official Microsoft symbol for sign-in buttons |
| `mail/gmail.svg` | Gmail (Google) | Wikimedia Commons, [File:Gmail icon (2020).svg](https://commons.wikimedia.org/wiki/File:Gmail_icon_(2020).svg) | Public domain (simple geometry); trademark of Google |
| `mail/outlook.svg` | Outlook (Microsoft) | Wikimedia Commons, [File:Microsoft Outlook Icon (2025–present).svg](https://commons.wikimedia.org/wiki/File:Microsoft_Outlook_Icon_(2025%E2%80%93present).svg) | Public domain per Commons; trademark of Microsoft |
| `banks/nequi.png` | Nequi | Official app icon on Google Play, [`com.nequi.MobileApp`](https://play.google.com/store/apps/details?id=com.nequi.MobileApp) (published by Nequi S.A.), 512 px | |
| `banks/bancolombia.png` | Bancolombia | Official app icon on Google Play, [`co.com.bancolombia.personas.superapp`](https://play.google.com/store/apps/details?id=co.com.bancolombia.personas.superapp) ("Mi Bancolombia"), 512 px | |
| `banks/daviplata.png` | DaviPlata | Official app icon on Google Play, [`com.davivienda.daviplataapp`](https://play.google.com/store/apps/details?id=com.davivienda.daviplataapp) (published by Banco Davivienda S.A.), 512 px | |
| `banks/av-villas.png` | Banco AV Villas | Official app icon on Google Play, [`com.grupoavalav1.bancamovil`](https://play.google.com/store/apps/details?id=com.grupoavalav1.bancamovil) (published by Banco AV Villas), 512 px | |
| `banks/lulo-bank.png` | Lulo Bank | Official app icon on Google Play, [`co.com.lulobank.production`](https://play.google.com/store/apps/details?id=co.com.lulobank.production) (published by Lulo Bank S.A.), 512 px | |
| `ai-providers/openrouter.svg` | OpenRouter | [Simple Icons](https://simpleicons.org/) 16.41.0 (`simple-icons` on npm, CC0-1.0 library), `icons/openrouter.svg` | Monochrome brand glyph |

App icons are used for banks and wallets because they are the square marks each institution publishes itself, and they read well at the 22–40 px sizes used in lists and the balance card.
## Missing official files (neutral icon in use)

| Mark | Where it's needed | Status |
| --- | --- | --- |
| RappiCard | `02-inicio/tarjeta`, Cuentas y fuentes, Movimientos (card payment) | Not downloaded yet: rappicard.co blocks automated access, and the card has no separate Google Play app. The mockups use Lucide `credit-card`. Add the issuer's official file here, then replace the icon. |
