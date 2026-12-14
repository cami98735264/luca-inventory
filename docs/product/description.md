# Luca — Product Description

> **Every peso, accounted for.**

## One-liner

Luca is a Colombian personal finance app that automatically tracks every peso you spend or receive across your banks, neobanks and digital wallets — without manual entry and without ever asking for your banking passwords.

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

- **Categorizes** every transaction (food, transport, subscriptions, transfers, savings) and learns from your corrections.
- **Spots patterns**: your favourite places to spend, subscriptions you forgot about, the weeks your money runs low.
- **Shows the real balance** across all your accounts at once.
- **Helps you plan** with budgets, savings goals and gentle alerts before you overspend.

Luca is built for how money moves in Colombia: transfers between people, Bre-B key payments, PSE payments, QR payments at the corner shop, and the local alert format of every bank.

## How it works

1. **Email** — Luca connects to Gmail or Outlook with read-only access and only reads messages from known financial senders. Everything else is ignored.
2. **SMS (Android)** — Luca reads transaction texts from banks and wallets that alert by SMS.
3. **Push notifications (Android)** — Luca captures alerts from apps like Nequi or Daviplata the moment they arrive.
4. **Smart parsing** — each alert becomes a structured record: amount, merchant, account, type and date. Luca removes duplicates when the same transaction arrives by both email and SMS, and matches transfers between your own accounts so they aren't counted as spending.
5. **Manual and import options** — add cash expenses or upload a bank statement to fill any gaps.

## Privacy promise

Trust is the whole product, so it is part of the identity from day one:

- Luca **never** asks for bank usernames, passwords or tokens.
- Access is **read-only** — Luca can't move your money.
- It reads **financial alerts only**, never personal emails or chats.
- Data is encrypted and handled under Colombia's data protection law (**Ley 1581 de 2012**).
- You can disconnect any source and **delete all your data** at any time.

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

- **iOS limits** — iPhones don't let apps read SMS or other apps' notifications. On iOS, Luca works mainly through email (plus statement imports), so the email pipeline must be very strong.
- **Google Play policy** — SMS access is restricted; apps that manage money from SMS can qualify for an exception, but the review process must be planned for.
- **Gmail access** — reading users' mail requires Google's verification and an annual security assessment (CASA). Start early, or begin with users forwarding alerts to a Luca email address.
- **Changing alert formats** — banks change their alert templates. The parser needs a fallback (e.g. AI-based extraction for unknown formats) and easy corrections from users.
