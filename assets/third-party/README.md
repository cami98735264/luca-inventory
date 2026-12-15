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
| `sign-in/google-signin-icon-light-square.png`, `@2x`, `@3x`, `@4x` | Google | Same official pack, [`signin-assets.zip`](https://developers.google.com/static/identity/images/signin-assets.zip) → `Android + Web/PNG @1x…@4x/Light/Theme=Light, Show text=No, Shape=Square, Platform=Android+Web*.png` (40–160 px) | PNG version of the same icon for the app: the SVG uses an alpha mask that react-native-svg doesn't render. Cropped to the G in code, like the SVG in the mockups |
| `sign-in/apple-logo-only-black-on-light@3x.png` | Apple | Apple's official button service, logo-only asset: `https://appleid.cdn-apple.com/appleid/button/logo?height=44&width=44&color=white&border=false&scale=3` | Used inside the shared white-with-outline sign-in button, as Apple's guidelines allow for custom buttons. It replaced the full-button image, whose text was bigger than Google's and Microsoft's |
| `sign-in/microsoft-symbol.svg` | Microsoft | Microsoft identity platform branding guidelines, [`ms-symbollockup_mssymbol_19.svg`](https://learn.microsoft.com/en-us/entra/identity-platform/media/howto-add-branding-in-apps/ms-symbollockup_mssymbol_19.svg) | Official Microsoft symbol for sign-in buttons |
| `mail/gmail.svg` | Gmail (Google) | Wikimedia Commons, [File:Gmail icon (2020).svg](https://commons.wikimedia.org/wiki/File:Gmail_icon_(2020).svg) | Public domain (simple geometry); trademark of Google |
| `mail/outlook.svg` | Outlook (Microsoft) | Wikimedia Commons, [File:Microsoft Outlook Icon (2025–present).svg](https://commons.wikimedia.org/wiki/File:Microsoft_Outlook_Icon_(2025%E2%80%93present).svg) | Public domain per Commons; trademark of Microsoft |
| `banks/nequi.png` | Nequi | Official app icon on Google Play, [`com.nequi.MobileApp`](https://play.google.com/store/apps/details?id=com.nequi.MobileApp) (published by Nequi S.A.), 512 px | |
| `banks/bancolombia.png` | Bancolombia | Official app icon on Google Play, [`co.com.bancolombia.personas.superapp`](https://play.google.com/store/apps/details?id=co.com.bancolombia.personas.superapp) ("Mi Bancolombia"), 512 px | |
| `banks/daviplata.png` | DaviPlata | Official app icon on Google Play, [`com.davivienda.daviplataapp`](https://play.google.com/store/apps/details?id=com.davivienda.daviplataapp) (published by Banco Davivienda S.A.), 512 px | |
| `banks/davivienda.png` | Davivienda | Official app icon on Google Play, [`com.davivienda.daviviendaapp`](https://play.google.com/store/apps/details?id=com.davivienda.daviviendaapp) (published by Banco Davivienda S.A.), 512 px | Added 2026-12-15 (statements, decision 0008) |
| `banks/nu.png` | Nu | Official app icon on Google Play, [`com.nu.production`](https://play.google.com/store/apps/details?id=com.nu.production) (published by Nu; listed as "Nu Colombia" in Colombia), 512 px | Added 2026-12-15 |
| `banks/global66.png` | Global66 | Official app icon on Google Play, [`com.global66.cards`](https://play.google.com/store/apps/details?id=com.global66.cards) (published by Global66), 512 px, transparent rounded corners as published | Added 2026-12-15 |
| `banks/rappipay.png` | RappiCuenta / RappiPay | Official Rappi app icon on Google Play, [`com.grability.rappi`](https://play.google.com/store/apps/details?id=com.grability.rappi) (published by Rappi, Inc). RappiPay has no app of its own: rappipay.co says it lives inside the Rappi app, so this is the general Rappi icon, 512 px | Added 2026-12-15 |
| `banks/av-villas.jpg` | Banco AV Villas | Official app icon on Google Play, [`com.grupoavalav1.bancamovil`](https://play.google.com/store/apps/details?id=com.grupoavalav1.bancamovil) (published by Banco AV Villas), 512 px | Google Play serves this icon as JPEG; the file keeps its original bytes with the matching `.jpg` extension (Android builds reject a JPEG named `.png`) |
| `banks/lulo-bank.png` | Lulo Bank | Official app icon on Google Play, [`co.com.lulobank.production`](https://play.google.com/store/apps/details?id=co.com.lulobank.production) (published by Lulo Bank S.A.), 512 px | |
| `banks/rappicard.png` | RappiCard (Colombia) | Official site icon uploaded by rappicard.co (WordPress media library), fetched byte-for-byte from its origin server: `https://origin.rappicard.co/wp-content/uploads/2025/10/favicon-rappicard.png` (public URL `https://rappicard.co/wp-content/uploads/2025/10/favicon-rappicard.png`), 512 px, sha256 `1d090dc8…58b5` | rappicard.co blocks automated access through CloudFront, so the origin host was used. RappiCard has no separate app in Colombia (it's managed inside Rappi), so this is used instead of an app icon |
| `ai-providers/openrouter.svg` | OpenRouter | [Simple Icons](https://simpleicons.org/) 16.41.0 (`simple-icons` on npm, CC0-1.0 library), `icons/openrouter.svg` | Monochrome brand glyph |

App icons are used for banks and wallets because they are the square marks each institution publishes itself, and they read well at the 22–40 px sizes used in lists and the balance card.
