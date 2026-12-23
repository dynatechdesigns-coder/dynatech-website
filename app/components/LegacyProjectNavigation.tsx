"use client";

import { useEffect } from "react";

export default function LegacyProjectNavigation({ destinations }: { destinations: Record<string, string> }) {
  useEffect(() => {
    function followLegacyLink() {
      let id: string;
      try {
        id = decodeURIComponent(window.location.hash.slice(1));
      } catch {
        return;
      }
      if (Object.hasOwn(destinations, id)) window.location.replace(destinations[id]);
    }

    followLegacyLink();
    window.addEventListener("hashchange", followLegacyLink);
    return () => window.removeEventListener("hashchange", followLegacyLink);
  }, [destinations]);

  return null;
}
