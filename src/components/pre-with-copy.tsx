"use client";

import type { ComponentProps } from "react";
import { useState } from "react";

type PreWithCopyProps = ComponentProps<"pre">;

export default function PreWithCopy(props: PreWithCopyProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    const text = extractText(props.children);
    if (!text.trim()) return;

    await navigator.clipboard.writeText(text);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  }

  return (
    <div className="code-block">
      <button type="button" className="copy-button" onClick={handleCopy}>
        {copied ? "已复制" : "复制"}
      </button>
      <pre {...props} />
    </div>
  );
}

function extractText(node: unknown): string {
  if (typeof node === "string") return node;
  if (typeof node === "number") return String(node);
  if (!node || typeof node !== "object") return "";

  const maybe = node as { props?: { children?: unknown } };
  const children = maybe.props?.children;

  if (Array.isArray(children)) {
    return children.map((child) => extractText(child)).join("");
  }

  return extractText(children);
}
