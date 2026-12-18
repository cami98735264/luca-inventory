# Luca — Product Description

> **Every peso, accounted for.**

## One-liner

Luca is a Colombian personal finance app that automatically tracks every peso you spend or receive across your banks, neobanks and digital wallets — without manual entry and without ever asking for your banking passwords. When something slips through, you just tell Luca what happened, by voice or text, and it turns that into records. Detailed charts then show exactly how your money moves over time.

### Tagline options

- *Luca. Every peso, accounted for.*
- *Your money, all in one place — without lifting a finger.*
- *Know where your money goes.*

## The problem

Colombians rarely keep their money in one place. Your salary lands in **Bancolombia**, you pay lunch with **Nequi**, save in **Lulo Bank**, split bills through **Daviplata** and pay rent from **AV Villas**. Every app shows only its own slice, so nobody sees the full picture — and by the end of the month, the question is always the same: *where did my money go?*

## The solution

Luca puts the picture together. It reads the transaction alerts your financial apps **already send you** — emails, SMS and push notifications — and turns them into one clear timeline of your money: what came in, what went out, where, when and through which account.

No typing expenses. No linking bank credentials. No uploading statements. You connect the email where your banks send alerts, grant the permissions you're comfortable with, and Luca keeps working in the background.

From there, Luca:

- **Categorizes** every transaction into a short Colombian list (Mercado, Comida fuera, Domicilios, Transporte, Vivienda, Servicios…; [decision 0002](../decisions/0002-default-categories.md)) and learns from your corrections.
- **Tracks credit cards properly**: purchases count as spending the day you make them, paying the card from another account (RappiCard from Lulo, for example) never counts again, and Inicio shows what you owe and when to pay ([decision 0003](../decisions/0003-credit-cards.md)).
- **Keeps track of loans between people** ("le presté 50 lucas a mi hermano") without counting them as spending, and suggests matching repayments ([decision 0001](../decisions/0001-loans-between-people.md)).
- **Spots patterns**: your favourite places to spend, subscriptions you forgot about, the weeks your money runs low.
- **Shows the real balance** across all your accounts at once.
- **Listens when you talk**: describe a movement by voice or text (_"pagué 25 mil de almuerzo con Nequi"_) and Luca records it for you.
- **Shows the details** with advanced charts and precise statistics about your money over time.
- **Helps you plan** with budgets, savings goals and gentle alerts before you overspend.

Luca is built for how money moves in Colombia: transfers between people, Bre-B key payments, PSE payments, QR payments at the corner shop, and the local alert format of every bank.

## How it works

1. **Email** — Luca connects to Gmail and/or Outlook (one Google account, one or more Microsoft accounts; decision 0006 addendum *Several mailboxes*) with read-only access and only reads messages from known financial senders. Everything else is ignored.
2. **SMS (Android)** — Luca reads transaction texts from banks and wallets that alert by SMS.
3. **Push notifications (Android)** — Luca captures alerts from apps like Nequi or Daviplata the moment they arrive.
4. **Smart parsing** — each alert becomes a structured record: amount, merchant, account, type and date. Luca removes duplicates when the same transaction arrives by both email and SMS, and matches transfers between your own accounts so they aren't counted as spending.
5. **Tell Luca (voice or text)** — for cash and anything without an alert, describe what you did in your own words and Luca turns it into records (see below).
6. **Statement import** — upload a bank statement to fill older gaps.
7. **First scan you can see and approve** — when you connect your email, you choose which dates to read (this month by default), watch each source being read live, and approve every movement found before it's saved: all selected, easy to edit, leave out or complete ([0006](../decisions/0006-scan-flow.md)).
8. **Real balances** — alerts say what moves, not how much you have, so Luca asks your balance once per account (or reads it from your bank statements, [0008](../decisions/0008-statements-in-the-scan.md)) and never invents one ([0005](../decisions/0005-balances-and-review.md)).
9. **Your accounts, your way** — every account Luca detects can be renamed, merged with a duplicate or stopped following, and Luca won't bring it back from the next alert ([0009](../decisions/0009-organizing-detected-accounts.md)).

## Tell Luca: record movements by voice or text

Not every peso leaves an alert. Cash, a loan between friends, or a payment from an app Luca can't read yet would otherwise need a form. Instead, you just tell Luca.

**How it feels**

1. Tap the microphone and speak, or type a message.
   > _"Ayer pagué 25 mil de almuerzo con Nequi y le presté 50 lucas a mi hermano en efectivo."_
2. Luca understands it and shows the records it built: amount, type (income, expense, transfer or loan), category, account and date. One message can contain several movements.
3. You check them, fix anything with a tap, and confirm. **Nothing is saved without your confirmation.**

**What Luca understands**

- Everyday Colombian Spanish and slang: _"luca"_ / _"lucas"_ (thousands of pesos), _"un palo"_ (a million), _"mil quinientos"_, _"la mitad"_.
- Relative dates: _"ayer"_, _"el viernes"_, _"anteayer en la noche"_.
- Account and wallet names you already use: Nequi, Daviplata, Bancolombia, efectivo…
- Several movements in one message, and corrections (_"no, eran 30 mil"_).

When something is unclear (a missing amount or account), Luca asks one short question instead of guessing.

**Choose your AI: simple by default, flexible for experts**

Typed text is first read by **Luca's own reader** on the phone: rule-based, no AI, offline and free ([decision 0011](../decisions/0011-luca-reader-without-ai.md)). An AI model is an optional improvement for what the reader can't finish (and, later, for voice), and the user decides which one. Luca guides each option step by step, in plain language, so non-technical users never have to know what an "API key" is unless they want to.

| Option | Who it's for | How it works |
| --- | --- | --- |
| **On your phone (local)** | Anyone who wants maximum privacy | A small AI model is downloaded once and runs on the device. Voice and text never leave the phone. Works offline. |
| **Free AI services** | Anyone who wants it to "just work" | Luca walks the user through connecting a free AI option, with a guided setup and clear explanation of what is sent. |
| **Your own key / model** | Technical users | Bring your own API key and choose provider and model (including self-hosted, OpenAI-compatible endpoints). Keys are stored encrypted on the device. |

Principles for this feature:

- **Guided, never technical by default.** The setup wizard recommends an option based on the user's phone and preferences; advanced settings stay one tap away for those who want them.
- **Transparent.** Before using any cloud option, Luca says clearly which provider will receive the text or audio and what is sent.
- **Always reviewable.** AI output is a draft. The user confirms or edits every record, and those corrections help Luca categorize better.
- **Graceful fallback.** With no AI configured, Luca's reader still understands typed text; the user can always add a movement with a simple form.

## Charts and statistics

Luca doesn't stop at a list of transactions. A full set of **advanced, detailed charts** gives users precise statistics about their finances and how they change over time:

- **Cash flow over time**: income vs. expenses by day, week, month or year, with the net result.
- **Spending by category**, and how each category changes month to month.
- **Balance history** per account and in total, across all connected banks and wallets.
- **Merchants and places**: where the money goes most often and in the largest amounts.
- **Subscriptions and recurring payments**: what repeats, how much it costs per month and per year.
- **Budgets and goals**: progress, pace and projections ("at this rate, you'll reach your goal in March").
- **Comparisons**: this month vs. last month, or the same month last year.
- **Precise statistics**: totals, averages, medians, highest/lowest, percentage changes and trends.

Every chart can be filtered by date range, account, category and movement type, and tapping any point goes straight to the movements behind it. Charts follow the same rules as the rest of the app: easy to read at a glance, detailed when you dig in, and never alarming.

## Accounts: with an account or fully offline

On first launch, users choose how to use Luca:

| | **With an account** | **Without an account (offline mode)** |
| --- | --- | --- |
| Sign-in | OAuth with a supported provider: Google, Apple or Microsoft (more can be added). No Luca password. | None |
| Where data lives | On the phone, plus an end-to-end encrypted backup in Luca's cloud | **Only on the phone**. Nothing is uploaded to Luca |
| Other devices | Sign in on a new phone or another device and everything is restored | Not possible: data can't be transferred and there is no login elsewhere |
| If the phone is lost or the app is deleted | Restore from the backup | **Data is lost** |
| Features | Everything | Everything that runs on the phone: email/SMS/notification reading, voice with the local AI (or the user's own key / a cloud AI if they consent), charts |
| Later | Sign out, delete account | Upgrade at any time: "Respaldar con una cuenta" uploads an encrypted copy of local data |

Offline mode is a first-class choice, not a degraded one, and the app is honest about its trade-off: before continuing, users must explicitly confirm that their data will exist only on that phone. Connecting an email inbox still works offline: the mail provider's read-only authorisation is stored on the device and alerts are read from the phone.

## Privacy promise

Trust is the whole product, so it is part of the identity from day one:

- Luca **never** asks for bank usernames, passwords or tokens.
- Access is **read-only** — Luca can't move your money.
- It reads **financial alerts only**, never personal emails or chats.
- Data is encrypted and handled under Colombia's data protection law (**Ley 1581 de 2012**).
- You can disconnect any source and **delete all your data** at any time.
- **Voice and text messages** are processed on the device with the local model whenever it's selected. With a cloud AI option, Luca tells the user which provider receives the content before anything is sent, and never sends it without consent.
- **Your own API keys** stay encrypted on your device.
- **Offline mode** keeps every record on the phone only; with an account, backups are end-to-end encrypted so Luca can't read them.
- You can **download all your data** (Excel or CSV) at any time.

## Who it's for

- Young professionals and students juggling three to five money apps.
- Freelancers paid through several channels who need to separate income from spending.
- Anyone who has ever asked *"where did my money go this month?"*

## Brand personality

Luca feels like a smart, calm friend who's good with money:

- **Never preachy** and never guilt-tripping.
- **Clear** rather than corporate.
- **Colombian** in tone and context.

Example message:

> *"This week you spent $180.000 on food delivery. Want to set a limit?"*

## Open considerations

Constraints to resolve early in the product roadmap:

Decided on 2026-12-14 ([decision log](../decisions/README.md)): loans are their own type (0001), the default category list (0002), credit cards (0003), the local-first architecture and stack (A1), end-to-end backup keys with a recovery code (A2) and **Android first** (A3).

- **iOS limits** (iPhone comes after the Android launch) — iPhones don't let apps read SMS or other apps' notifications. On iOS, Luca works through email first, then statement import, then bank SMS via an Apple Shortcuts automation (needs a spike). Researched and designed: [alert-access.md](alert-access.md#5-iphone-email-first-then-shortcuts-and-import).
- **Google Play policy** — SMS access is restricted; "SMS-based money management" is a listed exception, subject to review. The app works without SMS if it's refused. See [alert-access.md](alert-access.md#3-android-sms-plan-for-play-review).
- **Gmail access** — reading mail needs Google's restricted-scope verification; Luca reads Gmail only on the phone, which is the best case against the annual security assessment (CASA), but Google's pages disagree on when CASA applies, so it is budgeted ([draft](../launch/gmail-oauth-verification.md)). Other providers use IMAP from the phone or forwarding (account only). See [alert-access.md](alert-access.md#1-gmail-keep-mail-on-the-phone).
- **On-device AI** — local models must be small enough for mid-range Android phones common in Colombia; download size, battery use and accuracy (speech recognition for Colombian accents and slang) need testing.
- **Free AI options** — free tiers change limits and terms often; Luca needs a way to update the recommended options without an app release, and the onboarding must explain them honestly.
- **Cloud AI and data law** — sending financial details to a third-party model counts as data transfer under Ley 1581; consent screens and the privacy policy must cover it.
- **Changing alert formats** — banks change their alert templates. The parser needs a fallback (e.g. AI-based extraction for unknown formats) and easy corrections from users.
