# People Services

**Scholarship and public-service guidance in one place.**

People Services helps citizens explore potentially relevant schemes, check eligibility, understand document requirements, and prepare for their next steps.

**Built by ANKIT · HIYA · SOHAM · MANISH**

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org/)
[![AWS](https://img.shields.io/badge/AWS-Bedrock%20%7C%20Cedar%20%7C%20DynamoDB-FF9900?logo=amazon-aws&logoColor=white)](https://aws.amazon.com/)

> **Notice:** This is a civic-service support project, not an official government website. Always confirm eligibility, deadlines, fees, and required documents with the relevant official source.

## What it does

- **Scheme discovery and eligibility:** Reviews a citizen profile against the project's deterministic Cedar policy rules.
- **Document readiness checks:** Highlights potential name and date-of-birth mismatches and bank-account seeding issues.
- **Application preparation:** Shows prerequisite roadmaps and produces a printable application dossier.
- **Service navigation:** Helps users find relevant service-center information and understand expected steps.
- **Conversational help:** Provides English and Hindi guidance through the built-in response engine, with optional Amazon Bedrock integration.

Eligibility decisions come from policy rules, not from the AI copilot. The copilot is for explanations and guidance.

## Technology

- Next.js 16, React 19, and TypeScript
- Tailwind CSS
- AWS Cedar policies for deterministic eligibility evaluation
- Optional Amazon Bedrock integration for conversational responses
- AWS SDK integrations and deployment templates for AWS environments

## Run locally

### Requirements

- Node.js 20.9 or later
- npm

### Install and start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Optional Amazon Bedrock configuration

The app's built-in response engine works without AWS credentials. To use Amazon Bedrock, create a `.env.local` file in the project root and configure the server environment:

```env
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your-access-key
AWS_SECRET_ACCESS_KEY=your-secret-key
# Optional:
AWS_SESSION_TOKEN=your-session-token
AWS_BEDROCK_MODEL_ID=your-enabled-model-id
```

Keep `.env.local` private and never commit real credentials. AWS account access and model availability are required for Bedrock.

## Useful commands

```bash
npm run dev       # Start the development server
npm run build     # Build for production
npm run start     # Serve the production build
npm run lint      # Run ESLint
```

Run the local logic checks:

```bash
node scripts/test-standalone.mjs
node scripts/test-engine.mjs
```

For the API endpoint checks, start the development server in one terminal, then run this in another:

```bash
node scripts/test-all-endpoints.mjs
```

## API routes

| Route | Purpose |
| --- | --- |
| `/api/evaluate` | Evaluate a citizen profile against scheme eligibility rules |
| `/api/audit` | Check document details and report readiness issues |
| `/api/chat` | Return English or Hindi copilot guidance |
| `/api/schemes` | Read or register scheme data |
| `/api/schemes/sync` | Request a scheme-data sync |

## Project structure

```text
cedar/
  policies/          Cedar policy definitions
scripts/             Local and endpoint test scripts
src/
  app/               Pages, layout, and API routes
  components/        UI components
  data/              Demo profiles, schemes, and guidance data
  lib/               Eligibility, audit, Bedrock, and scheme helpers
amplify.yml          Amplify build configuration
template.yaml        AWS SAM template
```

## License

No license file is included yet. Add a `LICENSE` file before redistributing this project under an open-source license.
