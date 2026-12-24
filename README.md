# ShiftSwap Board — Papan Tukar Syif

A bilingual (Bahasa Melayu / English) shift-swap and leave-coverage board for
Malaysian small and medium enterprises (SMEs) — cafés, retail outlets, clinics,
and small warehouses where rosters still live in WhatsApp group chats.

Built for the **AWS Amplify Your Ideas** hackathon
(category: `#workplace-efficiency`, deadline 15 January 2027, 11:59 PM PST).
Original, previously unpublished work.

**Live demo:** _[PLACEHOLDER — Amplify URL after deployment]_
**Repository:** _[PLACEHOLDER — GitHub URL after publishing]_

> Guest demo: no sign-up needed. All people, shifts, and the demo business
> ("Kopi & Roti Café — Shah Alam") are synthetic. Changes persist only in the
> visitor's browser (`localStorage`).

## The problem

In a typical Malaysian SME, finding shift cover means broadcasting into a
WhatsApp group, scrolling through replies, and hoping the manager saw the
final arrangement. Requests get buried, two people volunteer for the same
shift, nobody volunteers for the urgent one, and there is no single record of
who is actually working. Enterprise rostering suites solve this but are priced
and designed for large chains, and rarely speak Bahasa Melayu first.

ShiftSwap Board gives a small team one shared board:

1. **Post** — an employee posts a shift they cannot work, with date, time,
   location, and reason. Urgent shifts (within 48 hours) are highlighted.
2. **Offer** — teammates offer to cover outright, or request a swap.
3. **Approve** — the manager sees a single approval queue and approves or
   declines; the board and coverage stats update immediately for everyone.

## Features (v1, this repo)

- Shift board with search, department and status filters
- Coverage dashboard: shifts this week, still needing cover, pending
  approvals, coverage rate
- Offer-to-cover and request-swap flows, with duplicate-request and
  own-shift guards
- Manager approval queue (approve/decline; competing pending requests for a
  resolved shift are closed automatically)
- Post-a-shift form with urgent flag
- Full BM/EN interface toggle, persisted per browser; dates localised
  (`ms-MY` / `en-MY`)
- "Acting as" demo user switcher so judges can try employee and manager
  flows without an account
- CSV export of the board for payroll/roster records
- Mobile-first responsive layout, no external requests, zero dependencies
- Demo reset button restoring the synthetic seed data

## Architecture

```
Browser (mobile-first static app)
  index.html · styles.css · app.js      <- this repo, zero dependencies
        |
        |  v1: localStorage (guest demo, per-browser)
        v
AWS Amplify Hosting (free tier)          <- deploy target, amplify.yml included

Planned backend (Amplify Gen 2, after AWS account setup):
  Amplify Auth (Cognito)   -> real staff/manager sign-in; guest demo group kept
  Amplify Data             -> Shift + SwapRequest models (AppSync + DynamoDB)
                              owner rules for employees, group rule for managers
  Amplify Functions        -> approval notifications via SES / SNS (WhatsApp
                              Business API as a later channel)
```

The v1 state shape in `app.js` (`shifts[]`, `requests[]`) deliberately mirrors
the planned Amplify Data models, so moving from `localStorage` to the Data API
is a storage-layer swap, not a rewrite. The "acting as" picker is replaced by
the signed-in user's identity and group claims.

## Run locally

No build step, no dependencies:

```bash
cd amplify-project
python3 -m http.server 8000
# open http://localhost:8000
```

Or simply open `index.html` in a browser.

## Deploy on AWS Amplify (once the AWS account is ready)

1. Create the AWS account, enable MFA, and set billing alerts (e.g. US$1 and
   US$5) before creating any resources. Stay on free-tier services only.
2. Push this folder to a public GitHub repository (include this README).
3. In the Amplify console: **Create new app → Host web app → GitHub**,
   select the repository and branch. Amplify detects `amplify.yml`
   (static site, no build commands).
4. Deploy, then verify the public `*.amplifyapp.com` URL in a private
   browser window: board loads, BM/EN toggle works, guest flow needs no
   sign-in, and the synthetic-data banner is visible.
5. Keep the app deployed and publicly accessible through judging.
6. Optional backend step: `npm create amplify@latest`, add Auth + Data
   resources as sketched in `amplify.yml`, and swap the storage layer in
   `app.js`. Re-test the guest demo after every backend change.

## Free-tier cost table

Estimates for a hackathon demo / single small SME. Verify current AWS pricing
and free-tier terms in the console before deploying; do not enable paid
services without checking the bill impact.

| Service | Use | Expected demo usage | Free-tier cover | Est. cost |
|---|---|---|---|---|
| Amplify Hosting | Static frontend + CDN | <1 GB transfer/month | Amplify free tier (build minutes + hosting) | US$0 |
| Amplify Auth (Cognito) | Staff/manager sign-in (planned) | <50 users | First 50,000 MAU free (standard tier terms apply) | US$0 |
| Amplify Data (AppSync + DynamoDB) | Shift / SwapRequest records (planned) | Thousands of requests/month | DynamoDB + AppSync free tiers | US$0 |
| SES / SNS | Approval notifications (planned) | Hundreds of messages/month | SES/SNS free allowances | ~US$0 |
| **Total** | | | | **US$0/month at demo scale** |

Cost controls: billing alerts at US$1/US$5, no paid add-ons, teardown plan
after judging if the project is not continued.

## AWS Agent Toolkit — Amplify skill usage notes

_[TO BE COMPLETED WITH REAL PROOF DURING DEPLOYMENT — do not fabricate.]_

- [ ] Install the AWS Agent Toolkit and the Amplify skill; record date,
      version, and environment: _[placeholder]_
- [ ] Screenshot/log of the Amplify skill being invoked: _[placeholder]_
- [ ] What the skill generated or changed (e.g. backend resources, deploy
      config): _[placeholder]_
- [ ] Link to proof artifacts included in the hackathon submission:
      _[placeholder]_

## Roadmap

- Amplify Auth + Data backend with manager/employee authorization
- WhatsApp/email notifications on new requests and approvals
- Recurring rosters, public-holiday awareness (federal + state), and
  overtime/allowance flags for payroll export
- Multi-outlet view for owners with several branches

## Licence

_[PLACEHOLDER — choose a licence before publishing the repository.]_
