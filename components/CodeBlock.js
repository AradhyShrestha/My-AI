"use client";
import { useState } from "react";

export default function CodeBlock({ children }) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(children);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="relative group">
      <button
        onClick={copyToClipboard}
        className="absolute top-2 right-2 px-2 py-1 text-xs rounded-md bg-cyan-500/20 backdrop-blur-xl border border-cyan-400/30 opacity-0 group-hover:opacity-100 transition text-cyan-300 hover:bg-cyan-500/30"
      >
        {copied ? "Copied!" : "Copy"}
      </button>

      <pre className="rounded-xl p-4 bg-black/60 border border-cyan-400/20 overflow-x-auto">
        <code>{children}</code>
      </pre>
    </div>
  );
}
