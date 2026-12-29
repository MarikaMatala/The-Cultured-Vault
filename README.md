# The Cultured Vault

**Culture worth discovering. Stories worth remembering.**

The Cultured Vault is an open-source project exploring a cross-media cultural catalogue for films, television, animation, documentaries, podcasts, music, games, books and comics. The long-term concept includes personal libraries, ratings, reviews, lists and community discovery.

> **Current status:** Read-only bilingual frontend demo backed by 93 seed entries. Authentication, personal libraries, ratings, reviews, catalogue APIs and production hosting are not connected. Supabase migrations are present as source-controlled foundations and have not been applied to a hosted production database.


## Architecture

See [ARCHITECTURE.md](ARCHITECTURE.md) for a Mermaid architecture diagram, component map and data-flow notes.

## Current demo

The frontend provides a responsive Finnish/English catalogue experience using local seed data. It is a starting point for the broader concept, not a complete community platform.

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
- Describe available functionality and limitations accurately.
- Design for accessibility, responsive layouts and bilingual content.
- Validate catalogue data and document limitations.

## Documentation

- [Project roadmap](ROADMAP.md) — current implementation, design rationale and potential future directions.
- [Changelog](CHANGELOG.md) — recorded project changes.
- [Contributing guide](CONTRIBUTING.md) — guidance for proposed changes.

## License and branding

Source code and materials covered by the [MIT License](LICENSE) may be reused under its terms. The project name, logo and separately identified branding assets are not granted as trademarks by the software license. Forks should not imply that they are the original project or endorsed by its maintainer.
