import { useEffect, useState } from "react";
import { Globe, ShieldCheck } from "lucide-react";
import type { PageContextMessage } from "../background/index";
import { EXTENSION_NAME, SOCIAL_APP_NAME } from "../config/brand";
import { fetchThreadByUrlHash } from "../services/api";
import type { SuDOThreadResponse } from "../types/thread";
import { hashNormalizedUrl, normalizeUrlForHash } from "../utils/urlHash";
import { FamilyTab } from "./components/FamilyTab";
import { LiveThreadTab } from "./components/LiveThreadTab";

type ActiveTab = "thread" | "family";

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("thread");
  const [domain, setDomain] = useState<string>("reddit.com");
  const [thread, setThread] = useState<SuDOThreadResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let mounted = true;

    async function loadThreadForHash(urlHash: string) {
      setLoading(true);
      const result = await fetchThreadByUrlHash(urlHash);
      if (mounted) {
        setThread(result);
        setLoading(false);
      }
    }

    // Connect to background service worker so it only listens for tab updates while open
    if (typeof chrome !== "undefined" && chrome.runtime?.connect) {
      const port = chrome.runtime.connect({ name: "todo-sidepanel" });

      port.onMessage.addListener((msg: PageContextMessage) => {
        if (msg?.type === "PAGE_CONTEXT_UPDATED") {
          setDomain(msg.domain);
          void loadThreadForHash(msg.urlHash);
        }
      });

      return () => {
        mounted = false;
        port.disconnect();
      };
    }

    // Fallback when previewing outside Chrome Extension environment
    (async () => {
      const { normalizedUrl, domain: fallbackDomain } = normalizeUrlForHash(
        "https://reddit.com/r/technology/comments/preview"
      );
      const fallbackHash = await hashNormalizedUrl(normalizedUrl);
      if (mounted) {
        setDomain(fallbackDomain);
        await loadThreadForHash(fallbackHash);
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="flex h-screen w-full flex-col bg-slate-950 text-slate-100">
      {/* Branded Header */}
      <header className="border-b border-slate-800/80 bg-slate-950/95 px-3.5 pt-3 pb-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-6 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 to-sky-500 px-2 text-xs font-black tracking-wide text-slate-950">
              {EXTENSION_NAME}
            </span>
            <span className="rounded-full border border-slate-800 bg-slate-900 px-2 py-0.5 text-[10px] font-semibold text-slate-300">
              for {SOCIAL_APP_NAME}
            </span>
          </div>

          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
            <ShieldCheck className="h-3 w-3" />
            Verified Human • Zero Bots
          </span>
        </div>

        <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-400">
          <Globe className="h-3.5 w-3.5 text-slate-500" />
          <span className="truncate font-mono text-[11px] text-slate-300">
            {domain}
          </span>
        </div>

        {/* Tab Switcher */}
        <div className="mt-3 grid grid-cols-2 gap-1 rounded-xl border border-slate-800/90 bg-slate-900/70 p-1">
          <button
            type="button"
            onClick={() => setActiveTab("thread")}
            className={`rounded-lg py-1.5 text-xs font-semibold transition ${
              activeTab === "thread"
                ? "bg-slate-800 text-white shadow-sm"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Live Thread
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("family")}
            className={`rounded-lg py-1.5 text-xs font-semibold transition ${
              activeTab === "family"
                ? "bg-slate-800 text-white shadow-sm"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Family
          </button>
        </div>
      </header>

      {/* Active Tab Body */}
      <main className="min-h-0 flex-1">
        {activeTab === "thread" ? (
          <LiveThreadTab thread={thread} loading={loading} />
        ) : (
          <FamilyTab />
        )}
      </main>
    </div>
  );
}
