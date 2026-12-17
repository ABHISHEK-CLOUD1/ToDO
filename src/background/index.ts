import { hashNormalizedUrl, normalizeUrlForHash } from "../utils/urlHash";

const SIDEPANEL_PORT_NAME = "todo-sidepanel";
const connectedPanels = new Set<chrome.runtime.Port>();

export interface PageContextMessage {
  type: "PAGE_CONTEXT_UPDATED";
  urlHash: string;
  domain: string;
}

// Open the side panel when the user clicks the extension toolbar icon
chrome.sidePanel
  .setPanelBehavior({ openPanelOnActionClick: true })
  .catch((err) => {
    console.error("[ToDO] Failed to set sidePanel behavior:", err);
  });

async function computeActiveTabContext(): Promise<PageContextMessage | null> {
  try {
    const [tab] = await chrome.tabs.query({
      active: true,
      lastFocusedWindow: true,
    });

    if (!tab?.url || !/^https?:\/\//i.test(tab.url)) {
      return null;
    }

    const { normalizedUrl, domain } = normalizeUrlForHash(tab.url);
    const urlHash = await hashNormalizedUrl(normalizedUrl);

    return {
      type: "PAGE_CONTEXT_UPDATED",
      urlHash,
      domain,
    };
  } catch {
    return null;
  }
}

async function broadcastActiveTabContext(): Promise<void> {
  if (connectedPanels.size === 0) return;
  const context = await computeActiveTabContext();
  if (!context) return;

  for (const port of connectedPanels) {
    try {
      port.postMessage(context);
    } catch {
      connectedPanels.delete(port);
    }
  }
}

// Track side panel lifecycle via long-lived port connection
chrome.runtime.onConnect.addListener((port) => {
  if (port.name !== SIDEPANEL_PORT_NAME) return;

  connectedPanels.add(port);
  void broadcastActiveTabContext();

  port.onDisconnect.addListener(() => {
    connectedPanels.delete(port);
  });
});

// Listen for tab URL changes ONLY when at least one side panel is open
chrome.tabs.onUpdated.addListener((_tabId, changeInfo, tab) => {
  if (connectedPanels.size === 0) return;
  if (!tab.active) return;
  if (changeInfo.url || changeInfo.status === "complete") {
    void broadcastActiveTabContext();
  }
});

chrome.tabs.onActivated.addListener(() => {
  if (connectedPanels.size === 0) return;
  void broadcastActiveTabContext();
});

// Handle opt-in open requests from the floating pill content script
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message?.type === "OPEN_SIDE_PANEL" && sender.tab?.id) {
    chrome.sidePanel
      .open({ tabId: sender.tab.id })
      .then(() => sendResponse({ ok: true }))
      .catch((err) => {
        console.error("[ToDO] Failed to open side panel:", err);
        sendResponse({ ok: false });
      });
    return true;
  }

  if (message?.type === "REQUEST_PAGE_CONTEXT") {
    void computeActiveTabContext().then((ctx) => sendResponse(ctx));
    return true;
  }

  return false;
});
