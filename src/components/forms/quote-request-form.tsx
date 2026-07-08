"use client";

import { useActionState, useState } from "react";
import { useTranslations } from "next-intl";
import { submitQuoteRequest, type QuoteActionState } from "@/actions/quote";
import { FormField, TextInput, TextArea, SelectInput } from "@/components/forms/form-field";
import { PhoneInput } from "@/components/forms/phone-input";
import { FormSuccessNotice } from "@/components/forms/form-success-notice";
import { PillButton } from "@/components/ui/pill-button";

const initialState: QuoteActionState = { ok: false };

async function action(_prev: QuoteActionState, formData: FormData): Promise<QuoteActionState> {
  const raw = Object.fromEntries(formData.entries()) as Record<string, string>;
  return submitQuoteRequest({
    ...raw,
    privacyConsent: raw.privacyConsent === "on",
  });
}

export function QuoteRequestForm() {
  const t = useTranslations("forms.quote");
  const [state, formAction, isPending] = useActionState(action, initialState);
  const [phone, setPhone] = useState("");

  if (state.ok && state.messageKey === "success") {
    return (
      <FormSuccessNotice className="border-accent-300 bg-accent-50 text-ink-900">
        {t("successMessage")}
      </FormSuccessNotice>
    );
  }

  return (
    <form action={formAction} className="space-y-5">
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="name" label={t("nameLabel")} error={state.fieldErrors?.name?.[0]}>
          <TextInput id="name" name="name" required maxLength={120} autoComplete="name" />
        </FormField>
        <FormField id="company" label={t("companyLabel")} error={state.fieldErrors?.company?.[0]}>
          <TextInput id="company" name="company" required maxLength={160} autoComplete="organization" />
        </FormField>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="country" label={t("countryLabel")} error={state.fieldErrors?.country?.[0]}>
          <TextInput id="country" name="country" required maxLength={80} autoComplete="country-name" />
        </FormField>
        <FormField id="email" label={t("emailLabel")} error={state.fieldErrors?.email?.[0]}>
          <TextInput id="email" name="email" type="email" required autoComplete="email" />
        </FormField>
      </div>

      <FormField id="phone" label={t("phoneLabel")} error={state.fieldErrors?.phone?.[0]}>
        <PhoneInput
          id="phone"
          value={phone}
          onChange={setPhone}
          countryCodeLabel={t("phoneCountryLabel")}
          placeholder={t("phonePlaceholder")}
        />
        <input type="hidden" name="phone" value={phone} />
      </FormField>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="productInterest" label={t("productInterestLabel")}>
          <SelectInput id="productInterest" name="productInterest" defaultValue="">
            <option value="">{t("productInterestPlaceholder")}</option>
            <option value="road">{t("productInterestRoad")}</option>
            <option value="sea">{t("productInterestSea")}</option>
            <option value="rail">{t("productInterestRail")}</option>
            <option value="air">{t("productInterestAir")}</option>
            <option value="unsure">{t("productInterestUnsure")}</option>
          </SelectInput>
        </FormField>
        <FormField id="containerVolume" label={t("containerVolumeLabel")}>
          <TextInput
            id="containerVolume"
            name="containerVolume"
            maxLength={160}
            placeholder={t("containerVolumePlaceholder")}
          />
        </FormField>
      </div>

      <FormField id="message" label={t("messageLabel")}>
        <TextArea id="message" name="message" maxLength={2000} />
      </FormField>

      <label className="flex items-start gap-2.5 text-sm text-ink-600">
        <input
          type="checkbox"
          name="privacyConsent"
          required
          className="mt-0.5 size-4 shrink-0 rounded border-cream-300 text-accent-500 focus:ring-accent-500/40"
        />
        <span>{t("consentLabel")}</span>
      </label>

      {state.ok === false && state.messageKey === "error" ? (
        <p className="text-sm text-red-700" role="alert">
          {t("errorMessage")}
        </p>
      ) : null}
      {state.ok === false && state.messageKey === "rateLimit" ? (
        <p className="text-sm text-red-700" role="alert">
          {t("rateLimitMessage")}
        </p>
      ) : null}

      <PillButton type="submit" pending={isPending} className="w-full justify-center sm:w-auto">
        {isPending ? t("submitting") : t("submit")}
      </PillButton>
    </form>
  );
}
