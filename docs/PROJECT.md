# See Well — Proje Dokümanı

Tek kaynak: mimari kararlar, tasarım sistemi, içerik kuralları ve aşama durumu.

## 1. Klinik Bilgileri (sabit veri)

- **Adres:** Rruga Ibrahim Rugova, Bllok (Cioccolatitaliani yanı), 1019 Tirana, Albania
- **Telefon:** +355 42 337777 · **Mobil:** +355 67 600 8778
- **E-posta:** info@seewell.com.al
- **Sosyal:** [facebook.com/seewell.eyeclinic](https://facebook.com/seewell.eyeclinic) · [instagram.com/seewell_eyeclinic](https://instagram.com/seewell_eyeclinic)
- **Çalışma saatleri:** Hafta içi 09:00–19:30 · Cumartesi 09:00–15:00
- **Başhekim:** Dr. Rubin Topi (Oftalmolog), 13+ yıl deneyim, Türk uzman ekip
- **Referans site:** https://seewell.com.al (içerik & görseller müşteriye ait)

## 2. Tasarım Sistemi

### Renkler (50–950 tam skala, `src/app/globals.css` @theme)

| Token | Taban | Kullanım |
|---|---|---|
| `primary` | `#0E5B5B` derin teal | marka, butonlar, koyu bölümler |
| `accent` | `#E8927C` yumuşak mercan | vurgu kelimeleri, rozetler |
| `cream` | `#F7F4EE` sıcak krem | arka plan (saf beyaz YOK) |
| `ink` | `#15201E` koyu mürekkep | metin (saf siyah YOK) |

### Tipografi

- **Başlık:** Newsreader (Google Fonts, değişken; normal + *italik* vurgu ölçülü)
- **Gövde:** Inter
- Fluid ölçek: `clamp()` ile `text-display / h1 / h2 / h3 / lead`, modüler oran 1.25

### Diğer token'lar

- Boşluk 4px tabanlı, cömert section padding
- Radius: 12px (kart 16px) — `rounded-md` / `rounded-card`
- Gölge: `shadow-soft` / `shadow-card` / `shadow-lift` (yumuşak çok katmanlı)
- Hareket: scroll reveal (fade + 8px up), `prefers-reduced-motion` destekli

### Yasaklar (jenerik "AI şablonu" sinyalleri)

mor/mavi gradyan · glassmorphism · 3D blob · parçacık efekti · her şeyi ortalamak ·
stok ikon yığını · dönen animasyonlar

### Zorunlular

editöryel & asimetrik düzen · bento-grid · gerçek fotoğraf · gerçek rakam ·
iki-font kontrastı · ritmik whitespace

## 3. i18n

- `next-intl`, locale'ler: `en` (varsayılan, prefix'siz `/`), `sq` (`/sq`), `tr` (`/tr`)
- `localePrefix: "as-needed"` — eski WP URL'leriyle 301 uyumu için EN kökte
- Çeviriler: `messages/{en,sq,tr}.json`
- Payload içerikleri de aynı üç locale ile `localized: true` alanlarda tutulur

## 4. CMS Şeması (Payload 3)

### İçerik koleksiyonları (çok dilli + SEO grubu: metaTitle, metaDescription, ogImage, focusKeyphrase)

- **services** — kategori: `examination` / `surgery` / `oculofacial`; excerpt, richtext içerik, görseller, relatedServices, draft/publish
- **doctors** — ünvan, uzmanlık, foto, bio, `team-schedule` ilişkisi, sıralama
- **departments** — açıklama + servis ilişkileri
- **blog-posts** — kapak, kategori, etiketler, yazar (→doctors), publishedAt, draft/publish
- **pages** — esnek bloklar: `hero`, `richText`, `imageWithText`, `ctaBand`, `stats`
- **gallery** — görsel + başlık + kategori (clinic/team/equipment/procedures)
- **media** — otomatik WebP (thumbnail 480 / card 900 / hero 1600 / og 1200×630), alt-text zorunlu, `replaceNote` işareti
- **team-schedule** — haftalık müsaitlik şablonları

### Hasta verisi koleksiyonları (KVKK/GDPR)

- **appointments** — ad, telefon, e-posta, hizmet, tercih edilen tarih, mesaj, durum (`new`/`confirmed`/`cancelled`)
- **health-tourism-requests** — aynı + ülke
- Kayıt oluşunca Resend ile `ADMIN_NOTIFICATION_EMAIL`'e bildirim (afterChange hook)
- Public yalnızca **create**; okuma/güncelleme admin+resepsiyon; silme sadece admin
- Tüm erişimler **audit-logs**'a yazılır (kim, hangi işlem, hangi kayıtlar, ne zaman)

### Sistem

- **users** — roller: `admin` (tam yetki) / `editor` (içerik) / `reception` (sadece talepler); rol alanını yalnızca admin değiştirebilir
- **audit-logs** — salt okunur erişim kaydı (yalnızca admin görür)
- **settings** (global) — iletişim, sosyal, çalışma saatleri

## 5. İçerik Kuralları

- Eski sitedeki metinler dil karışık ve yazım hatalıydı; tek dile getirilip düzeltildi:
  `SERVİCES→Services`, `previlige→privilege`, `Tehnology→Technology`, `boy socket→bone socket`
- **"Garantili sonuç" benzeri iddia kullanılmaz** (Google Ads sağlık politikası)
- Chatbot teşhis koymaz; "doktora danışın" der, acil durumda acil servise yönlendirir
- AI üretimleri her zaman insan onayından geçer, otomatik yayın yoktur

## 6. Yol Haritası & Durum

| # | Aşama | Durum |
|---|---|---|
| 1 | Proje iskeleti + tasarım sistemi (tokens) + i18n | ✅ Tamamlandı |
| 2 | Payload koleksiyonları + Supabase + roller + audit + seed | ✅ Tamamlandı |
| 3 | Public site bileşenleri + ana sayfa (bento grid, sayaçlar, yorumlar) | ✅ Tamamlandı |
| 4 | İç sayfa şablonları (dinamik route, Payload'dan beslenir) | ✅ Tamamlandı |
| 5 | Formlar (randevu + sağlık turizmi → DB + Resend) | ✅ Tamamlandı |
| 6 | Özel `/panel` dashboard (recharts, takvim, metrik kartları) | ✅ Tamamlandı |
| 7 | AI araçları (içerik/çeviri/SEO asistanı) + public chatbot | ✅ Tamamlandı |
| 8 | SEO teknik (schema.org, sitemap, hreflang) + GA4/GTM + 301'ler | ⬜ |
| 9 | Performans (CWV 90+) + Vercel dağıtımı | ⬜ |

## 7. Asset Referansları (Aşama 3'te indirilecek)

- Logo: `seewell.com.al/wp-content/uploads/2019/07/See-Well_logo-1.png`
- Klinik fotoğrafları: `7Q2A3555-1`, `7Q2A3748`, `7Q2A3485` (600×400 — düşük çözünürlük)
- Ekip fotoğrafları: `/wp-content/uploads/` altındaki doktor/asistan görselleri
- Tümü WebP'ye çevrilip `/public/assets` altına konacak; düşük çözünürlüklüler
  Media'da **"gerçek yüksek çözünürlüklü foto ile değiştir"** işaretiyle saklanacak

## 8. Ortam Değişkenleri

`.env.example` şablondur; gerçek değerler yalnızca yerel `.env` dosyasında tutulur
(commit edilmez):

- `DATABASE_URI` — Supabase Postgres (yerel/migration: 5432 direkt; Vercel: 6543 pooler)
- `PAYLOAD_SECRET` — uzun rastgele dize
- `RESEND_API_KEY`, `ADMIN_NOTIFICATION_EMAIL` — bildirim e-postaları
- `ANTHROPIC_API_KEY` — chatbot + panel AI araçları (Vercel AI SDK)
- `FORM_ENCRYPTION_KEY` — form PII şifreleme (opsiyonel, yoksa PAYLOAD_SECRET)
- `NEXT_PUBLIC_SITE_URL` — canonical/OG URL üretimi

## 9. Gelecek iyileştirmeler

Planlanan özellikler (Instagram DM + CRM, WhatsApp API, AI, turizm maliyetleri vb.):
**[FUTURE-ROADMAP.md](./FUTURE-ROADMAP.md)**
