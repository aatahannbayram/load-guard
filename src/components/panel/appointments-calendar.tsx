"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarPlus, Phone, Plus, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { CalendarDay, RecentRequest } from "@/lib/panel/dashboard";
import type { PanelFormOption } from "@/lib/panel/nav-counts";
import { PhoneBookingDrawer } from "@/components/panel/phone-booking-drawer";
import { usePanelMotion } from "@/components/panel/panel-motion";

const weekdayLabels = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"];

function buildMonthGrid(month: number, year: number) {
  const first = new Date(year, month, 1);
  const last = new Date(year, month + 1, 0);
  const startOffset = (first.getDay() + 6) % 7;
  const daysInMonth = last.getDate();

  const cells: Array<{ date: string | null; day: number | null }> = [];

  for (let i = 0; i < startOffset; i += 1) {
    cells.push({ date: null, day: null });
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const date = new Date(year, month, day);
    cells.push({
      day,
      date: date.toISOString().slice(0, 10),
    });
  }

  return cells;
}

function heatClass(total: number, maxTotal: number) {
  if (total <= 0) return "border-panel-border bg-panel-surface text-panel-ink";
  const ratio = total / Math.max(maxTotal, 1);
  if (ratio > 0.66) return "border-panel-500/50 bg-panel-200 text-panel-900";
  if (ratio > 0.33) return "border-panel-400/40 bg-panel-100 text-panel-800";
  return "border-panel-300/30 bg-panel-50 text-panel-700";
}

function formatDayLabel(date: string) {
  return new Date(`${date}T12:00:00`).toLocaleDateString("tr-TR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}

function statusLabel(status: RecentRequest["status"]) {
  if (status === "new") return "Yeni";
  if (status === "confirmed") return "Onaylandı";
  return "İptal";
}

function sourceLabel(source?: RecentRequest["source"]) {
  if (source === "phone") return "Telefon";
  if (source === "walk-in") return "Yüz yüze";
  if (source === "referral") return "Referans";
  return "Web";
}

function phaseLabel(phase?: RecentRequest["carePhase"]) {
  const map: Record<string, string> = {
    intake: "Kayıt",
    "pre-op": "Pre-op",
    operation: "Operasyon",
    "post-op": "Post-op",
    "follow-up": "Kontrol",
    completed: "Tamam",
  };
  return phase ? map[phase] ?? phase : null;
}

type AppointmentsCalendarProps = {
  days: CalendarDay[];
  month: number;
  year: number;
  requestsByPreferredDate: Record<string, RecentRequest[]>;
  doctors: PanelFormOption[];
  services: PanelFormOption[];
  /** Güne tıklanınca doğrudan randevu drawer açılsın */
  openBookingOnDayClick?: boolean;
};

export function AppointmentsCalendar({
  days,
  month,
  year,
  requestsByPreferredDate,
  doctors,
  services,
  openBookingOnDayClick = true,
}: AppointmentsCalendarProps) {
  const today = new Date().toISOString().slice(0, 10);
  const [selectedDate, setSelectedDate] = useState<string | null>(today);
  const [bookingOpen, setBookingOpen] = useState(false);
  const { fadeIn, reduced } = usePanelMotion();

  const dayMap = new Map(days.map((d) => [d.date, d]));
  const maxTotal = Math.max(...days.map((d) => d.total), 1);
  const cells = buildMonthGrid(month, year);
  const monthLabel = new Date(year, month, 1).toLocaleDateString("tr-TR", {
    month: "long",
    year: "numeric",
  });

  const bookingDate = selectedDate ?? today;
  const selectedRequests = selectedDate
    ? (requestsByPreferredDate[selectedDate] ?? [])
    : [];

  const handleDayClick = (date: string) => {
    setSelectedDate(date);
    if (openBookingOnDayClick) {
      setBookingOpen(true);
    }
  };

  const openBookingForSelected = () => {
    if (!selectedDate) setSelectedDate(today);
    setBookingOpen(true);
  };

  return (
    <motion.div {...fadeIn} className="relative">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-semibold capitalize text-panel-ink">{monthLabel}</p>
        <button
          type="button"
          onClick={openBookingForSelected}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-panel-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-panel-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-panel-500/40"
        >
          <Phone className="size-3.5" aria-hidden />
          Randevu ekle
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1.5 text-center text-xs">
        {weekdayLabels.map((label) => (
          <div key={label} className="py-1 font-semibold text-panel-muted">
            {label}
          </div>
        ))}
        {cells.map((cell, index) => {
          if (!cell.date || !cell.day) {
            return <div key={`empty-${index}`} className="aspect-square" />;
          }

          const stats = dayMap.get(cell.date);
          const total = stats?.total ?? 0;
          const isToday = today === cell.date;
          const isSelected = selectedDate === cell.date;

          return (
            <motion.button
              key={cell.date}
              type="button"
              onClick={() => handleDayClick(cell.date!)}
              whileHover={reduced ? undefined : { scale: 1.04 }}
              transition={{ type: "spring", stiffness: 420, damping: 28 }}
              className={cn(
                "flex aspect-square cursor-pointer flex-col items-center justify-center rounded-lg border font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-panel-500/50",
                heatClass(total, maxTotal),
                isToday && "ring-2 ring-panel-500 ring-offset-1 ring-offset-panel-surface",
                isSelected && !bookingOpen && "ring-2 ring-violet-500/70",
              )}
              aria-pressed={isSelected}
              aria-label={`${cell.day} ${monthLabel}, ${total} randevu, tıklayarak ekle`}
            >
              <span className="text-sm">{cell.day}</span>
              {total > 0 ? (
                <span className="mt-0.5 text-[10px] font-bold tabular-nums opacity-80">
                  {total}
                </span>
              ) : (
                <Plus className="mt-0.5 size-3 opacity-40" aria-hidden />
              )}
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {selectedDate && !bookingOpen ? (
          <motion.aside
            key={selectedDate}
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: 4 }}
            transition={{ duration: 0.22 }}
            className="mt-5 rounded-xl border border-panel-border bg-panel-surface p-4 shadow-panel"
          >
            <div className="mb-3 flex items-start justify-between gap-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-panel-muted">
                  Seçilen gün
                </p>
                <p className="text-base font-semibold text-panel-ink">{formatDayLabel(selectedDate)}</p>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={openBookingForSelected}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-panel-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-panel-700"
                >
                  <CalendarPlus className="size-3.5" aria-hidden />
                  Randevu ekle
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedDate(null)}
                  className="cursor-pointer rounded-lg p-1.5 text-panel-muted hover:bg-panel-100 hover:text-panel-ink"
                  aria-label="Gün seçimini kapat"
                >
                  <X className="size-4" />
                </button>
              </div>
            </div>
            {selectedRequests.length === 0 ? (
              <p className="text-sm text-panel-muted">
                Bu tarihte kayıtlı randevu yok. Güne tıklayarak veya &quot;Randevu ekle&quot; ile
                yeni kayıt oluşturabilirsiniz.
              </p>
            ) : (
              <ul className="max-h-52 space-y-2 overflow-y-auto">
                {selectedRequests.map((request) => (
                  <li
                    key={request.id}
                    className="rounded-lg border border-panel-border bg-panel-50 px-3 py-2.5 text-sm"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-semibold text-panel-ink">{request.name}</p>
                      {request.scheduledTime ? (
                        <span className="shrink-0 rounded-md bg-panel-200 px-1.5 py-0.5 text-[10px] font-bold tabular-nums text-panel-800">
                          {request.scheduledTime}
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-0.5 text-xs text-panel-muted">
                      {request.type === "health-tourism" ? "Sağlık turizmi" : "Randevu"} ·{" "}
                      {statusLabel(request.status)} · {sourceLabel(request.source)}
                      {phaseLabel(request.carePhase) ? ` · ${phaseLabel(request.carePhase)}` : ""}
                    </p>
                    {request.doctorName ? (
                      <p className="mt-0.5 text-xs font-medium text-panel-700">
                        Dr. {request.doctorName}
                      </p>
                    ) : (
                      <p className="mt-0.5 text-xs text-amber-700">Doktor atanmadı</p>
                    )}
                    {request.allergies ? (
                      <p className="mt-1 text-xs text-rose-700">⚠ {request.allergies}</p>
                    ) : null}
                  </li>
                ))}
              </ul>
            )}
          </motion.aside>
        ) : null}
      </AnimatePresence>

      <p className="mt-3 text-xs text-panel-muted">
        Güne tıklayın, randevu formu doğrudan açılır. Yoğunluk renkleri tercih edilen tarihlere göre.
      </p>

      <PhoneBookingDrawer
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
        preferredDate={bookingDate}
        doctors={doctors}
        services={services}
      />
    </motion.div>
  );
}
