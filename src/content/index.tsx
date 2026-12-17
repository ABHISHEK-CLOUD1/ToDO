import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { EXTENSION_NAME, SOCIAL_APP_NAME } from "../config/brand";

const HOST_ELEMENT_ID = "todo-sudo-floating-pill-host";
const DISMISS_SESSION_KEY = "todo_pill_dismissed";

const SHADOW_STYLES = `
  :host {
    all: initial;
    position: fixed;
    bottom: 20px;
    right: 20px;
    z-index: 2147483647;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter, sans-serif;
  }

  .pill-wrapper {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 12px 8px 10px;
    border-radius: 9999px;
    background: rgba(15, 23, 42, 0.94);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid rgba(6, 182, 212, 0.35);
    box-shadow: 0 10px 28px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(255, 255, 255, 0.05) inset;
    color: #f8fafc;
    cursor: pointer;
    user-select: none;
    transition: transform 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease;
  }

  .pill-wrapper:hover {
    transform: translateY(-2px);
    border-color: rgba(6, 182, 212, 0.7);
    box-shadow: 0 14px 32px rgba(0, 0, 0, 0.55), 0 0 16px rgba(6, 182, 212, 0.2);
  }

  .brand-badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 3px 8px;
    border-radius: 9999px;
    background: linear-gradient(135deg, #06b6d4, #0284c7);
    color: #082f49;
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 0.04em;
    line-height: 1;
  }

  .pill-copy {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .pill-title {
    font-size: 12px;
    font-weight: 600;
    color: #f1f5f9;
    line-height: 1.2;
  }

  .pill-sub {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 11px;
    color: #94a3b8;
    line-height: 1.2;
  }

  .live-dot {
    width: 6px;
    height: 6px;
    border-radius: 9999px;
    background: #10b981;
    box-shadow: 0 0 8px #10b981;
    flex-shrink: 0;
  }

  .dismiss-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 20px;
    height: 20px;
    margin-left: 2px;
    border: none;
    border-radius: 9999px;
    background: rgba(148, 163, 184, 0.14);
    color: #cbd5e1;
    font-size: 13px;
    line-height: 1;
    cursor: pointer;
    transition: background 0.15s ease, color 0.15s ease;
  }

  .dismiss-btn:hover {
    background: rgba(248, 113, 113, 0.22);
    color: #fca5a5;
  }
`;

function FloatingPill() {
  const [dismissed, setDismissed] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(DISMISS_SESSION_KEY) === "1";
    } catch {
      return false;
    }
  });

  if (dismissed) return null;

  const handleOpenPanel = () => {
    chrome.runtime.sendMessage({ type: "OPEN_SIDE_PANEL" });
  };

  const handleDismiss = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    try {
      sessionStorage.setItem(DISMISS_SESSION_KEY, "1");
    } catch {
      // Ignore storage errors in restricted frames
    }
    setDismissed(true);
  };

  return (
    <div
      className="pill-wrapper"
      role="button"
      tabIndex={0}
      aria-label={`${EXTENSION_NAME} • Discuss on ${SOCIAL_APP_NAME}`}
      onClick={handleOpenPanel}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleOpenPanel();
        }
      }}
    >
      <span className="brand-badge">{EXTENSION_NAME}</span>
      <div className="pill-copy">
        <span className="pill-title">
          {EXTENSION_NAME} • Discuss on {SOCIAL_APP_NAME}
        </span>
        <span className="pill-sub">
          <span className="live-dot" aria-hidden="true" />
          <span>24 humans debating</span>
        </span>
      </div>
      <button
        type="button"
        className="dismiss-btn"
        aria-label={`Dismiss ${EXTENSION_NAME} pill`}
        title="Dismiss for this session"
        onClick={handleDismiss}
      >
        ×
      </button>
    </div>
  );
}

function mountFloatingPill() {
  if (document.getElementById(HOST_ELEMENT_ID)) return;

  const host = document.createElement("div");
  host.id = HOST_ELEMENT_ID;
  document.body.appendChild(host);

  const shadowRoot = host.attachShadow({ mode: "open" });

  const styleEl = document.createElement("style");
  styleEl.textContent = SHADOW_STYLES;
  shadowRoot.appendChild(styleEl);

  const mountPoint = document.createElement("div");
  shadowRoot.appendChild(mountPoint);

  createRoot(mountPoint).render(
    <React.StrictMode>
      <FloatingPill />
    </React.StrictMode>
  );
}

if (document.body) {
  mountFloatingPill();
} else {
  window.addEventListener("DOMContentLoaded", mountFloatingPill, { once: true });
}
