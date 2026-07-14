# SkillBridge

A course marketplace MVP: browse a catalog, view a course, pay (mock checkout),
watch lessons, and leave feedback — the full loop the assignment's MVP
definition asked for.

## What's built

- **Homepage** — hero, trust points, how-it-works, featured courses
- **Course catalog** — search + category filter over all courses
- **Course page** — description, outcomes, lesson list, instructor bio, enroll/continue button
- **Checkout page** — mock payment form (no real processor wired up yet — see below)
- **Course player** — lesson list with a progress ring, a placeholder video area,
  and a star-rating + comment feedback form that unlocks once every lesson is checked off

Enrollment, lesson progress, and feedback are stored in the browser's
`localStorage` — there's no backend/database yet. That's enough to demo and
test the full flow; swap in a real database (e.g. Postgres via Vercel/Neon) and
auth (e.g. NextAuth or Clerk) when you're ready to support real accounts across
devices.

## Run it locally

You'll need [Node.js](https://nodejs.org) 18+ installed.

```bash
cd skillbridge
npm install
npm run dev
```

Then open **http://localhost:3000**.

Try the full loop: Catalog → pick a course → Enroll now → fill in any fake
card details → you'll land in the course player → check off every lesson →
leave a star rating and comment.

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Vercel auto-detects Next.js — no config needed. Click **Deploy**.

Or from the command line:

```bash
npm install -g vercel
vercel
```

## Where to plug in real functionality later

- **Real payments**: replace the `setTimeout` mock in
  `app/checkout/[id]/page.js` with a Stripe Checkout session (or similar).
- **Real accounts/database**: replace `lib/store.js`'s localStorage calls with
  API routes backed by a database, so enrollments/progress/feedback persist
  per user account instead of per browser.
- **Real video**: swap the placeholder block in `app/learn/[id]/page.js` for
  an actual `<video>` element or embedded player pointing at hosted lesson files.
- **More courses**: add entries to the `COURSES` array in `lib/courses.js`.
