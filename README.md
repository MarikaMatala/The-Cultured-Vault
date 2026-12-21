# The Cultured Vault

**Culture worth discovering. Stories worth remembering.**

The Cultured Vault is an open-source project exploring a cross-media cultural catalogue for films, television, animation, documentaries, podcasts, music, games, books and comics. The long-term concept includes personal libraries, ratings, reviews, lists and community discovery.

> **Current status:** Read-only bilingual frontend demo backed by 93 public catalogue entries. The site creator’s published editorial reviews are shown in a separate static archive. Authentication, visitor accounts, personal libraries, community ratings, catalogue APIs and production hosting are not connected. Supabase migrations are present as source-controlled foundations and have not been applied to a hosted production database.

## Current demo

The frontend provides a responsive Finnish/English catalogue experience using local seed data. The creator review archive has its own responsive cards, search, media-type filters, sorting and pagination. Review records live in `data/creator-reviews.json`, separately from the public catalogue seed. This is a starting point for the broader concept, not a complete community platform.

**Run locally**

Requirements: Node.js and npm.

```bash
git clone https://github.com/MarikaMatala/The-Cultured-Vault.git
cd The-Cultured-Vault
npm install
npm run dev
```

Open the local address printed by the development server (normally `http://localhost:3000`).

## My role

I created the concept and developed the initial frontend scaffold. My work includes the Next.js application structure, responsive catalogue interface, Finnish/English content, starter data integration, validation and tests, development scripts, and documentation of the proposed data model and backend boundaries.

## Technology

Next.js · React · TypeScript · CSS · Node.js · Python validation tools · Supabase migration foundation · GitHub Actions

## Quality checks

[![Application checks](https://github.com/MarikaMatala/The-Cultured-Vault/actions/workflows/application-checks.yml/badge.svg)](https://github.com/MarikaMatala/The-Cultured-Vault/actions/workflows/application-checks.yml)
[![Browser quality checks](https://github.com/MarikaMatala/The-Cultured-Vault/actions/workflows/browser-quality.yml/badge.svg)](https://github.com/MarikaMatala/The-Cultured-Vault/actions/workflows/browser-quality.yml)

The workflows check formatting, linting, TypeScript, tests, production build, catalogue validation, browser behaviour and selected accessibility rules. Automated accessibility scans are not a complete WCAG audit.

## Project principles

- Keep editorial catalogue content separate from personal opinions and community aggregates.
- Treat missing ratings as missing data, not as zero.
- Keep implemented features distinct from planned features.
- Design for accessibility, responsive layouts and bilingual content.
- Validate catalogue data and document limitations.

## Roadmap and documentation

See [Issues](https://github.com/MarikaMatala/The-Cultured-Vault/issues) for actionable work. Read [CONTRIBUTING.md](CONTRIBUTING.md) before proposing changes.

## License and branding

Source code and materials covered by the [MIT License](LICENSE) may be reused under its terms. The project name, logo and separately identified branding assets are not granted as trademarks by the software license. Forks should not imply that they are the original project or endorsed by its maintainer.
