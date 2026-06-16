"use client";

import { AppointmentsCalendar } from "@/components/panel/appointments-calendar";
import type { CalendarDay, RecentRequest } from "@/lib/panel/dashboard";
import type { PanelFormOption } from "@/lib/panel/nav-counts";

export function PanelBookingView({
  days,
  month,
  year,
  requestsByPreferredDate,
  doctors,
  services,
}: {
  days: CalendarDay[];
  month: number;
  year: number;
  requestsByPreferredDate: Record<string, RecentRequest[]>;
  doctors: PanelFormOption[];
  services: PanelFormOption[];
}) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-panel-ink sm:text-3xl">
          Randevu merkezi
        </h1>
        <p className="mt-1 max-w-2xl text-sm text-panel-muted">
          Takvimden güne tıklayın; o günün hastaları, durumları ve operasyon aşamaları listelenir.
          Hasta satırından detay düzenleyin veya yeni randevu ekleyin.
        </p>
      </div>

      <section className="panel-card-lg p-4 sm:p-6">
        <AppointmentsCalendar
          days={days}
          month={month}
          year={year}
          requestsByPreferredDate={requestsByPreferredDate}
          doctors={doctors}
          services={services}
          openBookingOnDayClick={false}
        />
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <TipCard
          title="Hızlı kayıt"
          body="Gün seçimi + hasta bilgisi + doktor ataması tek akışta. Geliş saati ve alerji alanlarını doldurmayı unutmayın."
        />
        <TipCard
          title="Sağlık turizmi"
          body="Uluslararası hastalar için pre-op aşamasını seçin; operasyon merkezinde tam cycle takibi yapılır."
        />
        <TipCard
          title="Kapasite"
          body="Operasyonlar sayfasından doktor iş yükünü kontrol edin; yoğun günlerde atamaları dengeleyin."
        />
      </section>
    </div>
  );
}

function TipCard({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-xl border border-panel-border bg-panel-surface p-4">
      <p className="text-sm font-semibold text-panel-ink">{title}</p>
      <p className="mt-1 text-xs leading-relaxed text-panel-muted">{body}</p>
    </div>
  );
}
