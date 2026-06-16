"use client";

import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocale, useTranslations } from "next-intl";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Phone, Shield } from "lucide-react";
import {
  submitAppointmentData,
  type FormActionState,
} from "@/actions/forms";
import {
  FormField,
  SelectInput,
  TextArea,
  TextInput,
} from "@/components/forms/form-field";
import {
  appointmentFormClientSchema,
  type AppointmentFormClientInput,
} from "@/lib/validation/forms";
import { cn } from "@/lib/utils";
import { Link } from "@/i18n/navigation";
import { fireFormConfetti } from "@/lib/form-confetti";
import { FormSuccessNotice } from "@/components/forms/form-success-notice";
import { PhoneInput } from "@/components/forms/phone-input";
import { defaultPhoneCountryIso } from "@/lib/phone/countries";

type ServiceOption = { id: number; title: string };

const defaultValues: AppointmentFormClientInput = {
  firstName: "",
  lastName: "",
  phone: "",
  email: "",
  service: undefined,
  preferredDate: "",
  message: "",
  privacyConsent: false,
  website: "",
};

const STEPS = ["contact", "details", "confirm"] as const;

export function AppointmentForm({ services }: { services: ServiceOption[] }) {
  const t = useTranslations("forms.appointment");
  const locale = useLocale();
  const [status, setStatus] = useState<FormActionState | null>(null);
  const [step, setStep] = useState(0);

  const {
    register,
    handleSubmit,
    reset,
    trigger,
    control,
    formState: { errors, isSubmitting },
  } = useForm<AppointmentFormClientInput>({
    resolver: zodResolver(appointmentFormClientSchema),
    defaultValues,
    mode: "onBlur",
  });

  const fieldError = (name: keyof AppointmentFormClientInput) => {
    if (errors[name]) return t(`errors.${name}` as "errors.firstName");
    const serverErrors = status?.fieldErrors?.[name];
    if (serverErrors?.length) return t(`errors.${name}` as "errors.firstName");
    return undefined;
  };

  const goNext = async () => {
    if (step === 0) {
      const ok = await trigger(["firstName", "lastName", "phone"]);
      if (ok) setStep(1);
      return;
    }
    if (step === 1) {
      setStep(2);
    }
  };

  const onSubmit = handleSubmit(async (values) => {
    setStatus(null);
    const result = await submitAppointmentData(values);
    setStatus(result);
    if (result.ok && result.messageKey === "success") {
      void fireFormConfetti();
      reset(defaultValues);
      setStep(0);
    }
  });

  const stepLabels = [t("stepContact"), t("stepDetails"), t("stepConfirm")];

  return (
    <section className="border-b border-cream-300/60 bg-gradient-to-b from-cream-50 to-cream-100/80 py-10 pt-6 lg:py-14 lg:pt-8" id="appointment-form-section">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-10">
          <div className="glass-panel rounded-2xl p-6 lg:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-semibold text-ink-950 sm:text-2xl">{t("title")}</h2>
                <p className="mt-1 text-sm text-ink-600">{t("subtitle")}</p>
              </div>
              <p className="text-xs font-medium text-ink-500">
                {t("stepOf", { current: step + 1, total: STEPS.length })}
              </p>
            </div>

            <div className="mt-5 flex gap-2">
              {STEPS.map((_, i) => (
                <div
                  key={i}
                  className={cn(
                    "h-1 flex-1 rounded-full transition-colors",
                    i <= step ? "bg-accent-600" : "bg-cream-300",
                  )}
                  aria-hidden
                />
              ))}
            </div>
            <p className="mt-2 text-xs font-semibold text-accent-600">{stepLabels[step]}</p>

            <form id="appointment-form" onSubmit={onSubmit} noValidate className="mt-6 space-y-5">
              <input
                type="text"
                {...register("website")}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden
              />

              {step === 0 ? (
                <>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <FormField id="firstName" label={t("firstName")} error={fieldError("firstName")}>
                      <TextInput id="firstName" autoComplete="given-name" {...register("firstName")} />
                    </FormField>
                    <FormField id="lastName" label={t("lastName")} error={fieldError("lastName")}>
                      <TextInput id="lastName" autoComplete="family-name" {...register("lastName")} />
                    </FormField>
                  </div>
                  <FormField id="phone" label={t("phone")} error={fieldError("phone")}>
                    <Controller
                      name="phone"
                      control={control}
                      render={({ field }) => (
                        <PhoneInput
                          id="phone"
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
                </>
              ) : null}

              {step === 1 ? (
                <>
                  <FormField id="email" label={t("email")} error={fieldError("email")}>
                    <TextInput id="email" type="email" autoComplete="email" {...register("email")} />
                  </FormField>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <FormField id="service" label={t("service")} error={fieldError("service")}>
                      <SelectInput id="service" defaultValue="" {...register("service")}>
                        <option value="">{t("servicePlaceholder")}</option>
                        {services.map((service) => (
                          <option key={service.id} value={service.id}>
                            {service.title}
                          </option>
                        ))}
                      </SelectInput>
                    </FormField>
                    <FormField
                      id="preferredDate"
                      label={t("preferredDate")}
                      error={fieldError("preferredDate")}
                    >
                      <TextInput id="preferredDate" type="date" {...register("preferredDate")} />
                    </FormField>
                  </div>
                </>
              ) : null}

              {step === 2 ? (
                <>
                  <FormField id="message" label={t("message")} error={fieldError("message")}>
                    <TextArea
                      id="message"
                      placeholder={t("messagePlaceholder")}
                      {...register("message")}
                    />
                  </FormField>
                  <div className="space-y-2">
                    <label className="flex items-start gap-3 text-sm text-ink-700">
                      <input
                        type="checkbox"
                        className="mt-0.5 size-4 rounded border-cream-400 text-accent-600 focus:ring-accent-500/30"
                        {...register("privacyConsent")}
                      />
                      <span>
                        {t("privacyConsent")}{" "}
                        <Link href="/privacy-policy" className="font-medium text-accent-600 hover:underline">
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
                </>
              ) : null}

              {status?.messageKey ? (
                status.ok ? (
                  <FormSuccessNotice className="border-accent-200 bg-accent-50 text-accent-900">
                    {t(status.messageKey)}
                  </FormSuccessNotice>
                ) : (
                  <p
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900"
                  >
                    {t(status.messageKey)}
                  </p>
                )
              ) : null}

              <div className="flex flex-wrap gap-3 pt-1">
                {step > 0 ? (
                  <button
                    type="button"
                    onClick={() => setStep((s) => s - 1)}
                    className="inline-flex items-center gap-2 rounded-full border border-cream-300 bg-cream-50 px-5 py-2.5 text-sm font-medium text-ink-700 hover:bg-cream-100"
                  >
                    <ArrowLeft className="size-4" aria-hidden />
                    {t("back")}
                  </button>
                ) : null}
                {step < STEPS.length - 1 ? (
                  <button
                    type="button"
                    onClick={goNext}
                    className="inline-flex items-center gap-2 rounded-full bg-accent-600 px-6 py-2.5 text-sm font-semibold text-white shadow-glow-brand hover:bg-accent-700"
                  >
                    {t("next")}
                    <ArrowRight className="size-4" aria-hidden />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2 rounded-full bg-accent-600 px-6 py-2.5 text-sm font-semibold text-white shadow-glow-brand hover:bg-accent-700 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {isSubmitting ? t("submitting") : t("submit")}
                  </button>
                )}
              </div>
            </form>
          </div>

          <aside className="space-y-4 lg:pt-2">
            <div className="glass-panel rounded-2xl p-5">
              <p className="text-sm font-semibold text-ink-950">{t("sidebarTitle")}</p>
              <ul className="mt-4 space-y-3 text-sm text-ink-600">
                {[t("sidebar1"), t("sidebar2"), t("sidebar3")].map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent-600" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <a
              href="tel:+35542337777"
              className="glass-panel flex items-center gap-3 rounded-2xl p-5 transition-colors hover:bg-white"
            >
              <span className="inline-flex size-10 items-center justify-center rounded-xl bg-accent-600 text-white">
                <Phone className="size-4" aria-hidden />
              </span>
              <div>
                <p className="text-xs font-medium text-ink-500">{t("callUs")}</p>
                <p className="text-sm font-semibold text-ink-950">+355 42 337777</p>
              </div>
            </a>
            <div className="flex gap-3 rounded-2xl border border-cream-300 bg-cream-50 p-4 text-xs text-ink-600">
              <Clock className="size-4 shrink-0 text-accent-600" aria-hidden />
              {t("responseTime")}
            </div>
            <div className="flex gap-3 rounded-2xl border border-cream-300 bg-cream-50 p-4 text-xs text-ink-600">
              <Shield className="size-4 shrink-0 text-accent-600" aria-hidden />
              {t("privacyNote")}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
