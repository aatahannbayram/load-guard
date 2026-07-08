import Image from "next/image";
import Link from "next/link";
import { Activity, BrainCircuit, CalendarDays } from "lucide-react";
import { getPanelTranslator } from "@/lib/panel/translations";
import { PanelLoginForm } from "@/components/panel/panel-login-form";
import { PanelLanguageSwitcher } from "@/components/panel/panel-language-switcher";
import { cn } from "@/lib/utils";

const LOGIN_BG = "/assets/photos/deployment-road.jpg";

const featureIcons = [CalendarDays, Activity, BrainCircuit] as const;
const featureKeys = ["appointments", "operations", "assistant"] as const;

function LoginLogo({ className, compact }: { className?: string; compact?: boolean }) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-2xl bg-white shadow-[0_8px_30px_rgb(0_0_0_/_0.12)]",
        compact ? "px-3.5 py-2" : "px-4 py-2.5",
        className,
      )}
    >
      <Image
        src="/assets/brand/logo-mark.png"
        alt="Load Guard Solutions"
        width={compact ? 40 : 46}
        height={compact ? 27 : 31}
        className={cn("w-auto object-contain", compact ? "h-8" : "h-9 sm:h-10")}
        priority
      />
    </div>
  );
}

export async function PanelLoginLayout() {
  const t = await getPanelTranslator("panel.login");
  const tLang = await getPanelTranslator("languageSwitcher");
  const year = new Date().getFullYear();

  return (
    <div className="panel-app min-h-screen bg-[linear-gradient(160deg,#f8fafc_0%,#eef2f9_45%,#f1f5f9_100%)] lg:grid lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
      <aside className="relative hidden overflow-hidden lg:flex lg:min-h-screen lg:flex-col">
        <Image
          src={LOGIN_BG}
          alt=""
          fill
          priority
          className="object-cover object-center"
          sizes="48vw"
          quality={90}
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-br from-primary-950/88 via-primary-900/72 to-primary-950/55"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgb(254_187_1_/_0.18),transparent_42%)]"
        />

        <div className="relative z-10 flex flex-1 flex-col justify-between p-10 xl:p-12">
          <LoginLogo />

          <div className="max-w-md">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-300">
              {t("eyebrow")}
            </p>
            <h2 className="mt-4 font-display text-[clamp(1.75rem,1.2rem+1.2vw,2.25rem)] font-semibold leading-tight text-white">
              {t("heroTitle")}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/78">{t("heroSubtitle")}</p>

            <ul className="mt-8 space-y-3">
              {featureKeys.map((key, index) => {
                const Icon = featureIcons[index];
                return (
                  <li
                    key={key}
                    className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.07] p-3.5 backdrop-blur-sm"
                  >
                    <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-white/12 text-accent-300">
                      <Icon className="size-4" aria-hidden />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {t(`features.${key}.title`)}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-white/65">
                        {t(`features.${key}.text`)}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <p className="text-xs text-white/45">
            {t("copyright", { year } as never)}
          </p>
        </div>
      </aside>

      <main className="relative flex min-h-screen items-center justify-center px-4 py-10 sm:px-8">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:radial-gradient(rgb(37_99_235_/_0.08)_1px,transparent_1px)] [background-size:24px_24px]"
        />

        <div className="absolute right-4 top-4 sm:right-8 sm:top-8">
          <PanelLanguageSwitcher label={tLang("label")} />
        </div>

        <div className="relative w-full max-w-[400px]">
          <div className="mb-8 flex justify-center lg:hidden">
            <LoginLogo compact />
          </div>

          <div className="overflow-hidden rounded-3xl border border-white/80 bg-white/90 shadow-[0_20px_50px_rgb(15_23_42_/_0.08)] backdrop-blur-sm">
            <div className="h-1 bg-gradient-to-r from-accent-500 via-accent-600 to-panel-600" />

            <div className="p-8 sm:p-9">
              <div className="mb-7 hidden lg:block">
                <LoginLogo compact />
              </div>

              <h1 className="text-[1.65rem] font-semibold tracking-tight text-panel-ink">
                {t("title")}
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-panel-muted">{t("subtitle")}</p>

              <div className="mt-7">
                <PanelLoginForm />
              </div>

              <p className="mt-8 border-t border-panel-border/70 pt-6 text-center text-xs text-panel-muted sm:text-left">
                {t("cmsPrompt")}{" "}
                <Link
                  href="/admin"
                  className="font-semibold text-panel-600 underline-offset-2 hover:text-accent-600 hover:underline"
                >
                  {t("cmsLink")}
                </Link>
              </p>
            </div>
          </div>

          <p className="mt-5 text-center text-[11px] text-panel-muted lg:hidden">
            {t("copyrightMobile", { year } as never)}
          </p>
        </div>
      </main>
    </div>
  );
}
