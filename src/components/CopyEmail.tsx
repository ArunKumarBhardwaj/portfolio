import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyEmail({
  email,
  className = "",
}: {
  email: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      className={`inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2.5 text-sm text-foreground transition-colors hover:border-border-strong cursor-pointer ${className}`}
    >
      <span aria-live="polite" className="inline-flex items-center gap-2">
        {copied ? (
          <>
            <Check className="h-4 w-4 text-status" aria-hidden /> Copied
          </>
        ) : (
          <>
            <Copy className="h-4 w-4 text-muted" aria-hidden /> Copy email
          </>
        )}
      </span>
    </button>
  );
}
