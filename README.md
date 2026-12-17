# ToDO — Companion for SuDO

**ToDO** is the official, privacy-safe Chrome Extension (Manifest V3) companion for **SuDO**, a pseudonym-only, verified-human social platform.

When browsing supported sites (`reddit.com`, `x.com`, `youtube.com`), ToDO offers an opt-in floating pill and a Chrome Side Panel displaying generation-color-coded discussions on SuDO tied to the current page's SHA-256 URL hash—without storing raw browsing history.

---

## Privacy & Chrome Web Store Compliance

- **Minimal Permissions:** Uses only `activeTab`, `sidePanel`, and `storage`. No `webNavigation`, `browsingData`, `declarativeNetRequest`, or `<all_urls>` host permissions.
- **Zero Raw URL Logging:** URLs are normalized (stripping `utm_*` and tracking parameters) and hashed locally with SHA-256 before querying the SuDO API.
- **Active-Only Listeners:** The background service worker tracks tab URL changes only while the side panel is open.
- **Shadow DOM Isolation:** The optional floating pill renders inside an open Shadow DOM so it never collides with host page styles.

---

## Project Structure

```text
ToDO/
├── public/
│   ├── icons/                # Extension icons (16, 48, 128)
│   └── manifest.json         # Manifest V3 configuration
├── src/
│   ├── background/
│   │   └── index.ts          # Service worker: sidePanel behavior & SHA-256 URL hashing
│   ├── config/
│   │   └── brand.ts          # Centralized brand constants (EXTENSION_NAME, SOCIAL_APP_NAME, PARENT_GROUP_NAME)
│   ├── content/
│   │   └── index.tsx         # Shadow DOM floating pill on Reddit, X, and YouTube
│   ├── services/
│   │   └── api.ts            # Typed fetchThreadByUrlHash() with local mock fallback
│   ├── sidepanel/
│   │   ├── components/
│   │   │   ├── CommentItem.tsx
│   │   │   ├── FamilyTab.tsx
│   │   │   └── LiveThreadTab.tsx
│   │   ├── App.tsx
│   │   ├── index.css
│   │   └── main.tsx
│   ├── types/
│   │   └── thread.ts         # Cohort colors, emojis, and thread response types
│   └── utils/
│       └── urlHash.ts        # URL normalization & Web Crypto SHA-256 helper
├── sidepanel.html
├── vite.config.ts            # Side panel + background service worker build
├── vite.content.config.ts    # Self-contained IIFE build for MV3 content script
└── package.json
```

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment (optional)

Copy `.env.example` to `.env` and set `VITE_API_BASE_URL` when connecting to a live SuDO backend (for local development with `SuDO` running on port 3000, use `http://localhost:3000/api`). If unset or unreachable, ToDO automatically falls back to local mock thread data.

```bash
cp .env.example .env
```

### 3. Build the extension

```bash
npm run build
```

This runs TypeScript type-checking (`tsc --noEmit`) and outputs the production extension into `dist/`.

### 4. Load unpacked in Chrome

1. Open `chrome://extensions` in Google Chrome.
2. Enable **Developer mode** (top-right toggle).
3. Click **Load unpacked** and select the `dist/` folder inside `ToDO`.
4. Pin **ToDO — Companion for SuDO** or visit `reddit.com`, `x.com`, or `youtube.com` to see the opt-in floating pill.

---

## Brand Configuration

All brand names and ecosystem links live in `src/config/brand.ts`. Update `PARENT_GROUP_NAME` and `BRAND_URLS` in that single file once the unified group name and production URLs are finalized.
