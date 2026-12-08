import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  ArrowUpRight,
  Briefcase,
  Code2,
  Command,
  FileDown,
  Layers,
  Mail,
  Copy,
  Moon,
  Search,
  Sparkles,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

type Item = {
  id: string;
  label: string;
  group: "Navigate" | "Actions" | "Elsewhere";
  icon: ReactNode;
  hint?: string;
  run: () => void;
};

const icon = "h-4 w-4";

function go(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  history.replaceState(null, "", `#${id}`);
}

function open(href: string) {
  window.open(href, "_blank", "noopener,noreferrer");
}

export function CommandPalette({
  email,
  github,
  linkedin,
  resume,
}: {
  email: string;
  github: string;
  linkedin: string;
  resume: string;
}) {
  const [isOpen, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [isMac, setIsMac] = useState(true);
  const [toast, setToast] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const items: Item[] = useMemo(
    () => [
      { id: "work", label: "Selected work", group: "Navigate", icon: <Layers className={icon} />, run: () => go("work") },
      { id: "capabilities", label: "Capabilities", group: "Navigate", icon: <Sparkles className={icon} />, run: () => go("capabilities") },
      { id: "experience", label: "Experience", group: "Navigate", icon: <Briefcase className={icon} />, run: () => go("experience") },
      { id: "stack", label: "Toolbox", group: "Navigate", icon: <Code2 className={icon} />, run: () => go("stack") },
      { id: "contact", label: "Contact", group: "Navigate", icon: <Mail className={icon} />, run: () => go("contact") },
      {
        id: "copy",
        label: "Copy email address",
        group: "Actions",
        icon: <Copy className={icon} />,
        hint: email,
        run: () => {
          navigator.clipboard?.writeText(email).then(
            () => {
              setToast("Email copied");
              setTimeout(() => setToast(null), 1600);
            },
            () => (window.location.href = `mailto:${email}`),
          );
        },
      },
      { id: "mail", label: "Send an email", group: "Actions", icon: <Mail className={icon} />, run: () => (window.location.href = `mailto:${email}`) },
      {
        id: "resume",
        label: "Download résumé",
        group: "Actions",
        icon: <FileDown className={icon} />,
        hint: "PDF",
        run: () => {
          const a = document.createElement("a");
          a.href = resume;
          a.download = "ARUN_RESUME.pdf";
          a.click();
        },
      },
      {
        id: "theme",
        label: "Toggle theme",
        group: "Actions",
        icon: <Moon className={icon} />,
        run: () => document.querySelector<HTMLButtonElement>("[data-theme-toggle]")?.click(),
      },
      { id: "github", label: "GitHub", group: "Elsewhere", icon: <GithubIcon className={icon} />, run: () => open(github) },
      { id: "linkedin", label: "LinkedIn", group: "Elsewhere", icon: <LinkedinIcon className={icon} />, run: () => open(linkedin) },
    ],
    [email, github, linkedin, resume],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.group.toLowerCase().includes(q) ||
        i.hint?.toLowerCase().includes(q),
    );
  }, [items, query]);

  useEffect(() => {
    setIsMac(/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent));
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setActive(0);
      requestAnimationFrame(() => inputRef.current?.focus());
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [isOpen]);

  useEffect(() => setActive(0), [query]);

  useEffect(() => {
    listRef.current
      ?.querySelector(`[data-index="${active}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const close = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  const runItem = (item: Item | undefined) => {
    if (!item) return;
    setOpen(false);
    // Let the dialog unmount before scrolling / opening.
    requestAnimationFrame(() => item.run());
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (filtered.length ? (a + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) =>
        filtered.length ? (a - 1 + filtered.length) % filtered.length : 0,
      );
    } else if (e.key === "Enter") {
      e.preventDefault();
      runItem(filtered[active]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "Tab") {
      // Keep focus in the dialog: only the input is focusable.
      e.preventDefault();
    }
  };

  let lastGroup = "";

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-label="Open command menu"
        className="inline-flex h-8 items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 font-mono text-[11px] text-muted transition-colors hover:border-border-strong hover:text-foreground cursor-pointer"
      >
        <Command className="hidden h-3.5 w-3.5 sm:block" aria-hidden />
        <span className="px-0.5 sm:hidden">Menu</span>
        <span className="hidden sm:inline" suppressHydrationWarning>
          {isMac ? "⌘K" : "Ctrl K"}
        </span>
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-[80] flex items-start justify-center px-4 pt-[14vh]"
          onKeyDown={onKeyDown}
        >
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm fade-up"
            style={{ animationDuration: "0.25s" }}
            onClick={close}
            aria-hidden
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Command menu"
            className="fade-up relative w-full max-w-lg overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl"
            style={{ animationDuration: "0.35s" }}
          >
            <div className="flex items-center gap-3 border-b border-border px-4">
              <Search className="h-4 w-4 text-muted-soft" aria-hidden />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or search…"
                className="h-12 w-full bg-transparent text-[15px] text-foreground outline-none focus-visible:outline-none placeholder:text-muted-soft"
                role="combobox"
                aria-expanded="true"
                aria-controls="cmdk-list"
                aria-activedescendant={
                  filtered[active] ? `cmdk-${filtered[active].id}` : undefined
                }
                aria-autocomplete="list"
              />
              <kbd className="rounded-md border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted-soft">
                ESC
              </kbd>
            </div>
            <ul
              ref={listRef}
              id="cmdk-list"
              role="listbox"
              aria-label="Commands"
              className="max-h-[min(60vh,380px)] overflow-y-auto p-2"
            >
              {filtered.length === 0 && (
                <li className="px-3 py-8 text-center text-sm text-muted">
                  No results for “{query}”
                </li>
              )}
              {filtered.map((item, i) => {
                const header =
                  item.group !== lastGroup ? (
                    <li
                      role="presentation"
                      className="px-3 pb-1 pt-3 font-mono text-[10px] uppercase tracking-wider text-muted-soft first:pt-1"
                    >
                      {item.group}
                    </li>
                  ) : null;
                lastGroup = item.group;
                const selected = i === active;
                return (
                  <FragmentRow key={item.id} header={header}>
                    <li
                      id={`cmdk-${item.id}`}
                      role="option"
                      aria-selected={selected}
                      data-index={i}
                      onMouseMove={() => setActive(i)}
                      onClick={() => runItem(item)}
                      className={`flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                        selected
                          ? "bg-surface-muted text-foreground"
                          : "text-muted"
                      }`}
                    >
                      <span className={selected ? "text-signal" : ""}>
                        {item.icon}
                      </span>
                      <span className="flex-1">{item.label}</span>
                      {item.hint && (
                        <span className="hidden font-mono text-[11px] text-muted-soft sm:inline">
                          {item.hint}
                        </span>
                      )}
                      {item.group === "Elsewhere" && (
                        <ArrowUpRight className="h-3.5 w-3.5 text-muted-soft" />
                      )}
                    </li>
                  </FragmentRow>
                );
              })}
            </ul>
            <div className="flex items-center justify-between border-t border-border px-4 py-2.5 font-mono text-[10px] text-muted-soft">
              <span>↑↓ to move · ↵ to select</span>
              <span className="hidden sm:inline">arunbhardwaj.vercel.app</span>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div
          role="status"
          className="fade-up fixed bottom-6 left-1/2 z-[90] -translate-x-1/2 rounded-full bg-inverse px-4 py-2 text-sm text-inverse-fg shadow-lg"
        >
          {toast}
        </div>
      )}
    </>
  );
}

function FragmentRow({
  header,
  children,
}: {
  header: ReactNode;
  children: ReactNode;
}) {
  return (
    <>
      {header}
      {children}
    </>
  );
}
