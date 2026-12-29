# Architecture overview

The Cultured Vault is currently a bilingual, read-only Next.js catalogue demo. Its current frontend reads local seed data; the Supabase directory is a source-controlled backend foundation, not a connected production service.

```mermaid
flowchart TD
  Browser["Visitor browser"] --> Next["Next.js application"]
  Next --> Page["app/page.tsx"]
  Page --> Vault["Vault interface<br/>components/vault-app.tsx"]
  Vault --> I18n["Language and translations<br/>lib/i18n.ts"]
  Vault --> Catalogue["Catalogue helpers<br/>lib/catalogue.ts"]
  Catalogue --> Seed["Local seed catalogue<br/>data/catalog-seed.json"]
  Config["Runtime configuration<br/>lib/config.ts"] --> Next
  Next --> Legal["Legal pages<br/>app/legal"]
  Migrations["Supabase migrations<br/>supabase/"] -.-> FutureDB["Potential backend/database"]
  Tests["Automated tests"] --> Quality["CI quality checks"]
  Scripts["Validation and maintenance scripts"] --> Quality
  click Next "https://github.com/MarikaMatala/The-Cultured-Vault/blob/main/app/layout.tsx" "Open app/layout.tsx" _blank
  click Page "https://github.com/MarikaMatala/The-Cultured-Vault/blob/main/app/page.tsx" "Open app/page.tsx" _blank
  click Vault "https://github.com/MarikaMatala/The-Cultured-Vault/blob/main/components/vault-app.tsx" "Open components/vault-app.tsx" _blank
  click I18n "https://github.com/MarikaMatala/The-Cultured-Vault/blob/main/lib/i18n.ts" "Open lib/i18n.ts" _blank
  click Catalogue "https://github.com/MarikaMatala/The-Cultured-Vault/blob/main/lib/catalogue.ts" "Open lib/catalogue.ts" _blank
  click Seed "https://github.com/MarikaMatala/The-Cultured-Vault/blob/main/data/catalog-seed.json" "Open data/catalog-seed.json" _blank
  click Config "https://github.com/MarikaMatala/The-Cultured-Vault/blob/main/lib/config.ts" "Open lib/config.ts" _blank
  click Legal "https://github.com/MarikaMatala/The-Cultured-Vault/tree/main/app/legal/" "Open app/legal/" _blank
  click Migrations "https://github.com/MarikaMatala/The-Cultured-Vault/tree/main/supabase/" "Open supabase/" _blank
  click Tests "https://github.com/MarikaMatala/The-Cultured-Vault/tree/main/tests/" "Open tests/" _blank
  click Scripts "https://github.com/MarikaMatala/The-Cultured-Vault/tree/main/scripts/" "Open scripts/" _blank
  click Quality "https://github.com/MarikaMatala/The-Cultured-Vault/tree/main/.github/workflows/" "Open .github/workflows/" _blank
```

## Interactive diagram

Select a diagram node to open its corresponding source file, folder or project page in GitHub. Links open in a new tab.

## Component map

| Area | Responsibility |
|---|---|
| `app/` | Next.js routes, shared layout, global styles and legal pages |
| `components/vault-app.tsx` | Main catalogue interface |
| `lib/` | Catalogue utilities, configuration and Finnish/English content |
| `data/catalog-seed.json` | Seed entries used by the demo |
| `supabase/` | Database migration foundations; not applied to a production database |
| `tests/` and `scripts/` | Automated checks and catalogue validation |

## Current data flow

1. The Next.js page loads the catalogue interface.
2. Catalogue utilities read and prepare local seed entries.
3. The interface presents the catalogue in Finnish or English.
4. Automated checks validate code quality, data and selected browser behaviour.

Authentication, personal libraries, user ratings/reviews, catalogue APIs and production database connectivity are not currently part of the live demo.

## Verification note

The diagram describes the repository's documented current state, not the long-term product concept. Supabase migrations are shown as a future boundary, not as a live connection.
