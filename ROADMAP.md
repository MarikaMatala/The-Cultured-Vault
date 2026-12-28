# The Cultured Vault — Product Roadmap

**Last reviewed:** 2026-12-28  
**Current state:** Read-only bilingual frontend demo backed by seed data.

## Product goal

Explore a cross-media cultural catalogue where films, television, animation, documentaries, podcasts, music, games, books and comics can be discovered in one place. The long-term concept considers personal libraries, lists, ratings, reviews and community discovery, while the current demo remains deliberately narrower.

## Current implementation

| Area | Current state | Why it matters |
|---|---|---|
| Catalogue | Bilingual read-only frontend with 93 seed entries | Demonstrates the catalogue experience without implying a production data service. |
| Navigation | Collection, suggestions, reviews, project information, sources/licences and contact areas | Gives visitors clear routes through the demo. |
| Reviews | Creator editorial reviews are separated from visitor demo ratings | Avoids confusing editorial opinion with community ratings or user-submitted content. |
| Editorial examples | Three attributed creator reviews are documented in the project materials | Shows how opinion content can be presented with clear authorship and ratings. |
| Data and rights | Source and licence documentation explains the need to verify reuse rights before adding third-party material | Helps prevent unauthorised reuse and makes provenance part of the product design. |
| Quality | Automated checks cover selected application, catalogue, browser and accessibility behaviours | Provides repeatable quality signals while acknowledging that automated scans are not a full WCAG audit. |

## Milestones and decisions

| Review date | Milestone or decision | Why / outcome |
|---|---|---|
| 2026-12-28 | Reviewed the public catalogue baseline and documented the read-only scope | Makes the boundary between the frontend demo and a future service explicit. |
| 2026-12-28 | Consolidated editorial reviews and visitor demo ratings into a single Reviews area with separate sections | Improves navigation without mixing different kinds of ratings. |
| 2026-12-28 | Clarified source, licence and redistribution responsibilities | Public availability alone does not grant permission to reuse datasets, images or API output. |
| 2026-12-28 | Reviewed the README's description of current features and limitations | Helps visitors understand what is implemented today. |

The dates above are review/documentation dates for the current public state, not claimed original implementation dates.

## Potential future directions

- **Catalogue quality:** strengthen validation for required fields, duplicates, language variants and missing metadata.
- **Discovery UX:** evaluate filters, sorting and accessible empty states based on real user tasks.
- **Accessibility:** test keyboard operation, focus order, semantics, contrast and responsive behaviour.
- **Editorial transparency:** make source, attribution, rating scale and review date easy to find.
- **Data architecture:** only evaluate a hosted catalogue API or database after defining data ownership, update workflows, moderation and rights.
- **Community features:** treat accounts, personal libraries, ratings and user reviews as separate product decisions requiring privacy, security and moderation design.

## Scope and safeguards

Authentication, personal libraries, ratings, reviews, catalogue APIs and production hosting are not connected in the current demo. Supabase migrations are source-controlled foundations and have not been applied to a hosted production database. Do not describe these capabilities as live until they are implemented, tested and deployed.

Third-party catalogue data, artwork, images, logos and API output require an appropriate permission or licence and attribution where applicable. When rights cannot be verified, do not add or republish the material.
