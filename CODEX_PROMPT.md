# Build Task: local-business-review-response-ai

Build a complete, production-ready Next.js 15 App Router application.

PROJECT: local-business-review-response-ai
HEADLINE: AI-generated responses to Google/Yelp reviews for local businesses
WHAT: Monitors new reviews across platforms, generates personalized responses matching business tone, handles both positive and negative feedback appropriately
WHY: Local businesses get 10-50 reviews monthly but responding consistently is time-consuming, yet responses improve SEO and customer relationships
WHO PAYS: Local business owners, marketing agencies serving local businesses
NICHE: local-business
PRICE: $$14/mo

ARCHITECTURE SPEC:
A Next.js SaaS application that monitors Google and Yelp reviews via webhooks/polling, uses OpenAI to generate personalized responses matching business tone, and posts replies automatically. Features a dashboard for review management, response customization, and analytics with Lemon Squeezy subscription billing.

PLANNED FILES:
- app/page.tsx
- app/dashboard/page.tsx
- app/dashboard/reviews/page.tsx
- app/dashboard/settings/page.tsx
- app/api/auth/[...nextauth]/route.ts
- app/api/webhooks/reviews/route.ts
- app/api/webhooks/lemonsqueezy/route.ts
- app/api/reviews/generate-response/route.ts
- app/api/reviews/post-response/route.ts
- lib/auth.ts
- lib/db.ts
- lib/openai.ts
- lib/google-business.ts
- lib/yelp-api.ts
- lib/lemonsqueezy.ts
- components/ui/button.tsx
- components/ui/card.tsx
- components/review-card.tsx
- components/response-generator.tsx
- components/tone-settings.tsx
- prisma/schema.prisma

DEPENDENCIES: next, react, typescript, tailwindcss, prisma, @prisma/client, next-auth, openai, googleapis, @lemonsqueezy/lemonsqueezy.js, zod, lucide-react, recharts, axios

REQUIREMENTS:
- Next.js 15 with App Router (app/ directory)
- TypeScript
- Tailwind CSS v4
- shadcn/ui components (npx shadcn@latest init, then add needed components)
- Dark theme ONLY — background #0d1117, no light mode
- Stripe Payment Link for payments (hosted checkout — use the URL directly as the Buy button href)
- Landing page that converts: hero, problem, solution, pricing, FAQ
- The actual tool/feature behind a paywall (cookie-based access after purchase)
- Mobile responsive
- SEO meta tags, Open Graph tags
- /api/health endpoint that returns {"status":"ok"}
- NO HEAVY ORMs: Do NOT use Prisma, Drizzle, TypeORM, Sequelize, or Mongoose. If the tool needs persistence, use direct SQL via `pg` (Postgres) or `better-sqlite3` (local), or just filesystem JSON. Reason: these ORMs require schema files and codegen steps that fail on Vercel when misconfigured.
- INTERNAL FILE DISCIPLINE: Every internal import (paths starting with `@/`, `./`, or `../`) MUST refer to a file you actually create in this build. If you write `import { Card } from "@/components/ui/card"`, then `components/ui/card.tsx` MUST exist with a real `export const Card` (or `export default Card`). Before finishing, scan all internal imports and verify every target file exists. Do NOT use shadcn/ui patterns unless you create every component from scratch — easier path: write all UI inline in the page that uses it.
- DEPENDENCY DISCIPLINE: Every package imported in any .ts, .tsx, .js, or .jsx file MUST be
  listed in package.json dependencies (or devDependencies for build-only). Before finishing,
  scan all source files for `import` statements and verify every external package (anything
  not starting with `.` or `@/`) appears in package.json. Common shadcn/ui peers that MUST
  be added if used:
  - lucide-react, clsx, tailwind-merge, class-variance-authority
  - react-hook-form, zod, @hookform/resolvers
  - @radix-ui/* (for any shadcn component)
- After running `npm run build`, if you see "Module not found: Can't resolve 'X'", add 'X'
  to package.json dependencies and re-run npm install + npm run build until it passes.

ENVIRONMENT VARIABLES (create .env.example):
- NEXT_PUBLIC_STRIPE_PAYMENT_LINK  (full URL, e.g. https://buy.stripe.com/test_XXX)
- NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY  (pk_test_... or pk_live_...)
- STRIPE_WEBHOOK_SECRET  (set when webhook is wired)

BUY BUTTON RULE: the Buy button's href MUST be `process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK`
used as-is — do NOT construct URLs from a product ID, do NOT prepend any base URL,
do NOT wrap it in an embed iframe. The link opens Stripe's hosted checkout directly.

After creating all files:
1. Run: npm install
2. Run: npm run build
3. Fix any build errors
4. Verify the build succeeds with exit code 0

Do NOT use placeholder text. Write real, helpful content for the landing page
and the tool itself. The tool should actually work and provide value.


PREVIOUS ATTEMPT FAILED WITH:
Codex exited 1: Reading additional input from stdin...
OpenAI Codex v0.121.0 (research preview)
--------
workdir: /tmp/openclaw-builds/local-business-review-response-ai
model: gpt-5.3-codex
provider: openai
approval: never
sandbox: danger-full-access
reasoning effort: xhigh
reasoning summaries: none
session id: 019deb38-6c68-7e02-a137-ae6719614c47
--------
user
# Build Task: local-business-review-response-ai

Build a complete, production-ready Next.js 15 App Router application.

PROJECT: local-business-review-r
Please fix the above errors and regenerate.