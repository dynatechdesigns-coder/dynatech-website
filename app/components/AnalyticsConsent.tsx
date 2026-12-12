"use client";

import { createContext, useContext, useEffect, useRef, useState, type MouseEvent } from "react";
import { usePathname } from "next/navigation";
import {
  analyticsVisitKey,
  browserOptsOutOfAnalytics,
  permitsAnalytics,
  readAnalyticsPreference,
  saveAnalyticsPreference,
  type AnalyticsPreference,
} from "@/lib/analyticsConsent";
import { brandName, legalPages } from "@/lib/site";
import VisitorTracker from "./VisitorTracker";

const PrivacySettingsContext = createContext<(trigger: HTMLAnchorElement) => void>(() => {});
function clearVisitTimestamp() {
  try { sessionStorage.removeItem(analyticsVisitKey); } catch { /* Storage can be disabled. */ }
}

export function PrivacySettingsLink() {
  const openSettings = useContext(PrivacySettingsContext);

  function open(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    openSettings(event.currentTarget);
  }

  return <a href={`${legalPages.privacy.href}#analytics-and-cookies`} onClick={open}>Privacy Settings</a>;
}

export default function AnalyticsConsent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const inAdmin = pathname.startsWith("/admin");
  const [preference, setPreference] = useState<AnalyticsPreference | null>();
  const [browserOptOut, setBrowserOptOut] = useState(false);
  const [editing, setEditing] = useState(false);
  const trigger = useRef<HTMLAnchorElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const channel = useRef<BroadcastChannel>(null);
  const allowed = !inAdmin && preference === "accepted" && !browserOptOut;

  useEffect(() => {
    function syncPreference() {
      setPreference(readAnalyticsPreference());
      setBrowserOptOut(browserOptsOutOfAnalytics());

      if (!permitsAnalytics()) clearVisitTimestamp();
    }

    syncPreference();
    window.addEventListener("focus", syncPreference);
    window.addEventListener("pageshow", syncPreference);
    if (typeof BroadcastChannel !== "undefined") {
      channel.current = new BroadcastChannel("dl-privacy-preference");
      channel.current.addEventListener("message", syncPreference);
    }
    return () => {
      window.removeEventListener("focus", syncPreference);
      window.removeEventListener("pageshow", syncPreference);
      channel.current?.close();
      channel.current = null;
    };
  }, []);

  useEffect(() => {
    if (editing) heading.current?.focus();
  }, [editing]);

  function closeSettings() {
    setEditing(false);
    trigger.current?.focus();
    trigger.current = null;
  }

  function choose(next: AnalyticsPreference) {
    saveAnalyticsPreference(next);
    // If preference cookies are blocked, keep tracking off for this visit.
    const saved = readAnalyticsPreference();
    setPreference(saved === next ? next : "rejected");
    if (next === "rejected") clearVisitTimestamp();
    channel.current?.postMessage("changed");
    closeSettings();
  }

  return (
    <PrivacySettingsContext.Provider value={(link) => { trigger.current = link; setEditing(true); }}>
      {!inAdmin && (preference === null || editing) && (
        <section className="analytics-consent" aria-labelledby="analytics-consent-title">
          <div>
            <h2 id="analytics-consent-title" ref={heading} tabIndex={-1}>Optional analytics</h2>
            <p>
              {brandName} uses an optional visitor counter to measure site traffic.
              You can change your choice anytime in Privacy Settings.
              {" "}<a href={`${legalPages.privacy.href}#analytics-and-cookies`}>Privacy Policy</a>
            </p>
            {browserOptOut && <p>Your browser&apos;s privacy signal keeps analytics off.</p>}
          </div>
          <div className="analytics-consent-actions">
            <button type="button" className="btn btn-ghost" onClick={() => choose("accepted")}>Accept</button>
            <button type="button" className="btn btn-ghost" onClick={() => choose("rejected")}>Reject</button>
            {editing && preference !== null && <button type="button" className="analytics-consent-close" onClick={closeSettings}>Close settings</button>}
          </div>
        </section>
      )}
      {children}
      {allowed && <VisitorTracker />}
    </PrivacySettingsContext.Provider>
  );
}
