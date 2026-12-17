import {
  CheckCircle2,
  Code2,
  ExternalLink,
  EyeOff,
  Globe,
  Lock,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  BRAND_URLS,
  EXTENSION_NAME,
  EXTENSION_VERSION,
  PARENT_GROUP_NAME,
  SOCIAL_APP_NAME,
} from "../../config/brand";

function openExternal(url: string) {
  if (typeof chrome !== "undefined" && chrome.tabs?.create) {
    void chrome.tabs.create({ url });
  } else {
    window.open(url, "_blank", "noopener,noreferrer");
  }
}

export function FamilyTab() {
  const socialLinks = [
    { label: "YouTube", url: BRAND_URLS.youtube },
    { label: "Instagram", url: BRAND_URLS.instagram },
    { label: "X (Twitter)", url: BRAND_URLS.xTwitter },
    { label: "Community Hub", url: BRAND_URLS.communityHub },
  ];

  return (
    <div className="flex h-full flex-col justify-between overflow-y-auto px-3.5 py-3.5">
      <div className="space-y-3.5">
        {/* Intro */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3.5">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-cyan-400" />
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Ecosystem Family
            </h2>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
            {EXTENSION_NAME} and {SOCIAL_APP_NAME} are built together under{" "}
            <span className="font-semibold text-slate-200">
              {PARENT_GROUP_NAME}
            </span>{" "}
            to bring verified-human, pseudonym-only conversations to the open
            web.
          </p>
        </div>

        {/* SuDO Card */}
        <div className="rounded-xl border border-cyan-500/25 bg-gradient-to-br from-slate-900 to-slate-950 p-3.5">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="inline-flex items-center rounded-md bg-cyan-500/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-cyan-300">
                Social App
              </span>
              <h3 className="mt-1.5 text-sm font-bold text-white">
                {SOCIAL_APP_NAME}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                Pseudonym-only, verified-human social platform with
                generation-aware discourse and zero bot amplification.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => openExternal(BRAND_URLS.sudoHome)}
            className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300"
          >
            <span>Visit {SOCIAL_APP_NAME}</span>
            <ExternalLink className="h-3 w-3" />
          </button>
        </div>

        {/* ToDO Card */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center rounded-md bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-emerald-300">
              Browser Companion
            </span>
            <span className="font-mono text-[11px] text-slate-500">
              v{EXTENSION_VERSION}
            </span>
          </div>
          <h3 className="mt-1.5 text-sm font-bold text-white">
            {EXTENSION_NAME}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-400">
            Open-source Manifest V3 companion that surfaces {SOCIAL_APP_NAME}{" "}
            threads on supported sites without tracking your browsing history.
          </p>
          <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>Minimal Permissions Verified</span>
          </div>
        </div>

        {/* Trust & Transparency */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-3.5">
          <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-300">
            <Lock className="h-3.5 w-3.5 text-cyan-400" />
            <span>Trust & Transparency</span>
          </h3>

          <div className="mt-2.5 space-y-2 text-xs">
            <button
              type="button"
              onClick={() => openExternal(BRAND_URLS.githubRepo)}
              className="flex w-full items-center justify-between rounded-lg border border-slate-800/80 bg-slate-950/60 px-3 py-2 text-left text-slate-300 transition hover:border-slate-700 hover:text-white"
            >
              <span className="inline-flex items-center gap-2">
                <Code2 className="h-3.5 w-3.5 text-slate-400" />
                Open-Source GitHub Repo
              </span>
              <ExternalLink className="h-3 w-3 text-slate-500" />
            </button>

            <button
              type="button"
              onClick={() => openExternal(BRAND_URLS.privacyPolicy)}
              className="flex w-full items-center justify-between rounded-lg border border-slate-800/80 bg-slate-950/60 px-3 py-2 text-left text-slate-300 transition hover:border-slate-700 hover:text-white"
            >
              <span className="inline-flex items-center gap-2">
                <EyeOff className="h-3.5 w-3.5 text-emerald-400" />
                Privacy Promise (Zero Raw URL Logging)
              </span>
              <ExternalLink className="h-3 w-3 text-slate-500" />
            </button>

            <button
              type="button"
              onClick={() => openExternal(BRAND_URLS.humanVerification)}
              className="flex w-full items-center justify-between rounded-lg border border-slate-800/80 bg-slate-950/60 px-3 py-2 text-left text-slate-300 transition hover:border-slate-700 hover:text-white"
            >
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-3.5 w-3.5 text-cyan-400" />
                Human-Verification Overview
              </span>
              <ExternalLink className="h-3 w-3 text-slate-500" />
            </button>
          </div>
        </div>

        {/* Community & Social Links */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-3.5">
          <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-300">
            <Globe className="h-3.5 w-3.5 text-cyan-400" />
            <span>Community & Social</span>
          </h3>
          <div className="mt-2.5 grid grid-cols-2 gap-2">
            {socialLinks.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => openExternal(item.url)}
                className="flex items-center justify-between rounded-lg border border-slate-800/80 bg-slate-950/60 px-2.5 py-2 text-xs text-slate-300 transition hover:border-slate-700 hover:text-white"
              >
                <span>{item.label}</span>
                <ExternalLink className="h-3 w-3 text-slate-500" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Seal */}
      <footer className="mt-4 flex flex-col items-center justify-center border-t border-slate-800/70 pt-3 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-slate-900/80 px-3 py-1 text-[11px] font-semibold tracking-wide text-slate-300">
          {SOCIAL_APP_NAME} × {EXTENSION_NAME}
        </span>
        {/*
          Optional unified group seal once PARENT_GROUP_NAME is finalized:
          <span className="mt-1 text-[10px] text-slate-500">Part of {PARENT_GROUP_NAME}</span>
        */}
      </footer>
    </div>
  );
}
