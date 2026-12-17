/**
 * Privacy-Safe URL Normalization & SHA-256 Hashing
 *
 * Normalizes a URL by stripping common tracking query parameters and
 * hash fragments, then computes a SHA-256 hex digest. Raw URLs are never
 * persisted or transmitted to the SuDO backend.
 */

const TRACKING_PARAMS = new Set([
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "fbclid",
  "gclid",
  "igshid",
  "mc_cid",
  "mc_eid",
  "si",
  "feature",
]);

export function normalizeUrlForHash(rawUrl: string): {
  normalizedUrl: string;
  domain: string;
} {
  const parsed = new URL(rawUrl);
  const cleanParams = new URLSearchParams();

  parsed.searchParams.forEach((value, key) => {
    if (!TRACKING_PARAMS.has(key.toLowerCase())) {
      cleanParams.append(key, value);
    }
  });

  // Sort params for deterministic hashing
  cleanParams.sort();

  const cleanHost = parsed.hostname.replace(/^www\./, "").toLowerCase();
  const cleanPath =
    parsed.pathname.length > 1 ? parsed.pathname.replace(/\/+$/, "") : "/";
  const queryString = cleanParams.toString();

  const normalizedUrl = `https://${cleanHost}${cleanPath}${
    queryString ? `?${queryString}` : ""
  }`;

  return { normalizedUrl, domain: cleanHost };
}

export async function hashNormalizedUrl(normalizedUrl: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(normalizedUrl);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}
