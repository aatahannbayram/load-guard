# See Well — Gelecek İyileştirmeler (Roadmap)

Bu doküman, panel ve web sitesi için planlanan özellikleri **henüz uygulanmamış** iyileştirme fikirleri olarak listeler. Öncelik, iş değeri ve teknik bağımlılıklara göre değişebilir.

**Son güncelleme:** 2026-06-12  
**İlgili doküman:** [PROJECT.md](./PROJECT.md)

---

## Öncelik özeti

| Öncelik | Özellik | İş değeri | Tahmini efor |
|--------|---------|-----------|--------------|
| P1 | Instagram DM → CRM + otomatik yanıt | Reklam lead’lerini kaçırmama | 2–4 hafta |
| P1 | WhatsApp Business API (tek inbox) | TR/AL pazarında ana kanal | 2–3 hafta |
| P2 | AI asistan (gerçek token / model) | Panel analiz + taslak cevaplar | 1–2 hafta |
| P2 | Sağlık turizmi maliyet modülü | Net marj doğruluğu | 1–2 hafta |
| P2 | Lead skorlama & otomatik takip | Dönüşüm artışı | 1 hafta |
| P3 | Hasta portalı (durum / belgeler) | Turizm müşteri deneyimi | 3–5 hafta |
| P3 | Takvim senkronu (Google Calendar) | Operasyon koordinasyonu | 1–2 hafta |
| P3 | AEO içerik asistanı (CMS) | Organik + AI arama görünürlüğü | 1–2 hafta |

---

## 1. Instagram DM entegrasyonu + otomatik cevap (P1)

### Amaç

Reklamdan (Click-to-Instagram-Direct) gelen mesajların:

1. **Otomatik CRM kaydı** (`source: instagram`, `leadStage: inquiry`)
2. **Anahtar kelime / niyet** ile hizmet ve fiyat aralığı eşleştirme
3. **Otomatik DM cevabı** (TR / EN / SQ şablonları)
4. Panelde konuşma geçmişi ve mevcut **Ara / WhatsApp** aksiyonlarıyla birleşik takip

### Ön koşullar (Meta)

- Instagram **Business/Creator** hesabı
- Bağlı **Facebook Sayfası**
- Meta Developer uygulaması: `instagram_manage_messages`, `pages_messaging`
- Canlı **HTTPS webhook** (ör. `/api/integrations/instagram/webhook`)
- Meta **App Review** (otomatik mesaj için)

### Önerilen mimari

```
Instagram DM
    → Meta Webhook
    → See Well API (doğrulama + imza)
    → lead-sync.ts (appointments / health-tourism-requests)
    → intent-parser.ts (fiyat / hizmet / acil)
    → templates.ts veya AI katmanı
    → Graph API (send message)
    → Panel CRM (leadStage, crmNotes güncelleme)
```

### Fiyat otomasyonu (örnek akış)

| Müşteri mesajı | Sistem davranışı |
|----------------|------------------|
| "Katarakt fiyatı?" | Hizmet eşleşir → paket aralığı + disclaimer + telefon isteği |
| "Merhaba" | Karşılama + hizmet listesi (icebreaker) |
| "Ağrım var" | Fiyat yok → insan devri + yüksek öncelik lead |
| Aynı kullanıcı 2. mesaj | Yeni lead değil → mevcut thread’e not |

**Disclaimer (zorunlu):** *Bilgilendirme amaçlıdır; kesin teşhis ve fiyat muayene ile belirlenir.*

### Veri modeli değişiklikleri

- `appointments.source` / `health-tourism-requests.source` → `instagram` değeri
- Opsiyonel koleksiyon: `instagram-conversations` (thread id, campaign id, mesaj log)
- Opsiyonel global: `pricing-templates` (hizmet slug → min/max €, TR/EN/SQ metin)

### Fazlar

| Faz | Kapsam |
|-----|--------|
| **1a** | Webhook + CRM lead + panel bildirimi |
| **1b** | Sabit karşılama + “ekibimiz dönüş yapacak” |
| **1c** | Hizmet bazlı fiyat şablonları (CMS veya panel tablosu) |
| **1d** | AI taslak + insan onayı; KVKK audit log |

### Ortam değişkenleri (taslak)

```env
META_APP_ID=
META_APP_SECRET=
META_PAGE_ACCESS_TOKEN=
META_VERIFY_TOKEN=
INSTAGRAM_BUSINESS_ACCOUNT_ID=
```

### Riskler

- Meta 24 saat mesaj penceresi ve politika değişiklikleri
- Sağlık içeriğinde otomatik cevap — hukuki metin onayı gerekir
- IG’de telefon bazen geç gelir; WhatsApp’a yönlendirme akışı düşünülmeli

---

## 2. WhatsApp Business API — birleşik inbox (P1)

### Amaç

Paneldeki **WhatsApp** butonunu tıklamak yerine, gelen WA mesajlarının da Instagram gibi CRM’e düşmesi; tek **Lead CRM** hattında tüm kanallar.

### Neden

Türkiye ve Arnavutluk pazarında WhatsApp, Instagram’dan daha yüksek dönüşüm verebilir. Mevcut `whatsAppHref` sadece **giden** link; **gelen** mesaj API ile yakalanır.

### Kapsam

- Meta Cloud API veya BSP (360dialog, Twilio)
- `source: whatsapp` lead kaydı
- Instagram ile **aynı intent + fiyat şablon** motorunu paylaşma
- Panelde kanal rozeti: Web · IG · WA · Telefon

### Bağımlılık

Instagram modülü ile ortak `lib/integrations/messaging/` katmanı önerilir.

---

## 3. AI asistan — canlı model bağlantısı (P2)

### Mevcut durum

`PanelAiAssistant` kural tabanlı rapor üretiyor; token/model henüz bağlı değil.

### Hedef

- Dashboard / Lead / Finans verisini context olarak LLM’e gönderme
- “Bu hafta hangi lead’lere önce dönülmeli?” gibi sorular
- Instagram/WA için **onaylı taslak cevap** önerisi (otomatik göndermeden önce)
- Maliyet sınırı: günlük token kotası, admin ayarı

### Teknik

- Mevcut `/api/chat` route genişletme veya panel-özel endpoint
- Vercel AI SDK + Anthropic (projede `@ai-sdk/anthropic` var)
- Audit: AI önerileri `crmNotes`’a “AI taslak” olarak loglanabilir

---

## 4. Sağlık turizmi — transfer / otel / tercüman maliyetleri (P2)

### Amaç

Turizm lead’lerinde net marjın doğru hesaplanması. Bugün `otherCosts` tek alan; operasyonel gerçeklikte kalemler ayrı.

### Önerilen alanlar (health-tourism-requests)

| Alan | Açıklama |
|------|----------|
| `transferCost` | Havalimanı–klinik transfer |
| `hotelCost` | Konaklama (gece × fiyat) |
| `translatorCost` | Tercüman |
| `companionCost` | Refakatçi |
| `packageCurrency` | EUR / USD / TRY |

Dashboard’da: **brüt teklif − doktor − kalemler = net klinik geliri** (mevcut `computeClinicRevenue` genişletilir).

---

## 5. Lead skorlama ve otomatik takip (P2)

### Kurallar (örnek)

- Kaynak: reklam / IG / WA → +20 puan
- `leadPriority: high` → +30
- 24 saat içinde `contacted` olmadı → panel uyarısı + AI öneri
- `quotedPrice` dolu + `proposal` aşaması → takip tarihi otomatik +3 gün

### Çıktı

- Lead kartında skor rozeti (0–100)
- `/panel/leads` üstünde “bugün aranacaklar” listesi
- İsteğe bağlı: e-posta / Slack bildirimi (Resend hook genişletme)

---

## 6. Hasta portalı — turizm müşteri deneyimi (P3)

### Amaç

Uluslararası hastanın randevu sonrası:

- Bakım aşaması (`carePhase`) görüntüleme
- Yüklenecek belgeler (pasaport, tetkik)
- Transfer / otel bilgisi
- Güvenli magic-link giriş (Clerk veya token URL)

### Not

KVKK/GDPR: hasta portalı ayrı erişim modeli ve sözleşme metni gerektirir.

---

## 7. Google Calendar / doktor takvim senkronu (P3)

### Amaç

Panel randevu takviminde oluşturulan kayıtların ilgili doktorun Google Calendar’ına yazılması; çift rezervasyon önleme.

### Kapsam

- OAuth (Google Workspace veya doktor bazlı)
- `preferredDate` + `scheduledTime` → calendar event
- İptal / erteleme iki yönlü sync (Faz 2)

---

## 8. AEO içerik asistanı — CMS içi (P3)

### Mevcut durum

SEO alanları + `/panel/seo` denetimi + JSON-LD var; içeriklerin çoğu AEO özeti / SSS boş olabilir.

### Hedef

- CMS’de “AEO özeti üret” butonu (hizmet içeriğinden 2–3 cümle)
- SSS önerisi (3–5 soru) → editör onayı → `faqItems`
- Panel SEO skorunun zaman içinde trend grafiği

---

## 9. Ödeme takibi ve tahsilat hatırlatıcıları (P3)

### Amaç

`paymentStatus: partial` lead’ler için:

- Vade tarihi alanı
- Panel uyarısı + e-posta şablonu (Resend)
- Turizm paketinde kapora / kalan bakiye ayrımı

---

## 10. Google Business & yorum senkronu (P3)

### Amaç

Google yorumlarını panelde görme; olumsuz yorumda hızlı bildirim. İsteğe bağlı: memnun hasta → yorum linki WhatsApp ile.

---

## Uygulama sırası önerisi

```mermaid
flowchart LR
  A[Faz A: Instagram webhook + CRM] --> B[Faz B: WA API ortak inbox]
  B --> C[Faz C: Fiyat şablonları + intent]
  C --> D[Faz D: AI taslak + lead skor]
  D --> E[Faz E: Turizm maliyet + portal]
```

1. **Instagram webhook + CRM** (minimum viable entegrasyon)
2. **WhatsApp API** (aynı mesaj motoru)
3. **Fiyat şablon tablosu** + çok dilli metinler
4. **AI onaylı taslak** + lead skorlama
5. Turizm maliyet kalemleri, takvim sync, hasta portalı

---

## Karar bekleyen sorular

Aşağıdakiler netleşince Faz A’ya başlanabilir:

1. Instagram hesabı Business + Facebook sayfasına bağlı mı?
2. Fiyatlar **sabit paket aralığı** mı, yoksa her zaman **“muayene sonrası”** mı?
3. Otomatik cevap dilleri: sadece TR mi, EN/SQ de mi?
4. Instagram + WhatsApp için **hazır SaaS** (Respond.io) mı, yoksa **tam See Well içi** mi tercih edilir?

---

## İlgili dosyalar (mevcut kod)

| Konu | Dosya |
|------|--------|
| Lead CRM | `src/app/(panel)/panel/(protected)/leads/` |
| Manuel / telefon lead | `src/actions/panel-requests.ts` |
| İletişim butonları | `src/components/panel/panel-contact-actions.tsx` |
| Lead analitiği | `src/lib/panel/lead-analytics.ts` |
| SEO / AEO | `src/fields/seo.ts`, `src/app/(panel)/panel/(protected)/seo/` |
| Sitemap / robots | `src/app/sitemap.ts`, `src/app/robots.ts` |

---

*Bu roadmap canlı bir dokümandır. Her özellik uygulandığında ilgili madde PROJECT.md’ye taşınabilir ve buradan “Tamamlandı” olarak işaretlenebilir.*
