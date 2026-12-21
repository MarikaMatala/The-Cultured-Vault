// CODE MAP / COMMENTING GUIDE
// File purpose: Main Cultured Vault application interface: catalogue, search, filters, reviews, and user actions.
// Structure: imports -> component props and types -> category configuration -> helper functions -> catalogue filtering/sorting -> page layout.
// Editing tip: change category labels in lib/i18n.ts and category/media-type mapping in this file; catalogue records live in data/catalog-seed.json.
// Navigation: use SECTION and FUNCTION markers to jump between logic and interface areas in Visual Studio Code.

"use client";

import { useEffect, useMemo, useState } from "react";
import type { AppConfig, Locale } from "@/lib/config";
import type { CatalogueEntry } from "@/lib/catalogue";
import creatorReviews from "@/data/creator-reviews.json";
import { messages, type CategoryKey } from "@/lib/i18n";

interface VaultAppProps {
  config: AppConfig;
  entries: CatalogueEntry[];
}

type SortOrder = "title" | "newest";
type ReviewSortOrder = "title" | "newest" | "rating-high" | "rating-low";

interface CreatorReview {
  id: string;
  title: string;
  originalTitle?: string;
  mediaType: string;
  releaseYear: number;
  creator?: string;
  genres: string[];
  rating: number;
  review: string;
}

const categoryKeys: CategoryKey[] = [
  "all",
  "films",
  "series",
  "animation",
  "documentaries",
  "music",
  "podcasts",
  "games",
  "books",
  "comics",
];

const categoryMediaTypes: Partial<Record<CategoryKey, string[]>> = {
  films: ["film"],
  series: ["tv-series"],
  animation: ["animation-film", "animated-series"],
  documentaries: ["documentary"],
  music: ["music-album"],
  podcasts: ["podcast"],
  games: ["video-game"],
  books: ["book"],
  comics: ["comic"],
};

// SECTION 1 START: category configuration and helper functions.
// Checks whether a catalogue entry belongs to the selected category.
function matchesCategory(entry: CatalogueEntry, category: CategoryKey): boolean {
  if (category === "all") {
    return true;
  }

  return categoryMediaTypes[category]?.includes(entry.mediaType) ?? false;
}

// Selects the visual cover style based on the work's media type.
// FUNCTION SECTION END: matchesCategory. The next section starts at the next function or at the end of the file.
function coverVariant(mediaType: string): string {
  if (mediaType === "film") return "cover-film";
  if (mediaType === "tv-series") return "cover-series";
  if (mediaType === "animation-film" || mediaType === "animated-series") return "cover-animation";
  if (mediaType === "documentary") return "cover-documentary";
  if (mediaType === "music-album" || mediaType === "podcast") return "cover-audio";
  if (mediaType === "book" || mediaType === "comic") return "cover-book";
  if (mediaType === "video-game") return "cover-game";
  return "cover-film";
}

// Returns the translated label for a work's media type.
// FUNCTION SECTION END: coverVariant. The next section starts at the next function or at the end of the file.
function mediaTypeLabel(mediaType: string, locale: Locale): string {
  const dictionary = messages[locale].mediaTypes as Record<string, string>;
  return dictionary[mediaType] ?? mediaType.replaceAll("-", " ");
}

// Returns the work creator's name in a consistent format.
// FUNCTION SECTION END: mediaTypeLabel. The next section starts at the next function or at the end of the file.
function creatorName(entry: CatalogueEntry): string | undefined {
  return entry.creator || entry.artist || entry.author;
}

// SECTION 2 START: main interface component and its interactive state.
// Main application component: manages the catalogue view, search, filters, sorting, and user actions.
// FUNCTION SECTION END: creatorName. The next section starts at the next function or at the end of the file.
export function VaultApp({ config, entries }: VaultAppProps) {
  const [locale, setLocale] = useState<Locale>(config.defaultLocale);
  const [activeCategory, setActiveCategory] = useState<CategoryKey>("all");
  const [query, setQuery] = useState("");
  const [sortOrder, setSortOrder] = useState<SortOrder>("title");
  const [reviewQuery, setReviewQuery] = useState("");
  const [reviewMediaType, setReviewMediaType] = useState("all");
  const [reviewSortOrder, setReviewSortOrder] = useState<ReviewSortOrder>("newest");
  const [reviewPage, setReviewPage] = useState(1);
  const t = messages[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  // SECTION 3 START: search, category filtering, and sorting.
  const visibleEntries = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase(locale === "fi" ? "fi-FI" : "en-US");

    const filtered = entries.filter((entry) => {
      if (!matchesCategory(entry, activeCategory)) {
        return false;
      }

      if (!normalizedQuery) {
        return true;
      }

      const searchableText = [
        entry.title,
        entry.originalTitle,
        entry.mediaType,
        entry.country,
        creatorName(entry),
        ...(entry.genres ?? []),
        ...(entry.tags ?? []),
      ]
        .filter(Boolean)
        .join(" ")
        .toLocaleLowerCase(locale === "fi" ? "fi-FI" : "en-US");

      return searchableText.includes(normalizedQuery);
    });

    return [...filtered].sort((first, second) => {
      if (sortOrder === "newest") {
        return (second.releaseYear ?? 0) - (first.releaseYear ?? 0);
      }

      return first.title.localeCompare(second.title, locale === "fi" ? "fi-FI" : "en-US");
    });
  }, [activeCategory, entries, locale, query, sortOrder]);

  const visibleReviews = useMemo(() => {
    const normalizedQuery = reviewQuery.trim().toLocaleLowerCase(locale === "fi" ? "fi-FI" : "en-US");
    const filtered = (creatorReviews as CreatorReview[]).filter((review) => {
      if (reviewMediaType !== "all" && review.mediaType !== reviewMediaType) {
        return false;
      }

      if (!normalizedQuery) {
        return true;
      }

      const searchableText = [
        review.title,
        review.originalTitle,
        review.creator,
        review.mediaType,
        ...review.genres,
        review.review,
      ]
        .filter(Boolean)
        .join(" ")
        .toLocaleLowerCase(locale === "fi" ? "fi-FI" : "en-US");

      return searchableText.includes(normalizedQuery);
    });

    return filtered.sort((first, second) => {
      if (reviewSortOrder === "newest") return second.releaseYear - first.releaseYear;
      if (reviewSortOrder === "rating-high") return second.rating - first.rating;
      if (reviewSortOrder === "rating-low") return first.rating - second.rating;
      return first.title.localeCompare(second.title, locale === "fi" ? "fi-FI" : "en-US");
    });
  }, [locale, reviewMediaType, reviewQuery, reviewSortOrder]);

  const reviewsPerPage = 6;
  const reviewPageCount = Math.max(1, Math.ceil(visibleReviews.length / reviewsPerPage));
  const paginatedReviews = visibleReviews.slice(
    (reviewPage - 1) * reviewsPerPage,
    reviewPage * reviewsPerPage,
  );
  const reviewResultLabel = visibleReviews.length === 1 ? t.resultSingular : t.resultPlural;

  const resultLabel = visibleEntries.length === 1 ? t.resultSingular : t.resultPlural;

  function clearFilters() {
    setQuery("");
    setActiveCategory("all");
    setSortOrder("title");
  }

  return (
    <main id="top" className="min-h-screen">
      <a className="skip-link" href="#catalogue">
        {t.skipToCatalogue}
      </a>
      <header className="site-header">
        <div className="shell header-inner">
          <a className="brand" href="#top">
            <span className="brand-mark" aria-hidden="true">
              {config.brandMonogram}
            </span>
            <span className="brand-copy">
              <strong>{config.appName}</strong>
              <small>{t.brandKicker}</small>
            </span>
          </a>

          <nav className="primary-nav" aria-label={t.navLabel}>
            <a href="#catalogue">{t.explore}</a>
            <a href="#my-reviews">{t.creatorReviews}</a>
            <a href="#about">{t.about}</a>
            <a href="#status">{t.projectStatus}</a>
            <a href="/legal">Privacy and copyright / Tietosuoja ja tekijänoikeudet</a>
          </nav>

          <div className="header-actions">
            <div className="locale-switch" role="group" aria-label={t.language}>
              <button type="button" aria-pressed={locale === "en"} onClick={() => setLocale("en")}>
                EN
              </button>
              <button type="button" aria-pressed={locale === "fi"} onClick={() => setLocale("fi")}>
                FI
              </button>
            </div>
            <span className="status-pill">
              <span className="status-dot" aria-hidden="true" />
              {t.demoStatus}
            </span>
          </div>
        </div>
      </header>

      <section className="shell hero" aria-labelledby="hero-title">
        <div>
          <span className="eyebrow">{t.heroEyebrow}</span>
          <h1 id="hero-title">
            {t.heroTitleBefore}
            <span>{t.heroTitleAccent}</span>
          </h1>
          <p className="hero-tagline">{config.tagline}</p>
          <p className="hero-description">{t.heroDescription}</p>

          <div className="hero-actions">
            <a className="button-primary" href="#catalogue">
              {t.exploreCatalogue}
              <span aria-hidden="true"> ↗</span>
            </a>
            <a className="button-secondary" href="#about">
              {t.readVision}
            </a>
          </div>

          <div className="hero-stats" aria-label={t.catalogueOverview}>
            <div className="hero-stat">
              <strong>{entries.length}</strong>
              <span>{t.statsWorks}</span>
            </div>
            <div className="hero-stat">
              <strong>9</strong>
              <span>{t.statsFormats}</span>
            </div>
            <div className="hero-stat">
              <strong>02</strong>
              <span>{t.statsLanguages}</span>
            </div>
          </div>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="vault-illustration">
            <span className="vault-orbit vault-orbit-one" />
            <span className="vault-orbit vault-orbit-two" />
            <span className="vault-orbit vault-orbit-three" />
            <div className="vault-seal">
              <strong>{config.brandMonogram}</strong>
              <span>{t.vaultSealCaption}</span>
            </div>
          </div>
        </div>
      </section>

      <div className="shell">
        <aside className="sample-notice" aria-label={t.sampleNoticeLabel}>
          <span className="status-dot" aria-hidden="true" />
          <span>{t.sampleNotice}</span>
        </aside>
      </div>

      {/* SECTION 4: catalogue search, sorting, category filters, and result cards. */}
      <section id="catalogue" className="shell catalogue-section" aria-labelledby="catalogue-title">
        <div className="section-heading">
          <div>
            <span className="eyebrow">{t.catalogueEyebrow}</span>
            <h2 id="catalogue-title">{t.catalogueTitle}</h2>
            <p>{t.catalogueDescription}</p>
          </div>
          <div className="result-count" aria-live="polite">
            {visibleEntries.length} <span>{resultLabel}</span>
          </div>
        </div>

        <div className="catalogue-tools">
          <label className="search-field">
            <span className="search-symbol" aria-hidden="true">
              ⌕
            </span>
            <span className="sr-only">{t.searchLabel}</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t.searchPlaceholder}
            />
          </label>

          <label className="sort-field">
            <span className="sr-only">{t.sortLabel}</span>
            <select
              value={sortOrder}
              onChange={(event) => setSortOrder(event.target.value as SortOrder)}
            >
              <option value="title">{t.sortAlphabetical}</option>
              <option value="newest">{t.sortNewest}</option>
            </select>
          </label>
        </div>

        <div className="filter-row" role="group" aria-label={t.catalogueTitle}>
          {categoryKeys.map((category) => (
            <button
              className="filter-button"
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            >
              {t.categories[category]}
            </button>
          ))}
        </div>

        <div className="work-grid">
          {visibleEntries.length > 0 ? (
            visibleEntries.map((entry, index) => {
              const creator = creatorName(entry);
              const chips = [...(entry.genres ?? []), ...(entry.tags ?? [])].slice(0, 4);

              return (
                <article className="work-card" key={entry.id}>
                  <div className={"work-cover " + coverVariant(entry.mediaType)}>
                    <span className="cover-index">{String(index + 1).padStart(2, "0")}</span>
                    <span className="cover-edition">ARCHIVE ENTRY</span>
                    <span className="cover-title">{entry.title}</span>
                  </div>

                  <div className="work-card-content">
                    <div className="work-card-top">
                      <span className="type-chip">{mediaTypeLabel(entry.mediaType, locale)}</span>
                      {entry.releaseYear ? (
                        <span className="work-year">{entry.releaseYear}</span>
                      ) : null}
                    </div>

                    <h3>{entry.title}</h3>
                    {creator ? <p className="work-creator">{creator}</p> : null}
                    {entry.country ? <p className="work-country">{entry.country}</p> : null}

                    {chips.length > 0 ? (
                      <ul className="tag-list" aria-label={t.genresLabel}>
                        {chips.map((chip) => (
                          <li key={chip}>{chip}</li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </article>
              );
            })
          ) : (
            <div className="empty-state">
              <h3>{t.noResultsTitle}</h3>
              <p>{t.noResultsDescription}</p>
              <button className="button-secondary" type="button" onClick={clearFilters}>
                {t.clearFilters}
              </button>
            </div>
          )}
        </div>
      </section>

      <section id="my-reviews" className="shell reviews-section" aria-labelledby="reviews-title">
        <div className="section-heading">
          <div>
            <span className="eyebrow">{t.reviewsEyebrow}</span>
            <h2 id="reviews-title">{t.creatorReviews}</h2>
            <p>{t.reviewsDescription}</p>
          </div>
          <div className="result-count" aria-live="polite">
            {visibleReviews.length} <span>{reviewResultLabel}</span>
          </div>
        </div>

        <div className="review-tools">
          <label className="search-field">
            <span className="search-symbol" aria-hidden="true">⌕</span>
            <span className="sr-only">{t.reviewSearchLabel}</span>
            <input
              type="search"
              value={reviewQuery}
              onChange={(event) => {
                setReviewQuery(event.target.value);
                setReviewPage(1);
              }}
              placeholder={t.reviewSearchPlaceholder}
            />
          </label>

          <label className="sort-field">
            <span className="sr-only">{t.reviewMediaFilterLabel}</span>
            <select
              value={reviewMediaType}
              onChange={(event) => {
                setReviewMediaType(event.target.value);
                setReviewPage(1);
              }}
            >
              <option value="all">{t.allMediaTypes}</option>
              <option value="film">{t.mediaTypes.film}</option>
              <option value="animation-film">{t.mediaTypes["animation-film"]}</option>
              <option value="tv-series">{t.mediaTypes["tv-series"]}</option>
            </select>
          </label>

          <label className="sort-field">
            <span className="sr-only">{t.reviewSortLabel}</span>
            <select
              value={reviewSortOrder}
              onChange={(event) => {
                setReviewSortOrder(event.target.value as ReviewSortOrder);
                setReviewPage(1);
              }}
            >
              <option value="newest">{t.sortNewest}</option>
              <option value="title">{t.sortAlphabetical}</option>
              <option value="rating-high">{t.ratingHighest}</option>
              <option value="rating-low">{t.ratingLowest}</option>
            </select>
          </label>
        </div>

        <div className="review-grid">
          {paginatedReviews.length > 0 ? (
            paginatedReviews.map((review, index) => (
              <article className="review-card" key={review.id}>
                <div className={"review-card-cover " + coverVariant(review.mediaType)}>
                  <span className="cover-index">{String((reviewPage - 1) * reviewsPerPage + index + 1).padStart(2, "0")}</span>
                  <span className="cover-edition">{t.creatorReviewLabel}</span>
                  <span className="cover-title">{review.title}</span>
                </div>
                <div className="review-card-content">
                  <div className="work-card-top">
                    <span className="type-chip">{mediaTypeLabel(review.mediaType, locale)}</span>
                    <span className="work-year">{review.releaseYear}</span>
                  </div>
                  {review.originalTitle ? <p className="review-original-title">{t.originalTitleLabel}: {review.originalTitle}</p> : null}
                  {review.creator ? <p className="work-creator">{review.creator}</p> : null}
                  <div className="review-rating" aria-label={t.ratingLabel.replace("{rating}", String(review.rating))}>
                    <strong>{review.rating.toFixed(1)}</strong><span>/10</span>
                  </div>
                  <p className="review-card-text">{review.review}</p>
                  {review.genres.length > 0 ? (
                    <ul className="tag-list" aria-label={t.genresLabel}>
                      {review.genres.map((genre) => <li key={genre}>{genre}</li>)}
                    </ul>
                  ) : null}
                </div>
              </article>
            ))
          ) : (
            <div className="empty-state">
              <h3>{t.noReviewsTitle}</h3>
              <p>{t.noReviewsDescription}</p>
            </div>
          )}
        </div>

        {reviewPageCount > 1 ? (
          <nav className="review-pagination" aria-label={t.reviewPaginationLabel}>
            <button type="button" className="filter-button" disabled={reviewPage === 1} onClick={() => setReviewPage((page) => page - 1)}>
              {t.previousPage}
            </button>
            <span>{t.pageLabel.replace("{current}", String(reviewPage)).replace("{total}", String(reviewPageCount))}</span>
            <button type="button" className="filter-button" disabled={reviewPage === reviewPageCount} onClick={() => setReviewPage((page) => page + 1)}>
              {t.nextPage}
            </button>
          </nav>
        ) : null}
      </section>

      {/* SECTION 5: project introduction and privacy information. */}
      <section id="about" className="shell about-section" aria-labelledby="about-title">
        <div className="about-copy">
          <span className="eyebrow">{t.aboutEyebrow}</span>
          <h2 id="about-title">{t.aboutTitle}</h2>
          <p>{t.aboutDescription}</p>
        </div>

        <aside className="privacy-card">
          <span className="privacy-mark" aria-hidden="true">
            ◈
          </span>
          <h3>{t.privacyTitle}</h3>
          <p>{t.privacyDescription}</p>
        </aside>
      </section>

      {/* SECTION 6: current implementation status and project roadmap. */}
      <section id="status" className="shell status-section" aria-labelledby="status-title">
        <div className="status-panel">
          <div>
            <span className="eyebrow">{t.statusEyebrow}</span>
            <h2 id="status-title">{t.statusTitle}</h2>
            <p>{t.statusDescription}</p>
          </div>

          <div className="status-list">
            <div className="status-row">
              <span>{t.frontendLabel}</span>
              <strong className="status-value is-done">
                <span className="status-bullet" aria-hidden="true" />
                {t.implemented}
              </strong>
            </div>
            <div className="status-row">
              <span>{t.catalogueLabel}</span>
              <strong className="status-value">
                <span className="status-bullet" aria-hidden="true" />
                {t.seedOnly}
              </strong>
            </div>
            <div className="status-row">
              <span>{t.accountsLabel}</span>
              <strong className="status-value is-pending">
                <span className="status-bullet" aria-hidden="true" />
                {t.notConnected}
              </strong>
            </div>
            <div className="status-row">
              <span>{t.backendLabel}</span>
              <strong className="status-value is-pending">
                <span className="status-bullet" aria-hidden="true" />
                {t.notConnected}
              </strong>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: footer links and project attribution. */}
      <footer className="site-footer">
        <div className="shell footer-inner">
          <div>
            <div className="footer-brand">{config.appName}</div>
            <p className="footer-description">{t.footerDescription}</p>
          </div>
          <div className="footer-links">
            <a
              href={config.sourceUrl}
              target="_blank"
              rel="noreferrer"
            >
              {t.sourceCode}
            </a>
            <a href="https://opensource.org/license/mit/" target="_blank" rel="noreferrer">
              {t.licence}
            </a>
            <a href="/legal" target="_blank" rel="noreferrer">Privacy and copyright / Tietosuoja ja tekijänoikeudet</a>
            <span>© {new Date().getFullYear()}</span>
          </div>
        </div>
      </footer>
    </main>
  );
}

// FUNCTION SECTION END: VaultApp. The next section starts at the next function or at the end of the file.