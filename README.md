# Receipt Tracker

AI-assisted receipt management built with Next.js 15, Convex, Clerk, Tailwind, Schematic, and Inngest. Users can upload PDF receipts, watch them get processed by an agentic workflow, and review the extracted data in rich UI flows.

## Feature highlights

1. **Marketing + onboarding experience** – Hero landing page with CTA buttons that drop users directly into the receipts workspace, including an inline uploader preview on the homepage for quick demos.@app/page.tsx#7-128
2. **Drag-and-drop PDF uploads** – Authenticated users can drop multiple PDFs, see entitlement limits, and trigger server actions that push files into Convex storage, enqueueing an AI extraction workflow through Inngest.@components/PDFDropzone.tsx#16-185 @actions/uploadPDF.ts#8-76
3. **Receipts dashboard** – `/receipts` combines the uploader with a live Convex query table so users immediately see upload status, file metadata, and AI totals.@app/receipts/page.tsx#1-11 @components/ReceiptList.tsx#1-111
4. **Receipt detail view** – Deep links such as `/receipt/:id` show file info, extracted merchant + transaction data, optional AI summaries gated by Schematic flags, itemized tables, and management actions (download/delete).@app/receipt/[id]/page.tsx#1-409
5. **Agentic backend pipeline** – Convex mutations store uploads, Inngest orchestrates Gemini-powered agents that extract key fields, and the resulting data is patched back into the Convex DB schema.@convex/receipts.ts#1-165 @convex/schema.ts#8-35 @inngest/agent.ts#1-44
6. **Subscription & entitlement control** – Schematic feature flags/publishable components manage scan quotas and paywalled AI summaries; a dedicated `/manage-plan` route mounts the customer portal component for upgrades.@components/PDFDropzone.tsx#21-166 @app/manage-plan/page.tsx#1-14

## Tech stack

- **Frontend:** Next.js 15, React 19, Tailwind CSS, Lucide icons.@package.json#5-48
- **Backend:** Convex database + storage, Clerk authentication middleware.@convex/receipts.ts#1-165 @components/ConvexClientProvider.tsx#1-47
- **Automation:** Inngest agent network w/ Gemini 2.5 Flash for PDF parsing.@actions/uploadPDF.ts#58-66 @inngest/agent.ts#1-44
- **Analytics & entitlements:** Schematic React SDK and customer portal embedding.@components/PDFDropzone.tsx#21-166 @app/manage-plan/page.tsx#1-14

## Project structure (excerpt)

```
app/
  page.tsx                 # Landing page & embedded uploader
  receipts/page.tsx        # Receipts workspace (uploader + table)
  receipt/[id]/page.tsx    # Detailed receipt view
  manage-plan/page.tsx     # Customer portal powered by Schematic
components/
  PDFDropzone.tsx          # Drag-and-drop + entitlement checks
  ReceiptList.tsx          # Convex-powered receipt table
convex/
  schema.ts                # Receipts table definition
  receipts.ts              # Queries & mutations for uploads
actions/
  uploadPDF.ts             # Server action -> Convex -> Inngest pipeline
  deleteReceipt.ts         # Removes files & DB rows
inngest/
  agent.ts                 # Gemini agent network & function trigger
```

## Getting started

### Prerequisites

- Node.js 18/20+ and npm.
- Convex CLI (`npm install -g convex`).
- Clerk project with JWT template configured for Convex auth.@convex/auth.config.ts#5-13
- Schematic account (API key + publishable key) for flags, entitlements, and customer portal.
- Inngest account for agent execution (optional during local dev but required for AI extraction).

### Installation

```bash
npm install
```

### Environment configuration

Create `.env.local` and supply the following variables:

| Variable                                                                 | Purpose                                                            | Referenced in                                                       |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------- |
| `NEXT_PUBLIC_CONVEX_URL`                                                 | Convex deployment URL for both server actions and client provider. | @components/ConvexClientProvider.tsx#11-45 @lib/convexClient.ts#1-5 |
| `CLERK_JWT_ISSUER_DOMAIN`                                                | Clerk issuer for Convex auth config.                               | @convex/auth.config.ts#5-13                                         |
| `NEXT_PUBLIC_SCHEMATIC_PUBLISHABLE_KEY`                                  | Frontend entitlement checks and analytics.                         | @components/ConvexClientProvider.tsx#39-45                          |
| `NEXT_PUBLIC_SCHEMATIC_CUSTOMER_PORTAL_COMPONENT_ID`                     | Component ID rendered on `/manage-plan`.                           | @app/manage-plan/page.tsx#1-14                                      |
| `SCHEMATIC_API_KEY`                                                      | Server-side Schematic client for feature flags.                    | @lib/schematic.ts#1-10                                              |
| (Clerk defaults) `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY` | Used by Next.js + Clerk integration (standard keys).               | @components/ConvexClientProvider.tsx#1-47                           |
| (Optional) Inngest keys such as `INNGEST_SIGNING_KEY`                    | Required if you deploy the agent workflow.                         | @inngest/agent.ts#1-44                                              |

### Running locally

```bash
npm run dev
```

The `dev` script launches Next.js and Convex in parallel so uploads immediately hit your local Convex backend.@package.json#5-12

### Building for production

```bash
npm run build
npm start
```

## Key workflows

1. **Upload & extraction** – `PDFDropzone` guards uploads behind Clerk auth and Schematic entitlements, then calls the `uploadPDF` server action to push files to Convex storage, create DB entries, and trigger an Inngest event for AI processing.@components/PDFDropzone.tsx#21-185 @actions/uploadPDF.ts#8-76
2. **Processing pipeline** – Convex mutations handle storage bookkeeping, while the Inngest agent network (Gemini + database agent) extracts merchant details, transaction amounts, summaries, and line items before patching the receipt record.@convex/receipts.ts#10-165 @inntest/agent.ts#1-44 (typo? )
3. **Reviewing data** – Users browse all receipts via a Convex query in `ReceiptList`, drill into an individual receipt page for AI summaries + tables, download originals, or delete entries entirely from Convex + storage.@components/ReceiptList.tsx#1-101 @app/receipt/[id]/page.tsx#1-409

## Troubleshooting tips

- **Uploads stuck in “pending”** – Confirm Inngest is running and the agent function has credentials to access Convex + external PDF URL.@actions/uploadPDF.ts#58-66 @inngest/agent.ts#34-42
- **Entitlement errors** – Ensure Schematic API key/publishable key match the project and the `scans` entitlement configuration.@components/PDFDropzone.tsx#21-166
- **Unauthorized Convex queries** – Double-check Clerk JWT issuer configuration and that `CLERK_JWT_ISSUER_DOMAIN` is set in Convex dashboard as well as `.env.local`.@convex/auth.config.ts#5-13

## Additional resources

- [Convex docs](https://docs.convex.dev/) for schema/mutation references.
- [Clerk docs](https://clerk.com/docs) for Next.js integration.
- [Schematic docs](https://docs.schematichq.com/) for feature flags, entitlements, and customer portal components.
- [Inngest docs](https://www.inngest.com/docs) for agent-kit workflows with Gemini.
