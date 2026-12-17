import { BRAND_URLS } from "../config/brand";
import type { SuDOThreadResponse, ThreadComment } from "../types/thread";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL as string | undefined;

const MOCK_COMMENTS: ThreadComment[] = [
  {
    id: "c-1",
    pseudonym: "velvet_horizon",
    generation: "Millennial",
    verifiedHuman: true,
    timestamp: "12m ago",
    body: "The comment section on the original post feels 70% automated engagement bait. Nice to actually read human takes without rage-farming.",
    upvotes: 42,
    replies: [
      {
        id: "c-1-1",
        pseudonym: "neon_pixel_99",
        generation: "Gen Z",
        verifiedHuman: true,
        timestamp: "8m ago",
        body: "fr, half the top replies on X right now are just blue-check bots quoting the same 3 phrases. Cohort color coding makes it way easier to see where people are actually coming from.",
        upvotes: 29,
        replies: [
          {
            id: "c-1-1-1",
            pseudonym: "analog_tape74",
            generation: "Gen X",
            verifiedHuman: true,
            timestamp: "4m ago",
            body: "Reminds me of early forum days before algorithms optimized for outrage. Pseudonyms + proof-of-humanity is the right balance.",
            upvotes: 17,
          },
        ],
      },
    ],
  },
  {
    id: "c-2",
    pseudonym: "quiet_oak_58",
    generation: "Boomer",
    verifiedHuman: true,
    timestamp: "24m ago",
    body: "I appreciate that I can disagree with younger folks here without either side assuming the other is a paid troll or a bot.",
    upvotes: 35,
    replies: [
      {
        id: "c-2-1",
        pseudonym: "mint_cobalt",
        generation: "Gen Z",
        verifiedHuman: true,
        timestamp: "19m ago",
        body: "Respect. Seeing the generation tag actually makes me slow down and read the context instead of firing off a snarky reply.",
        upvotes: 21,
      },
    ],
  },
  {
    id: "c-3",
    pseudonym: "cassette_echo",
    generation: "Gen X",
    verifiedHuman: true,
    timestamp: "31m ago",
    body: "Has anyone checked if the source linked in this thread holds up? The headline skips the nuance in paragraph four.",
    upvotes: 19,
  },
];

function buildMockThread(urlHash: string): SuDOThreadResponse {
  const shortHash = urlHash.slice(0, 12);
  return {
    urlHash,
    threadUrl: `${BRAND_URLS.sudoThreadBase}/${shortHash}`,
    participantCount: 24,
    topicSummary: "Verified-human discussion linked to this page",
    isMockFallback: true,
    comments: MOCK_COMMENTS,
  };
}

/**
 * Fetches the SuDO discussion thread associated with a SHA-256 URL hash.
 * Falls back cleanly to local mock data when `VITE_API_BASE_URL` is unset
 * or unreachable, so the extension works out-of-the-box during development.
 */
export async function fetchThreadByUrlHash(
  urlHash: string
): Promise<SuDOThreadResponse> {
  if (!API_BASE_URL) {
    return buildMockThread(urlHash);
  }

  try {
    const endpoint = `${API_BASE_URL.replace(/\/+$/, "")}/v1/threads/${encodeURIComponent(
      urlHash
    )}`;
    const response = await fetch(endpoint, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`SuDO API responded with ${response.status}`);
    }

    const data = (await response.json()) as Omit<
      SuDOThreadResponse,
      "isMockFallback"
    >;
    return {
      ...data,
      isMockFallback: false,
    };
  } catch {
    // Graceful fallback so the UI remains functional offline or pre-backend
    return buildMockThread(urlHash);
  }
}
