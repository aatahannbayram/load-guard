"use client";

import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocale, useTranslations } from "next-intl";
import {
  submitHealthTourismData,
  type FormActionState,
} from "@/actions/forms";
import {
  FormField,
  SelectInput,
  TextArea,
  TextInput,
} from "@/components/forms/form-field";
import {
  healthTourismFormClientSchema,
  type HealthTourismFormClientInput,
} from "@/lib/validation/forms";
import { Link } from "@/i18n/navigation";
import { fireFormConfetti } from "@/lib/form-confetti";
import { FormSuccessNotice } from "@/components/forms/form-success-notice";
import { PhoneInput } from "@/components/forms/phone-input";
import { defaultPhoneCountryIso } from "@/lib/phone/countries";

type ServiceOption = { id: number; title: string };

const defaultValues: HealthTourismFormClientInput = {
  firstName: "",
  lastName: "",
  country: "",
  phone: "",
  email: "",
  service: undefined,
  preferredDate: "",
  message: "",
  privacyConsent: false,
  website: "",
};

export function HealthTourismForm({ services }: { services: ServiceOption[] }) {
  const t = useTranslations("forms.healthTourism");
  const locale = useLocale();
  const [status, setStatus] = useState<FormActionState | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<HealthTourismFormClientInput>({
    resolver: zodResolver(healthTourismFormClientSchema),
    defaultValues,
  });

  const fieldError = (name: keyof HealthTourismFormClientInput) => {
    if (errors[name]) return t(`errors.${name}` as "errors.firstName");
    const serverErrors = status?.fieldErrors?.[name];
    if (serverErrors?.length) return t(`errors.${name}` as "errors.firstName");
    return undefined;
  };

  const onSubmit = handleSubmit(async (values) => {
    setStatus(null);
    const result = await submitHealthTourismData(values);
    setStatus(result);
    if (result.ok && result.messageKey === "success") {
      void fireFormConfetti();
      reset(defaultValues);
    }
  });

  return (
    <section className="py-10 lg:py-14" id="health-tourism-form">
      <div className="mx-auto max-w-2xl px-6">
        <div className="rounded-card border border-cream-300 bg-cream-50 p-6 shadow-soft lg:p-8">
          <h2 className="font-display text-h2 font-medium text-ink-950">
            {t("title")}
          </h2>
          <p className="mt-2 text-sm text-ink-500">{t("subtitle")}</p>

          <form
            id="health-tourism-form"
            onSubmit={onSubmit}
            noValidate
            className="mt-8 space-y-5"
          >
            <input
              type="text"
              {...register("website")}
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden
            />

            <div className="grid gap-5 sm:grid-cols-2">
              <FormField id="ht-firstName" label={t("firstName")} error={fieldError("firstName")}>
                <TextInput
                  id="ht-firstName"
                  autoComplete="given-name"
                  {...register("firstName")}
                />
              </FormField>
              <FormField id="ht-lastName" label={t("lastName")} error={fieldError("lastName")}>
                <TextInput
                  id="ht-lastName"
                  autoComplete="family-name"
                  {...register("lastName")}
                />
              </FormField>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <FormField id="ht-country" label={t("country")} error={fieldError("country")}>
                <TextInput
                  id="ht-country"
                  autoComplete="country-name"
                  {...register("country")}
                />
              </FormField>
              <FormField id="ht-phone" label={t("phone")} error={fieldError("phone")}>
                <Controller
                  name="phone"
                  control={control}
                  render={({ field }) => (
                    <PhoneInput
                      id="ht-phone"
                      value={field.value}
                      onChange={field.onChange}
                      onBlur={field.onBlur}
                      defaultCountryIso={defaultPhoneCountryIso(locale)}
                      countryCodeLabel={t("phoneCountryCode")}
                      placeholder={t("phonePlaceholder")}
                      invalid={Boolean(errors.phone || status?.fieldErrors?.phone)}
                    />
                  )}
                />
              </FormField>
            </div>

            <FormField id="ht-email" label={t("email")} error={fieldError("email")}>
              <TextInput id="ht-email" type="email" autoComplete="email" {...register("email")} />
            </FormField>

            <div className="grid gap-5 sm:grid-cols-2">
              <FormField id="ht-service" label={t("service")} error={fieldError("service")}>
                <SelectInput id="ht-service" defaultValue="" {...register("service")}>
                  <option value="">{t("servicePlaceholder")}</option>
                  {services.map((service) => (
                    <option key={service.id} value={service.id}>
                      {service.title}
                    </option>
                  ))}
                </SelectInput>
              </FormField>
              <FormField
                id="ht-preferredDate"
                label={t("preferredDate")}
                error={fieldError("preferredDate")}
              >
                <TextInput id="ht-preferredDate" type="date" {...register("preferredDate")} />
              </FormField>
            </div>

            <FormField id="ht-message" label={t("message")} error={fieldError("message")}>
              <TextArea
                id="ht-message"
                placeholder={t("messagePlaceholder")}
                {...register("message")}
              />
            </FormField>

            <div className="space-y-2">
              <label className="flex items-start gap-3 text-sm text-ink-700">
                <input
                  type="checkbox"
                  className="mt-0.5 size-4 rounded border-cream-400 text-primary-700 focus:ring-primary-600/20"
                  {...register("privacyConsent")}
                />
                <span>
                  {t("privacyConsent")}{" "}
                  <Link href="/privacy-policy" className="font-medium text-primary-700 hover:underline">
                    {t("privacyLink")}
                  </Link>
                </span>
              </label>
              {fieldError("privacyConsent") ? (
                <p className="text-xs text-red-700" role="alert">
                  {fieldError("privacyConsent")}
                </p>
              ) : null}
              <p className="text-xs leading-relaxed text-ink-500">{t("privacyNote")}</p>
            </div>

            {status?.messageKey ? (
              status.ok ? (
                <FormSuccessNotice className="border-primary-200 bg-primary-50 text-primary-900">
                  {t(status.messageKey)}
                </FormSuccessNotice>
              ) : (
                <p
                  role="alert"
                  className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900"
                >
                  {t(status.messageKey)}
                </p>
              )
            ) : null}

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex w-full items-center justify-center rounded-md bg-primary-700 px-6 py-3.5 text-sm font-medium text-cream-50 shadow-soft hover:bg-primary-800 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
            >
              {isSubmitting ? t("submitting") : t("submit")}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
