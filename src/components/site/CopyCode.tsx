"use client";

import { useEffect, useState } from "react";

/** The invite code, copied with one tap. The code stays selectable if copying is not allowed. */
export function CopyCode({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(t);
  }, [copied]);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
    } catch {
      /* the code is still on screen to copy by hand */
    }
  };
  return (
    <div className="mt-10 flex w-full items-center justify-between gap-4 rounded-[10px] bg-lime p-6 text-ink">
      <div>
        <p className="text-[15px] font-medium">Your invite code</p>
        <p className="mt-1 select-all text-[40px] font-medium leading-none tracking-[-0.02em]">{code}</p>
      </div>
      <button type="button" onClick={copy} className="min-h-[44px] rounded-full bg-ink px-5 text-[15px] text-lime" aria-live="polite">
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}
