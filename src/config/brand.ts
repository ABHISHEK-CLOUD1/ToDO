/**
 * Centralized Brand & Ecosystem Configuration
 *
 * Update `PARENT_GROUP_NAME` and placeholder URLs in this single file
 * once the unified parent brand and production domains are finalized.
 */

export const EXTENSION_NAME = "ToDO";
export const SOCIAL_APP_NAME = "SuDO";
export const PARENT_GROUP_NAME = "[Group Name]";

export const EXTENSION_VERSION = "0.1.0";

export const BRAND_URLS = {
  // Core platform
  sudoHome: "https://sudo.example.com",
  sudoThreadBase: "https://sudo.example.com/t",

  // Trust & Open Source
  githubRepo: "https://github.com/example/todo-extension",
  privacyPolicy: "https://sudo.example.com/privacy",
  humanVerification: "https://sudo.example.com/trust/human-verification",

  // Community & Social Channels
  youtube: "https://youtube.com/@sudo_placeholder",
  instagram: "https://instagram.com/sudo_placeholder",
  xTwitter: "https://x.com/sudo_placeholder",
  communityHub: "https://sudo.example.com/community",
} as const;
