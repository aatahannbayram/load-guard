import type { Field } from "payload";

export const financialFields: Field[] = [
  {
    type: "collapsible",
    label: "Finans",
    admin: { initCollapsed: false },
    fields: [
      {
        type: "row",
        fields: [
          {
            name: "quotedPrice",
            type: "number",
            label: "Verilen fiyat (hasta)",
            admin: {
              description: "Hastaya teklif edilen / tahsil edilecek tutar.",
              step: 0.01,
            },
          },
          {
            name: "doctorPayout",
            type: "number",
            label: "Doktora ödenecek",
            admin: {
              description: "Doktor hakediş / operasyon ücreti.",
              step: 0.01,
            },
          },
        ],
      },
      {
        type: "row",
        fields: [
          {
            name: "otherCosts",
            type: "number",
            label: "Diğer giderler",
            admin: {
              description: "Transfer, otel, tercüman vb.",
              step: 0.01,
            },
          },
          {
            name: "currency",
            type: "select",
            defaultValue: "eur",
            options: [
              { label: "EUR (€)", value: "eur" },
              { label: "USD ($)", value: "usd" },
              { label: "TRY (₺)", value: "try" },
              { label: "ALL (Lek)", value: "all" },
            ],
          },
        ],
      },
      {
        name: "paymentStatus",
        type: "select",
        defaultValue: "unpaid",
        options: [
          { label: "Ödenmedi", value: "unpaid" },
          { label: "Kısmi ödeme", value: "partial" },
          { label: "Ödendi", value: "paid" },
        ],
        admin: { position: "sidebar" },
      },
    ],
  },
];

export const crmFields: Field[] = [
  {
    type: "collapsible",
    label: "Lead / CRM",
    admin: { initCollapsed: true },
    fields: [
      {
        name: "leadStage",
        type: "select",
        defaultValue: "inquiry",
        options: [
          { label: "Yeni talep", value: "inquiry" },
          { label: "İletişim kuruldu", value: "contacted" },
          { label: "Nitelikli lead", value: "qualified" },
          { label: "Teklif gönderildi", value: "proposal" },
          { label: "Kazanıldı", value: "won" },
          { label: "Kaybedildi", value: "lost" },
        ],
        admin: { position: "sidebar" },
      },
      {
        name: "leadPriority",
        type: "select",
        defaultValue: "normal",
        options: [
          { label: "Düşük", value: "low" },
          { label: "Normal", value: "normal" },
          { label: "Yüksek", value: "high" },
        ],
        admin: { position: "sidebar" },
      },
      { name: "followUpDate", type: "date", admin: { position: "sidebar" } },
      {
        name: "crmNotes",
        type: "textarea",
        admin: { description: "Satış / koordinasyon notları." },
      },
    ],
  },
];
