"use client";

import { useState } from "react";

export default function CopyCode({ code, brand }: { code: string; brand: string }) {
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setStatus("Copied!");
    } catch {
      setStatus("Select the code to copy it.");
    }
  }
  return <div className="code-row"><code>{code}</code><button type="button" onClick={copy} aria-label={`Copy ${brand} code ${code}`}>Copy code</button><span className="copy-status" role="status">{status}</span></div>;
}
