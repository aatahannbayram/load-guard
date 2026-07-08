"use client";

import { useMemo, useState, useTransition } from "react";
import { useTranslations } from "next-intl";
import { Building2, FileText, Loader2, Mail, Plus, Search, UserPlus } from "lucide-react";
import { PanelDrawer } from "@/components/panel/panel-drawer";
import {
  createActivity,
  createCompany,
  createContact,
  createQuote,
  generateQuotePdf,
  sendContactEmail,
} from "@/actions/crm";
import type { Activity, Company, Contact, Deal, Quote } from "@/payload-types";
import { cn } from "@/lib/utils";

function idOf(value: number | { id: number } | null | undefined): number | null {
  if (value == null) return null;
  return typeof value === "number" ? value : value.id;
}

const STAGE_COLORS: Record<string, string> = {
  inquiry: "bg-panel-100 text-panel-700",
  qualified: "bg-blue-100 text-blue-700",
  sample_quote: "bg-amber-100 text-amber-700",
  negotiation: "bg-purple-100 text-purple-700",
  won: "bg-emerald-100 text-emerald-700",
  lost: "bg-red-100 text-red-700",
};

export function PanelCompaniesView({
  companies,
  contacts,
  deals,
  activities,
  quotes,
}: {
  companies: Company[];
  contacts: Contact[];
  deals: Deal[];
  activities: Activity[];
  quotes: Quote[];
}) {
  const t = useTranslations("panel.companies");
  const tStage = useTranslations("panel.dashboard.stage");
  const [query, setQuery] = useState("");
  const [activeId, setActiveId] = useState<number | null>(null);
  const [isPending, startTransition] = useTransition();
  const [contactForm, setContactForm] = useState({ name: "", role: "", email: "", phone: "" });
  const [activityText, setActivityText] = useState("");

  const [composeContactId, setComposeContactId] = useState<number | null>(null);
  const [emailForm, setEmailForm] = useState({ subject: "", body: "" });
  const [emailPending, setEmailPending] = useState(false);
  const [emailMessage, setEmailMessage] = useState<{ ok: boolean; text: string } | null>(null);

  const [quoteComposeDealId, setQuoteComposeDealId] = useState<number | null>(null);
  const [quoteForm, setQuoteForm] = useState({ amount: "", currency: "usd", validUntil: "" });
  const [quotePending, setQuotePending] = useState(false);
  const [quoteMessage, setQuoteMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [pdfPendingQuoteId, setPdfPendingQuoteId] = useState<number | null>(null);

  const [newCompanyOpen, setNewCompanyOpen] = useState(false);
  const [newCompanyForm, setNewCompanyForm] = useState({
    name: "",
    country: "",
    industry: "",
    website: "",
    notes: "",
  });
  const [newCompanyPending, setNewCompanyPending] = useState(false);
  const [newCompanyMessage, setNewCompanyMessage] = useState<{ ok: boolean; text: string } | null>(
    null,
  );

  const [newContactOpen, setNewContactOpen] = useState(false);
  const [newContactForm, setNewContactForm] = useState({
    companyId: "",
    name: "",
    role: "",
    email: "",
    phone: "",
  });
  const [newContactPending, setNewContactPending] = useState(false);
  const [newContactMessage, setNewContactMessage] = useState<{ ok: boolean; text: string } | null>(
    null,
  );

  const submitNewCompany = () => {
    if (!newCompanyForm.name.trim()) return;
    setNewCompanyPending(true);
    setNewCompanyMessage(null);
    startTransition(async () => {
      const result = await createCompany(newCompanyForm);
      setNewCompanyPending(false);
      setNewCompanyMessage({
        ok: result.ok,
        text: result.ok ? t("createCompanySuccess") : t("createCompanyError"),
      });
      if (result.ok) {
        setNewCompanyForm({ name: "", country: "", industry: "", website: "", notes: "" });
        setTimeout(() => {
          setNewCompanyOpen(false);
          setNewCompanyMessage(null);
        }, 900);
      }
    });
  };

  const submitNewContact = () => {
    if (!newContactForm.companyId || !newContactForm.name.trim()) return;
    setNewContactPending(true);
    setNewContactMessage(null);
    startTransition(async () => {
      const result = await createContact({
        companyId: Number(newContactForm.companyId),
        name: newContactForm.name,
        role: newContactForm.role,
        email: newContactForm.email,
        phone: newContactForm.phone,
      });
      setNewContactPending(false);
      setNewContactMessage({
        ok: result.ok,
        text: result.ok ? t("createContactSuccess") : t("createContactError"),
      });
      if (result.ok) {
        setNewContactForm({ companyId: "", name: "", role: "", email: "", phone: "" });
        setTimeout(() => {
          setNewContactOpen(false);
          setNewContactMessage(null);
        }, 900);
      }
    });
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return companies;
    return companies.filter(
      (c) => c.name.toLowerCase().includes(q) || (c.country ?? "").toLowerCase().includes(q),
    );
  }, [companies, query]);

  const active = companies.find((c) => c.id === activeId) ?? null;
  const activeContacts = contacts.filter((c) => idOf(c.company) === activeId);
  const activeDeals = deals.filter((d) => idOf(d.company) === activeId);
  const activeDealIds = new Set(activeDeals.map((d) => d.id));
  const activeActivities = activities
    .filter((a) => idOf(a.company) === activeId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const quotesByDeal = quotes.reduce<Record<number, Quote[]>>((acc, quote) => {
    const dealId = idOf(quote.deal);
    if (dealId != null && activeDealIds.has(dealId)) {
      (acc[dealId] ??= []).push(quote);
    }
    return acc;
  }, {});

  const submitContact = () => {
    if (!activeId || !contactForm.name.trim()) return;
    startTransition(async () => {
      await createContact({ companyId: activeId, ...contactForm });
      setContactForm({ name: "", role: "", email: "", phone: "" });
    });
  };

  const submitActivity = () => {
    if (!activeId || !activityText.trim()) return;
    startTransition(async () => {
      await createActivity({ companyId: activeId, type: "note", content: activityText });
      setActivityText("");
    });
  };

  const submitEmail = (contactId: number) => {
    if (!activeId || !emailForm.subject.trim() || !emailForm.body.trim()) return;
    setEmailPending(true);
    setEmailMessage(null);
    startTransition(async () => {
      const result = await sendContactEmail({
        contactId,
        companyId: activeId,
        subject: emailForm.subject,
        body: emailForm.body,
      });
      setEmailPending(false);
      if (result.ok) {
        setEmailMessage({ ok: true, text: t("emailSent") });
        setEmailForm({ subject: "", body: "" });
        setTimeout(() => {
          setComposeContactId(null);
          setEmailMessage(null);
        }, 1200);
      } else {
        const key =
          result.message === "notConfigured"
            ? "emailNotConfigured"
            : result.message === "noEmail"
              ? "emailNoAddress"
              : "emailFailed";
        setEmailMessage({ ok: false, text: t(key) });
      }
    });
  };

  const submitQuote = (dealId: number) => {
    setQuotePending(true);
    setQuoteMessage(null);
    startTransition(async () => {
      const result = await createQuote({
        dealId,
        amount: quoteForm.amount || undefined,
        currency: quoteForm.currency,
        validUntil: quoteForm.validUntil || undefined,
      });
      setQuotePending(false);
      if (result.ok) {
        setQuoteMessage({ ok: true, text: t("quoteCreated", { quoteNo: result.quoteNo ?? "" }) });
        setQuoteForm({ amount: "", currency: "usd", validUntil: "" });
        setTimeout(() => {
          setQuoteComposeDealId(null);
          setQuoteMessage(null);
        }, 1600);
      } else {
        setQuoteMessage({ ok: false, text: t("quoteFailed") });
      }
    });
  };

  const generatePdf = (quoteId: number) => {
    setPdfPendingQuoteId(quoteId);
    startTransition(async () => {
      await generateQuotePdf(quoteId);
      setPdfPendingQuoteId(null);
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-h1 font-medium text-ink-950">{t("title")}</h1>
          <p className="mt-2 text-sm text-ink-500">{t("subtitle")}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setNewContactOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-cream-300 bg-cream-50 px-4 py-2 text-sm font-semibold text-ink-800 hover:bg-cream-100"
          >
            <UserPlus className="size-4" />
            {t("newContact")}
          </button>
          <button
            type="button"
            onClick={() => setNewCompanyOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-accent-500 px-4 py-2 text-sm font-semibold text-ink-950 hover:bg-accent-400"
          >
            <Plus className="size-4" />
            {t("newCompany")}
          </button>
        </div>
      </div>

      <div className="relative max-w-sm">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-400" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("searchPlaceholder")}
          className="w-full rounded-xl border border-cream-300 bg-cream-50 py-2 pl-9 pr-3 text-sm text-ink-950 placeholder:text-ink-400 focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-600/20"
        />
      </div>

      {filtered.length > 0 ? (
        <div className="overflow-hidden rounded-card border border-cream-300/90 bg-cream-50/95 shadow-soft">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-cream-300 bg-cream-100/70 text-left text-xs font-semibold uppercase tracking-wide text-ink-500">
                <th className="px-4 py-3">{t("colName")}</th>
                <th className="px-4 py-3">{t("colCountry")}</th>
                <th className="px-4 py-3">{t("colIndustry")}</th>
                <th className="px-4 py-3 text-right">{t("colDeals")}</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((company) => (
                <tr
                  key={company.id}
                  onClick={() => setActiveId(company.id)}
                  className="cursor-pointer border-b border-cream-200 transition-colors last:border-0 hover:bg-primary-50/60"
                >
                  <td className="px-4 py-3 font-medium text-ink-950">{company.name}</td>
                  <td className="px-4 py-3 text-ink-600">{company.country ?? "—"}</td>
                  <td className="px-4 py-3 text-ink-600">{company.industry ?? "—"}</td>
                  <td className="px-4 py-3 text-right tabular-nums text-ink-700">
                    {deals.filter((d) => idOf(d.company) === company.id).length}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="rounded-card border border-cream-300/90 bg-cream-50/95 p-6 text-center text-sm text-ink-500 shadow-soft">
          {t("empty")}
        </p>
      )}

      <PanelDrawer
        open={active !== null}
        onClose={() => setActiveId(null)}
        title={active?.name ?? ""}
        subtitle={active?.industry ?? undefined}
        allowFullscreen
      >
        {active ? (
          <div className="space-y-6">
            <dl className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="font-medium text-panel-muted">{t("colCountry")}</dt>
                <dd className="mt-0.5 text-panel-ink">{active.country ?? "—"}</dd>
              </div>
              <div>
                <dt className="font-medium text-panel-muted">{t("website")}</dt>
                <dd className="mt-0.5 truncate text-panel-ink">{active.website ?? "—"}</dd>
              </div>
              {active.notes ? (
                <div className="col-span-2">
                  <dt className="font-medium text-panel-muted">{t("notes")}</dt>
                  <dd className="mt-0.5 text-panel-ink">{active.notes}</dd>
                </div>
              ) : null}
            </dl>

            <section>
              <h3 className="text-sm font-semibold text-panel-ink">{t("contactsTitle")}</h3>
              <ul className="mt-2 space-y-2">
                {activeContacts.map((contact) => (
                  <li key={contact.id} className="rounded-lg border border-panel-border p-2.5 text-sm">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-medium text-panel-ink">
                          {contact.name}
                          {contact.role ? (
                            <span className="font-normal text-panel-muted"> · {contact.role}</span>
                          ) : null}
                        </p>
                        <p className="text-xs text-panel-muted">
                          {[contact.email, contact.phone].filter(Boolean).join(" · ") || "—"}
                        </p>
                      </div>
                      {contact.email ? (
                        <button
                          type="button"
                          onClick={() => {
                            setComposeContactId((id) => (id === contact.id ? null : contact.id));
                            setEmailMessage(null);
                          }}
                          className="shrink-0 rounded-lg p-1.5 text-panel-muted hover:bg-panel-100 hover:text-panel-ink"
                          aria-label={t("sendEmail")}
                          title={t("sendEmail")}
                        >
                          <Mail className="size-4" />
                        </button>
                      ) : null}
                    </div>

                    {composeContactId === contact.id ? (
                      <div className="mt-2.5 space-y-2 border-t border-panel-border pt-2.5">
                        <input
                          value={emailForm.subject}
                          onChange={(e) =>
                            setEmailForm((f) => ({ ...f, subject: e.target.value }))
                          }
                          placeholder={t("emailSubjectPlaceholder")}
                          className="panel-input w-full text-xs"
                        />
                        <textarea
                          value={emailForm.body}
                          onChange={(e) => setEmailForm((f) => ({ ...f, body: e.target.value }))}
                          placeholder={t("emailBodyPlaceholder")}
                          rows={4}
                          className="panel-input w-full text-xs"
                        />
                        <button
                          type="button"
                          onClick={() => submitEmail(contact.id)}
                          disabled={
                            emailPending || !emailForm.subject.trim() || !emailForm.body.trim()
                          }
                          className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-accent-500 px-3 py-1.5 text-xs font-semibold text-ink-950 hover:bg-accent-400 disabled:opacity-60"
                        >
                          {emailPending ? (
                            <Loader2 className="size-3.5 animate-spin" />
                          ) : (
                            <Mail className="size-3.5" />
                          )}
                          {emailPending ? t("sending") : t("sendEmail")}
                        </button>
                        {emailMessage ? (
                          <p
                            className={cn(
                              "text-xs",
                              emailMessage.ok ? "text-emerald-700" : "text-red-700",
                            )}
                          >
                            {emailMessage.text}
                          </p>
                        ) : null}
                      </div>
                    ) : null}
                  </li>
                ))}
                {activeContacts.length === 0 ? (
                  <li className="text-sm text-panel-muted">{t("noContacts")}</li>
                ) : null}
              </ul>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <input
                  value={contactForm.name}
                  onChange={(e) => setContactForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder={t("contactNamePlaceholder")}
                  className="panel-input col-span-2"
                />
                <input
                  value={contactForm.role}
                  onChange={(e) => setContactForm((f) => ({ ...f, role: e.target.value }))}
                  placeholder={t("contactRolePlaceholder")}
                  className="panel-input"
                />
                <input
                  value={contactForm.phone}
                  onChange={(e) => setContactForm((f) => ({ ...f, phone: e.target.value }))}
                  placeholder={t("contactPhonePlaceholder")}
                  className="panel-input"
                />
                <input
                  value={contactForm.email}
                  onChange={(e) => setContactForm((f) => ({ ...f, email: e.target.value }))}
                  placeholder={t("contactEmailPlaceholder")}
                  className="panel-input col-span-2"
                />
                <button
                  type="button"
                  onClick={submitContact}
                  disabled={isPending}
                  className="col-span-2 rounded-lg bg-panel-100 px-3 py-2 text-sm font-semibold text-panel-700 hover:bg-panel-200 disabled:opacity-60"
                >
                  {t("addContact")}
                </button>
              </div>
            </section>

            <section>
              <h3 className="text-sm font-semibold text-panel-ink">{t("dealsTitle")}</h3>
              <ul className="mt-2 space-y-2">
                {activeDeals.map((deal) => (
                  <li key={deal.id} className="rounded-lg border border-panel-border p-2.5 text-sm">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-medium text-panel-ink">{deal.title}</span>
                      <div className="flex shrink-0 items-center gap-1.5">
                        <span
                          className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
                            STAGE_COLORS[deal.stage ?? "inquiry"] ?? "bg-panel-100 text-panel-700"
                          }`}
                        >
                          {tStage(deal.stage ?? "inquiry")}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setQuoteComposeDealId((id) => (id === deal.id ? null : deal.id));
                            setQuoteMessage(null);
                          }}
                          className="rounded-lg p-1.5 text-panel-muted hover:bg-panel-100 hover:text-panel-ink"
                          aria-label={t("newQuote")}
                          title={t("newQuote")}
                        >
                          <FileText className="size-4" />
                        </button>
                      </div>
                    </div>

                    {quotesByDeal[deal.id]?.length ? (
                      <ul className="mt-2 space-y-1.5">
                        {quotesByDeal[deal.id].map((quote) => {
                          const pdf =
                            quote.pdfFile && typeof quote.pdfFile !== "number"
                              ? quote.pdfFile
                              : null;
                          return (
                            <li
                              key={quote.id}
                              className="flex items-center justify-between text-xs text-panel-muted"
                            >
                              <span className="font-mono">{quote.quoteNo}</span>
                              <span className="flex items-center gap-2">
                                <span>
                                  {quote.amount != null
                                    ? `${quote.amount.toLocaleString()} ${quote.currency?.toUpperCase()}`
                                    : "—"}
                                  {" · "}
                                  {quote.status}
                                </span>
                                {pdf?.url ? (
                                  <a
                                    href={pdf.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-semibold text-panel-700 hover:text-panel-ink"
                                  >
                                    {t("viewPdf")}
                                  </a>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => generatePdf(quote.id)}
                                    disabled={pdfPendingQuoteId === quote.id}
                                    className="inline-flex items-center gap-1 font-semibold text-panel-700 hover:text-panel-ink disabled:opacity-60"
                                  >
                                    {pdfPendingQuoteId === quote.id ? (
                                      <Loader2 className="size-3 animate-spin" />
                                    ) : null}
                                    {t("generatePdf")}
                                  </button>
                                )}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    ) : null}

                    {quoteComposeDealId === deal.id ? (
                      <div className="mt-2.5 space-y-2 border-t border-panel-border pt-2.5">
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            value={quoteForm.amount}
                            onChange={(e) =>
                              setQuoteForm((f) => ({ ...f, amount: e.target.value }))
                            }
                            placeholder={t("quoteAmountPlaceholder")}
                            inputMode="decimal"
                            className="panel-input text-xs"
                          />
                          <select
                            value={quoteForm.currency}
                            onChange={(e) =>
                              setQuoteForm((f) => ({ ...f, currency: e.target.value }))
                            }
                            className="panel-input text-xs"
                          >
                            <option value="usd">USD</option>
                            <option value="eur">EUR</option>
                            <option value="try">TRY</option>
                          </select>
                        </div>
                        <input
                          type="date"
                          value={quoteForm.validUntil}
                          onChange={(e) =>
                            setQuoteForm((f) => ({ ...f, validUntil: e.target.value }))
                          }
                          className="panel-input w-full text-xs"
                        />
                        <button
                          type="button"
                          onClick={() => submitQuote(deal.id)}
                          disabled={quotePending}
                          className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-accent-500 px-3 py-1.5 text-xs font-semibold text-ink-950 hover:bg-accent-400 disabled:opacity-60"
                        >
                          {quotePending ? (
                            <Loader2 className="size-3.5 animate-spin" />
                          ) : (
                            <FileText className="size-3.5" />
                          )}
                          {quotePending ? t("creating") : t("newQuote")}
                        </button>
                        {quoteMessage ? (
                          <p
                            className={cn(
                              "text-xs",
                              quoteMessage.ok ? "text-emerald-700" : "text-red-700",
                            )}
                          >
                            {quoteMessage.text}
                          </p>
                        ) : null}
                      </div>
                    ) : null}
                  </li>
                ))}
                {activeDeals.length === 0 ? (
                  <li className="text-sm text-panel-muted">{t("noDeals")}</li>
                ) : null}
              </ul>
            </section>

            <section>
              <h3 className="text-sm font-semibold text-panel-ink">{t("activityTitle")}</h3>
              <ul className="mt-2 space-y-2">
                {activeActivities.map((activity) => (
                  <li key={activity.id} className="rounded-lg border border-panel-border p-2.5 text-sm">
                    <p className="text-panel-ink">{activity.content}</p>
                    <p className="mt-1 text-xs text-panel-muted">
                      {new Date(activity.createdAt).toLocaleDateString()}
                    </p>
                  </li>
                ))}
                {activeActivities.length === 0 ? (
                  <li className="text-sm text-panel-muted">{t("noActivity")}</li>
                ) : null}
              </ul>
              <div className="mt-3 flex gap-2">
                <input
                  value={activityText}
                  onChange={(e) => setActivityText(e.target.value)}
                  placeholder={t("activityPlaceholder")}
                  className="panel-input flex-1"
                />
                <button
                  type="button"
                  onClick={submitActivity}
                  disabled={isPending}
                  className="rounded-lg bg-accent-500 px-3 py-2 text-sm font-semibold text-ink-950 hover:bg-accent-400 disabled:opacity-60"
                >
                  {t("addActivity")}
                </button>
              </div>
            </section>
          </div>
        ) : null}
      </PanelDrawer>

      <PanelDrawer
        open={newCompanyOpen}
        onClose={() => setNewCompanyOpen(false)}
        title={t("newCompanyTitle")}
      >
        <div className="space-y-3">
          <input
            value={newCompanyForm.name}
            onChange={(e) => setNewCompanyForm((f) => ({ ...f, name: e.target.value }))}
            placeholder={t("companyNamePlaceholder")}
            className="panel-input w-full"
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              value={newCompanyForm.country}
              onChange={(e) => setNewCompanyForm((f) => ({ ...f, country: e.target.value }))}
              placeholder={t("countryPlaceholder")}
              className="panel-input"
            />
            <input
              value={newCompanyForm.industry}
              onChange={(e) => setNewCompanyForm((f) => ({ ...f, industry: e.target.value }))}
              placeholder={t("industryPlaceholder")}
              className="panel-input"
            />
          </div>
          <input
            value={newCompanyForm.website}
            onChange={(e) => setNewCompanyForm((f) => ({ ...f, website: e.target.value }))}
            placeholder={t("websitePlaceholder")}
            className="panel-input w-full"
          />
          <textarea
            value={newCompanyForm.notes}
            onChange={(e) => setNewCompanyForm((f) => ({ ...f, notes: e.target.value }))}
            placeholder={t("notesPlaceholder")}
            rows={3}
            className="panel-input w-full"
          />
          <button
            type="button"
            onClick={submitNewCompany}
            disabled={newCompanyPending || !newCompanyForm.name.trim()}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent-500 px-4 py-2.5 text-sm font-semibold text-ink-950 hover:bg-accent-400 disabled:opacity-60"
          >
            {newCompanyPending ? <Loader2 className="size-4 animate-spin" /> : <Building2 className="size-4" />}
            {newCompanyPending ? t("creating") : t("create")}
          </button>
          {newCompanyMessage ? (
            <p
              className={cn(
                "text-sm",
                newCompanyMessage.ok ? "text-emerald-700" : "text-red-700",
              )}
            >
              {newCompanyMessage.text}
            </p>
          ) : null}
        </div>
      </PanelDrawer>

      <PanelDrawer
        open={newContactOpen}
        onClose={() => setNewContactOpen(false)}
        title={t("newContactTitle")}
      >
        <div className="space-y-3">
          {companies.length > 0 ? (
            <select
              value={newContactForm.companyId}
              onChange={(e) => setNewContactForm((f) => ({ ...f, companyId: e.target.value }))}
              className="panel-input w-full"
            >
              <option value="">{t("selectCompany")}</option>
              {companies.map((company) => (
                <option key={company.id} value={company.id}>
                  {company.name}
                </option>
              ))}
            </select>
          ) : (
            <p className="text-sm text-panel-muted">{t("noCompaniesYet")}</p>
          )}
          <input
            value={newContactForm.name}
            onChange={(e) => setNewContactForm((f) => ({ ...f, name: e.target.value }))}
            placeholder={t("contactNamePlaceholder")}
            className="panel-input w-full"
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              value={newContactForm.role}
              onChange={(e) => setNewContactForm((f) => ({ ...f, role: e.target.value }))}
              placeholder={t("contactRolePlaceholder")}
              className="panel-input"
            />
            <input
              value={newContactForm.phone}
              onChange={(e) => setNewContactForm((f) => ({ ...f, phone: e.target.value }))}
              placeholder={t("contactPhonePlaceholder")}
              className="panel-input"
            />
          </div>
          <input
            value={newContactForm.email}
            onChange={(e) => setNewContactForm((f) => ({ ...f, email: e.target.value }))}
            placeholder={t("contactEmailPlaceholder")}
            className="panel-input w-full"
          />
          <button
            type="button"
            onClick={submitNewContact}
            disabled={
              newContactPending || !newContactForm.companyId || !newContactForm.name.trim()
            }
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent-500 px-4 py-2.5 text-sm font-semibold text-ink-950 hover:bg-accent-400 disabled:opacity-60"
          >
            {newContactPending ? <Loader2 className="size-4 animate-spin" /> : <UserPlus className="size-4" />}
            {newContactPending ? t("creating") : t("create")}
          </button>
          {newContactMessage ? (
            <p
              className={cn(
                "text-sm",
                newContactMessage.ok ? "text-emerald-700" : "text-red-700",
              )}
            >
              {newContactMessage.text}
            </p>
          ) : null}
        </div>
      </PanelDrawer>
    </div>
  );
}
