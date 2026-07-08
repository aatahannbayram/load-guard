import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { mainNavItems } from "@/config/navigation";
import { LanguageSwitcher } from "./language-switcher";
import { MobileNav } from "./mobile-nav";
import { PillButtonLink } from "@/components/ui/pill-button-link";

export async function SiteHeader() {
  const t = await getTranslations("nav");
  const tCommon = await getTranslations("common");

  return (
    <header className="sticky top-0 z-40 border-b border-cream-300/80 bg-cream-50/95 backdrop-blur-xl">
      <div className="relative mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="relative z-10 flex shrink-0 items-center gap-2.5">
          <Image
            src="/assets/brand/logo-mark.png"
            alt="Load Guard Solutions"
            width={54}
            height={36}
            className="h-9 w-auto"
            priority
          />
          <span className="hidden font-display text-sm font-semibold uppercase tracking-[0.08em] text-primary-900 sm:inline">
            Load Guard
          </span>
        </Link>

        <nav
          className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-0.5 xl:flex"
          aria-label="Main"
        >
          {mainNavItems.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              className="whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[13px] font-medium text-ink-600 transition-colors duration-200 hover:bg-cream-200 hover:text-ink-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500/30 2xl:px-3 2xl:text-sm"
            >
              {t(item.key)}
            </Link>
          ))}
        </nav>

        <div className="relative z-10 flex items-center gap-2 sm:gap-2.5">
          <LanguageSwitcher className="hidden sm:flex" />
          <PillButtonLink href="/contact" size="sm" magnetic={false} className="hidden sm:inline-flex">
            {tCommon("requestQuote")}
          </PillButtonLink>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
