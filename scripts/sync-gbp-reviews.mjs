import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const INDEX_PATH = path.join(ROOT_DIR, "index.html");
const SNAPSHOT_PATH = path.join(ROOT_DIR, "automation-logs", "gbp-reviews.json");

const STAR_MAP = {
  ONE: 1,
  TWO: 2,
  THREE: 3,
  FOUR: 4,
  FIVE: 5,
};

const USER_AVATAR_SVG =
  '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5f6368" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
  '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/>' +
  '<circle cx="12" cy="7" r="4"/>' +
  "</svg>";

/**
 * Load and normalize required GBP API credentials from environment variables.
 */
function getEnvConfig() {
  const required = [
    "GBP_CLIENT_ID",
    "GBP_CLIENT_SECRET",
    "GBP_REFRESH_TOKEN",
    "GBP_ACCOUNT_ID",
    "GBP_LOCATION_ID",
  ];
  const missing = required.filter((key) => !process.env[key]?.trim());
  if (missing.length > 0) {
    throw new Error(`Missing required environment variables: ${missing.join(", ")}`);
  }

  return {
    clientId: process.env.GBP_CLIENT_ID.trim(),
    clientSecret: process.env.GBP_CLIENT_SECRET.trim(),
    refreshToken: process.env.GBP_REFRESH_TOKEN.trim(),
    accountId: process.env.GBP_ACCOUNT_ID.trim().replace(/^accounts\//, ""),
    locationId: process.env.GBP_LOCATION_ID.trim().replace(/^locations\//, ""),
  };
}

/**
 * Exchange an OAuth 2.0 refresh token for a short-lived Google access token.
 */
async function getAccessToken({ clientId, clientSecret, refreshToken }) {
  const body = new URLSearchParams({
    client_id: clientId,
    client_secret: clientSecret,
    refresh_token: refreshToken,
    grant_type: "refresh_token",
  });

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });

  const data = await res.json();
  if (!res.ok || !data.access_token) {
    throw new Error(`OAuth token exchange failed (${res.status}): ${JSON.stringify(data)}`);
  }
  return data.access_token;
}

/**
 * Fetch all paginated reviews from the official Google Business Profile API v4.
 */
async function fetchAllReviews({ accessToken, accountId, locationId }) {
  const reviews = [];
  let pageToken = "";
  let averageRating = null;
  let totalReviewCount = null;

  for (let page = 0; page < 20; page++) {
    const url = new URL(
      `https://mybusiness.googleapis.com/v4/accounts/${encodeURIComponent(accountId)}/locations/${encodeURIComponent(locationId)}/reviews`
    );
    url.searchParams.set("pageSize", "50");
    url.searchParams.set("orderBy", "updateTime desc");
    if (pageToken) {
      url.searchParams.set("pageToken", pageToken);
    }

    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(`GBP reviews API failed (${res.status}): ${JSON.stringify(data)}`);
    }

    if (typeof data.averageRating === "number") {
      averageRating = data.averageRating;
    }
    if (typeof data.totalReviewCount === "number") {
      totalReviewCount = data.totalReviewCount;
    }
    if (Array.isArray(data.reviews)) {
      reviews.push(...data.reviews);
    }

    if (!data.nextPageToken) break;
    pageToken = data.nextPageToken;
  }

  return { reviews, averageRating, totalReviewCount };
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatDate(isoString) {
  if (!isoString) return "";
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function cleanComment(rawComment) {
  if (!rawComment) return "";
  // Google appends "(Translated by Google) ... (Original) ..." on translated reviews; keep cleanly formatted text.
  return String(rawComment).replace(/\r\n/g, "\n").trim();
}

function normalizeReviews(rawReviews) {
  return rawReviews
    .map((r) => ({
      name: r.reviewer?.displayName?.trim() || "Google Patient",
      date: formatDate(r.createTime || r.updateTime),
      stars: STAR_MAP[r.starRating] ?? 5,
      tag: "Verified Google Review",
      text: cleanComment(r.comment),
    }))
    // Show written reviews first, followed by star-only ratings if needed.
    .sort((a, b) => (b.text ? 1 : 0) - (a.text ? 1 : 0));
}

function renderStarsHtml(stars) {
  const n = Math.max(1, Math.min(5, Number(stars) || 5));
  return "&#9733;".repeat(n) + "&#9734;".repeat(5 - n);
}

function buildPreRenderedCards(reviews) {
  return reviews
    .slice(0, 3)
    .map((item) => {
      const bodyHtml = item.text
        ? `\n        <p class="clean-review-body">${escapeHtml(item.text)}</p>`
        : "";
      return `      <article class="clean-review-item">
        <div class="clean-review-top">
          <div class="clean-review-author">
            <div class="clean-avatar-circle">
              ${USER_AVATAR_SVG}
            </div>
            <div class="clean-author-meta">
              <span class="clean-author-name">${escapeHtml(item.name)}</span>
              <span class="clean-condition-pill">${escapeHtml(item.tag)}</span>
            </div>
          </div>
          <div class="clean-review-date-stars">
            <span class="clean-review-date">${escapeHtml(item.date)}</span>
            <span class="clean-stars">${renderStarsHtml(item.stars)}</span>
          </div>
        </div>${bodyHtml}
      </article>`;
    })
    .join("\n\n");
}

function replaceBetweenMarkers(source, startMarker, endMarker, replacement) {
  const startIdx = source.indexOf(startMarker);
  const endIdx = source.indexOf(endMarker);
  if (startIdx === -1 || endIdx === -1 || endIdx <= startIdx) {
    throw new Error(`Markers not found in index.html: ${startMarker} ... ${endMarker}`);
  }
  return (
    source.slice(0, startIdx + startMarker.length) +
    replacement +
    source.slice(endIdx)
  );
}

function updateIndexHtml(html, { averageRating, totalReviewCount, reviews }) {
  const ratingStr =
    typeof averageRating === "number" ? averageRating.toFixed(1) : "5.0";
  const countNum =
    typeof totalReviewCount === "number" ? totalReviewCount : reviews.length;
  const countLabel = `${countNum} Google ${countNum === 1 ? "review" : "reviews"}`;

  let updated = html;

  updated = updated.replace(
    /(<strong class="g-score">)[^<]*(<\/strong>)/,
    `$1${ratingStr}$2`
  );
  updated = updated.replace(
    /(<span class="g-count-text">)[^<]*(<\/span>)/,
    `$1${countLabel}$2`
  );

  const preRenderedHtml = `\n${buildPreRenderedCards(reviews)}\n    </div>`;
  updated = replaceBetweenMarkers(
    updated,
    "<!-- GBP_REVIEWS_HTML_START -->",
    "<!-- GBP_REVIEWS_HTML_END -->",
    preRenderedHtml
  );

  const totalPages = Math.max(1, Math.ceil(reviews.length / 3));
  const pageButtons = Array.from({ length: totalPages }, (_, idx) => {
    const p = idx + 1;
    return `        <button type="button" class="rev-page-num${p === 1 ? " is-active" : ""}" data-page="${p}">${p}</button>`;
  }).join("\n");

  updated = updated.replace(
    /(<div class="rev-page-numbers" id="revPageNumbers">)[\s\S]*?(<\/div>)/,
    `$1\n${pageButtons}\n      $2`
  );

  const showingEnd = Math.min(3, reviews.length);
  updated = updated.replace(
    /(<div class="reviews-status-subtext" id="revStatusSubtext">)[\s\S]*?(<\/div>)/,
    `$1\n      Showing 1–${showingEnd} of ${reviews.length} verified patient reviews\n    $2`
  );

  const serializedReviews = `\n    var allReviews = ${JSON.stringify(reviews, null, 2)
    .replace(/<\//g, "<\\/")
    .replace(/\n/g, "\n    ")};\n    `;
  updated = replaceBetweenMarkers(
    updated,
    "/* GBP_REVIEWS_DATA_START */",
    "/* GBP_REVIEWS_DATA_END */",
    serializedReviews
  );

  return updated;
}

async function main() {
  const config = getEnvConfig();
  const accessToken = await getAccessToken(config);
  const { reviews: rawReviews, averageRating, totalReviewCount } =
    await fetchAllReviews({
      accessToken,
      accountId: config.accountId,
      locationId: config.locationId,
    });

  if (!rawReviews || rawReviews.length === 0) {
    console.warn("No reviews returned by GBP API; keeping existing reviews unchanged.");
    return;
  }

  const normalized = normalizeReviews(rawReviews);

  await mkdir(path.dirname(SNAPSHOT_PATH), { recursive: true });
  await writeFile(
    SNAPSHOT_PATH,
    JSON.stringify(
      {
        syncedAt: new Date().toISOString(),
        averageRating,
        totalReviewCount,
        reviews: normalized,
      },
      null,
      2
    ) + "\n",
    "utf8"
  );

  const currentHtml = await readFile(INDEX_PATH, "utf8");
  const nextHtml = updateIndexHtml(currentHtml, {
    averageRating,
    totalReviewCount,
    reviews: normalized,
  });

  if (nextHtml === currentHtml) {
    console.log("index.html reviews are already up to date.");
    return;
  }

  await writeFile(INDEX_PATH, nextHtml, "utf8");
  console.log(
    `Synced ${normalized.length} real GBP reviews (rating ${averageRating?.toFixed(1)}, total ${totalReviewCount}).`
  );
}

main().catch((err) => {
  console.error("GBP sync error:", err.message);
  process.exit(1);
});
