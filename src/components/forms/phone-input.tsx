"use client";

import { useEffect, useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  PHONE_COUNTRIES,
  countryFlag,
  formatPhoneNumber,
  getPhoneCountry,
  parsePhoneNumber,
} from "@/lib/phone/countries";

const controlClassName =
  "rounded-md border border-cream-300 bg-cream-50 text-sm text-ink-950 placeholder:text-ink-400 focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-600/20";

type PhoneInputProps = {
  id: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  defaultCountryIso?: string;
  countryCodeLabel: string;
  placeholder?: string;
  invalid?: boolean;
  className?: string;
};

export function PhoneInput({
  id,
  value,
  onChange,
  onBlur,
  defaultCountryIso = "AL",
  countryCodeLabel,
  placeholder,
  invalid,
  className,
}: PhoneInputProps) {
  const selectId = useId();
  const parsed = parsePhoneNumber(value, defaultCountryIso);
  const [iso, setIso] = useState(parsed.iso);
  const [local, setLocal] = useState(parsed.local);

  useEffect(() => {
    const next = parsePhoneNumber(value, defaultCountryIso);
    setIso(next.iso);
    setLocal(next.local);
  }, [value, defaultCountryIso]);

  const country = getPhoneCountry(iso);

  const emitChange = (nextIso: string, nextLocal: string) => {
    const nextCountry = getPhoneCountry(nextIso);
    onChange(formatPhoneNumber(nextCountry.dialCode, nextLocal));
  };

  return (
    <div className={cn("flex gap-2", className)}>
      <div className="relative shrink-0">
        <span
          aria-hidden
          className="pointer-events-none absolute left-3 top-1/2 z-10 -translate-y-1/2 text-base leading-none"
        >
          {countryFlag(country.iso)}
        </span>
        <select
          id={selectId}
          value={iso}
          aria-label={countryCodeLabel}
          onChange={(event) => {
            const nextIso = event.target.value;
            setIso(nextIso);
            emitChange(nextIso, local);
          }}
          onBlur={onBlur}
          className={cn(
            controlClassName,
            "h-[42px] w-[8.75rem] appearance-none py-2.5 pl-9 pr-8",
            invalid && "border-red-400 focus:border-red-500 focus:ring-red-500/20",
          )}
        >
          {PHONE_COUNTRIES.map((item) => (
            <option key={item.iso} value={item.iso}>
              {countryFlag(item.iso)} {item.dialCode} {item.name}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden
          className="pointer-events-none absolute right-2.5 top-1/2 size-4 -translate-y-1/2 text-ink-400"
        />
      </div>

      <input
        id={id}
        type="tel"
        inputMode="tel"
        autoComplete="tel-national"
        value={local}
        placeholder={placeholder}
        onChange={(event) => {
          const nextLocal = event.target.value;
          setLocal(nextLocal);
          emitChange(iso, nextLocal);
        }}
        onBlur={onBlur}
        aria-invalid={invalid || undefined}
        className={cn(
          controlClassName,
          "min-w-0 flex-1 px-3.5 py-2.5",
          invalid && "border-red-400 focus:border-red-500 focus:ring-red-500/20",
        )}
      />
    </div>
  );
}
