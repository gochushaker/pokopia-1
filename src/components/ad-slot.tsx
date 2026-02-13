"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

const AD_CLIENT = "ca-pub-9456511687786459";
const AD_SLOT = process.env.NEXT_PUBLIC_ADSENSE_SLOT_HOME;

export default function AdSlot() {
  useEffect(() => {
    if (!AD_SLOT) return;

    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ignore duplicate push errors during hydration/re-render.
    }
  }, []);

  if (!AD_SLOT) {
    return <p className="muted">광고 슬롯 ID를 설정하면 이 영역에 광고가 표시됩니다.</p>;
  }

  return (
    <div>
      <p className="muted">광고</p>
      <ins
        className="adsbygoogle"
        style={{ display: "block", minHeight: 120 }}
        data-ad-client={AD_CLIENT}
        data-ad-slot={AD_SLOT}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
