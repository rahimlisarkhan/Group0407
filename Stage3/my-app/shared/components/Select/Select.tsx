"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import SelectList from "@/shared/components/Select/SelectList";
import SelectItem from "@/shared/components/Select/SelectItem";

export type SelectOption = {
  value: string;
  label: string;
};

type Props = {
  label: string;
  name: string;
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string; // value="" olan ilk seçim (məs. "Hamısı")
  error?: string;
};

// <select>/<option> əvəzinə: button + listbox (ul/li). Stil Tailwind ilə.
export default function Select({
  label,
  name,
  options,
  value,
  onChange,
  placeholder,
  error,
}: Props) {
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  const items: SelectOption[] =
    placeholder !== undefined ? [{ value: "", label: placeholder }, ...options] : options;
  const selected = items.find((item) => item.value === value);

  // Kənara klikləyəndə bağla
  useEffect(() => {
    if (!open) return;
    function handleOutside(e: MouseEvent) {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [open]);

  function openList() {
    setActive(Math.max(0, items.findIndex((item) => item.value === value)));
    setOpen(true);
  }

  function choose(next: string) {
    onChange(next);
    setOpen(false);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") {
      setOpen(false);
    } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) return openList();
      const step = e.key === "ArrowDown" ? 1 : -1;
      setActive((i) => (i + step + items.length) % items.length);
    } else if ((e.key === "Enter" || e.key === " ") && open) {
      e.preventDefault();
      choose(items[active].value);
    }
  }

  return (
    <div ref={rootRef} className="relative flex flex-col gap-1.5" onKeyDown={handleKeyDown}>
      <label htmlFor={id} className="text-sm font-medium text-zinc-700">
        {label}
      </label>

      <input type="hidden" name={name} value={value} />

      <button
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        onClick={() => (open ? setOpen(false) : openList())}
        className={`flex h-11 w-full items-center justify-between rounded-lg border bg-white px-3.5 text-left text-[15px] outline-none transition focus:ring-3 ${
          error
            ? "border-red-600 focus:ring-red-100"
            : "border-zinc-300 focus:border-indigo-600 focus:ring-indigo-100"
        }`}
      >
        <span className={selected ? "text-zinc-900" : "text-zinc-400"}>
          {selected?.label ?? "Seçin"}
        </span>
        <Image
          src="/icons/chevron-down.svg"
          alt=""
          width={16}
          height={16}
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <SelectList id={`${id}-list`}>
          {items.map((item, index) => (
            <SelectItem
              key={item.value}
              label={item.label}
              selected={item.value === value}
              active={index === active}
              onHover={() => setActive(index)}
              onSelect={() => choose(item.value)}
            />
          ))}
        </SelectList>
      )}

      {error && <span className="text-[13px] text-red-600">{error}</span>}
    </div>
  );
}
