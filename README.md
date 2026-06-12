# See Well — Göz Kliniği Web Sitesi & Admin Panel

Tiran/Arnavutluk'taki **See Well** oküloplastik & göz sağlığı kliniği için çok dilli
(EN/SQ/TR), SEO odaklı modern web sitesi ve entegre AI destekli yönetim paneli.

> Mevcut site: [seewell.com.al](https://seewell.com.al) — içerik ve görseller bu
> siteden taşınıp iyileştirilmektedir (site müşteriye aittir).

## Teknoloji Yığını

| Katman | Teknoloji |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack) + TypeScript strict |
| Stil | Tailwind CSS v4 + shadcn/ui + lucide-react |
| CMS | Payload CMS 3 (`/admin`) |
| Veritabanı | PostgreSQL (Supabase) |
| i18n | next-intl — `en` (varsayılan, `/`), `sq` (`/sq`), `tr` (`/tr`) |
| E-posta | Resend (randevu / sağlık turizmi bildirimleri) |
| Form | react-hook-form + zod |
| Animasyon | Framer Motion (ölçülü) |
| Grafik | recharts (özel `/panel` dashboard) |
| AI | Anthropic API (içerik, çeviri, SEO asistanları — insan onaylı) |
| Dağıtım | Vercel |

## Kurulum

```bash
# 1) Bağımlılıklar
npm install

# 2) Ortam değişkenleri — .env.example'ı kopyala ve değerleri doldur
cp .env.example .env
#    DATABASE_URI  -> Supabase Postgres bağlantı dizesi
#    PAYLOAD_SECRET -> uzun rastgele dize (örn. `openssl rand -hex 32`)
#    RESEND_API_KEY / ADMIN_NOTIFICATION_EMAIL -> e-posta bildirimleri (opsiyonel)

# 3) Veritabanı şemasını kur (migration)
npm run migrate

# 4) Geliştirme sunucusu
npm run dev
#    Site:  http://localhost:3000  (/, /sq, /tr)
#    Admin: http://localhost:3000/admin  (ilk girişte admin kullanıcısı oluşturulur)
#    Panel: http://localhost:3000/panel  (admin/resepsiyon — operasyon dashboard)

# 5) Örnek içerik (19 hizmet + 5 ekip üyesi + haftalık program)
npm run seed
```

## Komutlar

| Komut | Açıklama |
|---|---|
| `npm run dev` | Geliştirme sunucusu (`--no-server-fast-refresh`: Payload HMR uyumu) |
| `npm run build` | Üretim derlemesi |
| `npm run seed` | Temizlenmiş örnek içeriği yükler (idempotent — var olanı atlar) |
| `npm run migrate` | Bekleyen migration'ları veritabanına uygular |
| `npm run migrate:create` | Şema değişikliği sonrası yeni migration üretir |
| `npm run generate:types` | Payload koleksiyonlarından TS tipleri üretir (`src/payload-types.ts`) |
| `npm run generate:importmap` | Payload admin import map'ini günceller |
| `npm run lint` | ESLint |

## Proje Yapısı

```
src/
├── app/
│   ├── [locale]/          # Public site (en/sq/tr)
│   ├── (panel)/           # Operations dashboard (/panel)
│   └── (payload)/         # Payload admin (/admin) + REST/GraphQL API (/api)
│       └── custom.scss    # Admin paneli marka teması (teal/krem)
├── collections/           # Payload koleksiyonları
├── globals/               # Settings global'i (iletişim, saatler, sosyal)
├── access/                # Rol bazlı erişim yardımcıları
├── fields/                # Paylaşılan alanlar (SEO grubu, slug)
├── hooks/                 # Resend bildirimi, KVKK/GDPR audit log
├── i18n/                  # next-intl routing/request/navigation
├── seed/                  # Örnek içerik script'i
├── payload.config.ts      # Payload ana konfigürasyonu
└── proxy.ts               # Locale yönlendirme (middleware)
messages/                  # en.json, sq.json, tr.json çeviri dosyaları
```

Ayrıntılı mimari, tasarım sistemi kuralları, roller ve yol haritası için:
**[docs/PROJECT.md](docs/PROJECT.md)**

## Önemli Notlar

- **Hasta verisi (KVKK/GDPR):** `appointments` ve `health-tourism-requests`
  koleksiyonlarına public erişim yalnızca *create* (form gönderimi) ile sınırlıdır;
  okuma/güncelleme admin + resepsiyon rollerine açıktır ve her erişim
  `audit-logs`'a kaydedilir.
- **`.env` asla commit edilmez.** Şablon: `.env.example`.
- **Medya:** Yüklenen tüm görseller otomatik WebP'ye çevrilir (4 boyut);
  alt-text zorunludur. Eski sitedeki düşük çözünürlüklü görseller "değiştir"
  işaretiyle placeholder olarak kullanılır.
- **Sağlık içeriği:** "Garantili sonuç" benzeri iddialar kullanılmaz
  (Google Ads sağlık politikası uyumu).
