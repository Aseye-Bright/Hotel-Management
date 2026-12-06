"use client";
// hm:dropdown-v1
// hm:dropdown-top-layer
// hm:dropdown-inline

import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown, type LucideIcon } from "lucide-react";

export type DropdownOption = { value: string; label: string; hint?: string; dot?: string };
export type DropdownGroup = { label?: string; options: DropdownOption[] };

type DropdownProps = {
  /** Accessible name. Also shown above the control when showLabel is set. */
  label: string;
  /** Controlled value. Leave it out and use defaultValue to behave like an uncontrolled native select. */
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Flat list. Use groups instead for sectioned lists. */
  options?: DropdownOption[];
  groups?: DropdownGroup[];
  /** Renders a hidden input so the value posts with a normal form or server action. */
  name?: string;
  /** Small uppercase title inside the popover. */
  heading?: string;
  icon?: LucideIcon;
  showLabel?: boolean;
  /** pill = filter bars. field = forms (matches SelectField). inline = borderless, sits inside a joined search pill. */
  variant?: "pill" | "field" | "inline";
  disabled?: boolean;
  error?: string;
  /** Shorter field for tight rows, like the status picker on room cards. Only affects variant="field". */
  compact?: boolean;
  /** Sizing / flex classes for the wrapper, e.g. "flex-1 sm:max-w-[240px]". */
  className?: string;
};

const pillCls = "fy-focus h-11 rounded-full border-0 bg-card pl-4 pr-3 text-[14.5px]";
const inlineCls = "fy-focus-in h-9 rounded-full border-0 bg-transparent pl-3.5 pr-2.5 text-[14px] hover:bg-[var(--fy-soft)]";
const fieldCls =
  "h-12 rounded-xl border-[1.5px] border-border bg-muted px-3.5 text-[15px] outline-none transition-[border-color,box-shadow] focus-visible:border-[var(--fy-600)] focus-visible:shadow-[0_0_0_3px_color-mix(in_srgb,var(--fy-600)_20%,transparent)] aria-[invalid=true]:border-[var(--fy-rose)]";
const fieldSmCls = fieldCls.replace("h-12", "h-10").replace("px-3.5", "px-3").replace("text-[15px]", "text-[13.5px]");
type Pos = { left: number; minWidth: number; maxHeight: number; top?: number; bottom?: number };

const capsCls = "px-2.5 pb-1 pt-2 text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[var(--fy-faint)]";

export default function Dropdown({
  label,
  value: valueProp,
  defaultValue = "",
  onChange,
  options,
  groups,
  name,
  heading,
  icon: Icon,
  showLabel = false,
  variant = "pill",
  disabled = false,
  error,
  compact = false,
  className = "",
}: DropdownProps) {
  const uid = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement | null>(null);
  const typed = useRef({ text: "", at: 0 });
  const [inner, setInner] = useState(defaultValue);
  const value = valueProp ?? inner;
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [pos, setPos] = useState<Pos>({ left: 0, minWidth: 0, maxHeight: 288, top: 0 });
  const up = pos.bottom !== undefined;

  const rows = useMemo(() => {
    const sections: DropdownGroup[] = groups ?? [{ options: options ?? [] }];
    let n = 0;
    return sections.map((s) => ({ label: s.label, items: s.options.map((o) => ({ o, i: n++ })) }));
  }, [groups, options]);
  const flat = useMemo(() => rows.flatMap((r) => r.items.map((x) => x.o)), [rows]);

  const selectedIndex = flat.findIndex((o) => o.value === value);
  const selected = flat[selectedIndex];
  const isSet = Boolean(selected && selected.value !== "");

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    // The list is position: fixed, so close it if the page moves underneath it.
    const drift = (e: Event) => {
      if (e.target instanceof Node && listRef.current?.contains(e.target)) return;
      setOpen(false);
    };
    document.addEventListener("pointerdown", away);
    window.addEventListener("resize", drift);
    window.addEventListener("scroll", drift, true);
    return () => {
      document.removeEventListener("pointerdown", away);
      window.removeEventListener("resize", drift);
      window.removeEventListener("scroll", drift, true);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    document.getElementById(`${uid}-o${active}`)?.scrollIntoView({ block: "nearest" });
  }, [open, active, uid]);

  const openMenu = () => {
    if (disabled || flat.length === 0) return;
    const r = btnRef.current?.getBoundingClientRect();
    if (r) {
      const below = window.innerHeight - r.bottom;
      const flip = below < 240 && r.top > below;
      const room = (flip ? r.top : below) - 16;
      setPos({
        left: r.left,
        minWidth: r.width,
        maxHeight: Math.max(160, Math.min(288, room)),
        ...(flip ? { bottom: window.innerHeight - r.top + 8 } : { top: r.bottom + 8 }),
      });
    }
    setActive(selectedIndex >= 0 ? selectedIndex : 0);
    setOpen(true);
  };

  // Popover API: the list lives in the top layer, so a modal <dialog> or an overflow parent can never clip it.
  const mountList = (el: HTMLDivElement | null) => {
    listRef.current = el;
    if (!el || typeof el.showPopover !== "function") return;
    try {
      if (!el.matches(":popover-open")) el.showPopover();
    } catch {
      /* older browsers: the fixed positioning below still works */
    }
  };

  const pick = (i: number) => {
    const o = flat[i];
    if (!o) return;
    if (valueProp === undefined) setInner(o.value);
    onChange?.(o.value);
    setOpen(false);
  };

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;
    if (!open) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openMenu();
      }
      return;
    }
    const last = flat.length - 1;
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setActive((i) => (i >= last ? 0 : i + 1));
        break;
      case "ArrowUp":
        e.preventDefault();
        setActive((i) => (i <= 0 ? last : i - 1));
        break;
      case "Home":
        e.preventDefault();
        setActive(0);
        break;
      case "End":
        e.preventDefault();
        setActive(last);
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        pick(active);
        break;
      case "Escape":
        e.preventDefault();
        e.stopPropagation();
        setOpen(false);
        break;
      case "Tab":
        setOpen(false);
        break;
      default: {
        if (e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey) return;
        const now = Date.now();
        const t = typed.current;
        t.text = now - t.at > 700 ? e.key.toLowerCase() : t.text + e.key.toLowerCase();
        t.at = now;
        const from = t.text.length === 1 ? active + 1 : active;
        for (let k = 0; k < flat.length; k++) {
          const i = (from + k) % flat.length;
          if (flat[i]?.label.toLowerCase().startsWith(t.text)) {
            setActive(i);
            break;
          }
        }
      }
    }
  };

  const ring = open ? "shadow-[inset_0_0_0_1.5px_var(--fy-600)]" : isSet ? "shadow-[inset_0_0_0_1.5px_var(--fy-line)]" : "";
  const triggerCls = `inline-flex w-full items-center gap-2 text-left text-foreground disabled:cursor-not-allowed disabled:opacity-60 ${
    variant === "pill" ? `${pillCls} ${ring}` : variant === "inline" ? inlineCls : compact ? fieldSmCls : fieldCls
  }`;

  return (
    <div className={`grid content-start gap-1.5 ${className}`}>
      {showLabel ? (
        <label htmlFor={`${uid}-btn`} className="text-[13.5px] font-medium text-muted-foreground">
          {label}
        </label>
      ) : null}
      <div ref={rootRef} className="relative">
        <button
          ref={btnRef}
          id={`${uid}-btn`}
          type="button"
          role="combobox"
          aria-label={showLabel ? undefined : label}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={open ? `${uid}-list` : undefined}
          aria-activedescendant={open ? `${uid}-o${active}` : undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${uid}-err` : undefined}
          disabled={disabled}
          onClick={() => (open ? setOpen(false) : openMenu())}
          onKeyDown={onKey}
          onKeyUp={(e) => {
            if (e.key === " ") e.preventDefault();
          }}
          onBlur={() => setOpen(false)}
          className={triggerCls}
        >
          {Icon ? <Icon className="h-4 w-4 flex-none text-muted-foreground" aria-hidden="true" /> : null}
          {selected?.dot ? <span aria-hidden="true" className="h-2.5 w-2.5 flex-none rounded-full" style={{ background: selected.dot }} /> : null}
          <span className={`min-w-0 flex-1 truncate ${isSet ? "font-medium text-foreground" : "text-muted-foreground"}`}>{selected?.label ?? label}</span>
          <ChevronDown aria-hidden="true" className={`h-4 w-4 flex-none text-muted-foreground transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
        </button>

        <AnimatePresence>
          {open ? (
            <motion.div
              ref={mountList}
              popover="manual"
              id={`${uid}-list`}
              role="listbox"
              aria-label={label}
              onMouseDown={(e) => e.preventDefault()}
              initial={{ opacity: 0, scale: 0.94, y: up ? 6 : -6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.12 } }}
              transition={{ type: "spring", bounce: 0, duration: 0.35 }}
              style={{ left: pos.left, top: pos.top, bottom: pos.bottom, minWidth: pos.minWidth, maxHeight: pos.maxHeight }}
              className={`fy-scroll fixed inset-auto m-0 w-max max-w-[320px] overflow-y-auto rounded-[14px] border-0 bg-card p-1.5 text-foreground shadow-[var(--fy-pop)] ${
                up ? "origin-bottom-left" : "origin-top-left"
              }`}
            >
              {heading ? (
                <p aria-hidden="true" className={capsCls}>
                  {heading}
                </p>
              ) : null}
              {rows.map((r, gi) => (
                <div key={r.label ?? `g${gi}`} role="group" aria-label={r.label} className={gi > 0 ? "mt-1" : ""}>
                  {r.label ? (
                    <p aria-hidden="true" className={capsCls}>
                      {r.label}
                    </p>
                  ) : null}
                  {r.items.map(({ o, i }) => {
                    const on = o.value === value;
                    return (
                      <div
                        key={o.value}
                        id={`${uid}-o${i}`}
                        role="option"
                        aria-selected={on}
                        onPointerMove={() => setActive(i)}
                        onClick={() => pick(i)}
                        className={`flex cursor-pointer items-center gap-2.5 rounded-[9px] px-2.5 py-2 text-sm ${i === active ? "bg-[var(--fy-soft)]" : ""} ${
                          on ? "font-semibold text-[var(--fy-text)]" : "text-foreground"
                        }`}
                      >
                        {o.dot ? <span aria-hidden="true" className="h-2.5 w-2.5 flex-none rounded-full" style={{ background: o.dot }} /> : null}
                        <span className="min-w-0 flex-1">{o.label}</span>
                        {o.hint ? <span className="flex-none text-xs font-normal text-[var(--fy-faint)]">{o.hint}</span> : null}
                        <span className="grid w-4 flex-none place-items-center">{on ? <Check className="h-4 w-4 text-[var(--fy-mark)]" aria-hidden="true" /> : null}</span>
                      </div>
                    );
                  })}
                </div>
              ))}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
      {name ? <input type="hidden" name={name} value={value} /> : null}
      {error ? (
        <p id={`${uid}-err`} className="text-[13px] text-[var(--fy-rose)]">
          {error}
        </p>
      ) : null}
    </div>
  );
}