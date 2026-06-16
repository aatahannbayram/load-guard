import type { ServiceLocaleBundle } from "./service-locale-types";

export const SERVICE_LOCALES_TR: Record<string, ServiceLocaleBundle> = {
  "examination-and-tests": {
    title: "Muayene ve testler",
    excerpt:
      "Oftalmolojinin her alanında doğru tanı için modern ekipmanla kapsamlı göz muayenesi ve tanı testleri.",
    content: [
      "See Well, oftalmolojinin tüm alanlarında tanı hizmeti sunar. Doğru tanı için deneyim ve ileri teknolojiyi bir arada kullanırız.",
      "Muayeneler pazartesiden cumartesiye yapılır. Çoğu test tek ziyarette tamamlanır; sonuçlar ve tedavi seçenekleri aynı gün değerlendirilir.",
    ],
    procedureDuration: "Tam muayene için 45–90 dakika",
    recoveryTime: "İyileşme gerekmez; sonuçlar aynı gün paylaşılır",
    candidacy:
      "Görme değişikliği, göz rahatsızlığı, diyabet, glokom aile öyküsü veya rutin göz kontrolü gereken herkes.",
    metaTitle: "Göz muayenesi ve testler Tiran | See Well",
    metaDescription:
      "See Well'de modern ekipmanla kapsamlı göz muayenesi ve tanı, Tiran Blloku.",
  },
  "cataract-surgery": {
    title: "Katarakt ameliyatı",
    excerpt:
      "Deneyimli cerrahlar tarafından uygulanan modern fakoemülsifikasyon ve premium mercek seçenekleri.",
    content: [
      "Katarakt, göz merceğinin bulanıklaşmasıdır ve görme yavaş yavaş azalır. Ameliyatta bulanık mercek şeffaf yapay mercek (IOL) ile değiştirilir.",
      "Mikro kesiden fakoemülsifikasyon tekniği hızlı iyileşme sağlar. Multifokal ve torik mercekler konsültasyonda değerlendirilir.",
    ],
    procedureDuration: "Göz başına 15–30 dakika",
    recoveryTime: "Çoğu hasta 1–2 hafta içinde normal aktiviteye döner",
    candidacy:
      "Katarakt günlük yaşamı etkileyen yetişkinler; uygunluk ve mercek tipi konsültasyonda belirlenir.",
    metaTitle: "Katarakt ameliyatı Tiran | See Well",
    metaDescription:
      "See Well'de modern katarakt cerrahisi ve premium mercek seçenekleri.",
  },
  "glaucoma-treatment": {
    title: "Glokom tedavisi",
    excerpt:
      "Erken tanı ve kişiselleştirilmiş glokom tedavisi: damla, lazer veya cerrahi seçenekler.",
    content: [
      "Glokom, genellikle yüksek göz basıncıyla ilişkili optik sinir hasarıdır. Görme kaybı geri dönüşsüz olduğu için erken tanı kritiktir.",
      "Tedavi damla, lazer veya cerrahi ile göz basıncını düşürmeyi ve kalan görme alanını korumayı hedefler.",
    ],
    procedureDuration: "Konsültasyon 30–45 dk; lazer/cerrahi değişir",
    recoveryTime: "Damla: yok; lazer: 1–2 gün; cerrahi: 1–2 hafta",
    candidacy:
      "Yüksek göz basıncı, optik sinir değişikliği veya glokom aile öyküsü olan hastalar.",
    metaTitle: "Glokom tedavisi Tiran | See Well",
    metaDescription:
      "See Well'de kişiselleştirilmiş glokom tanı ve tedavisi.",
  },
  "corneal-transplantation": {
    title: "Kornea nakli",
    excerpt:
      "Kornea hastalığı, skar veya keratokonus nedeniyle görme kaybında kornea nakli.",
    content: [
      "Kornea naklinde hasarlı doku sağlıklı donör dokusuyla değiştirilir; bulutlu veya düzensiz korneada görme restore edilebilir.",
      "Her vaka için uygun teknik, gerektiğinde lameller (kısmi kalınlık) yöntemler dahil önerilir.",
    ],
    procedureDuration: "Tekniğe göre 1–2 saat",
    recoveryTime: "Görme haftalar-aylar içinde iyileşir; uzun takip gerekir",
    candidacy:
      "Kornea skarı, ileri keratokonus veya daha az invaziv seçeneklerin yetersiz kaldığı durumlar.",
    metaTitle: "Kornea nakli Tiran | See Well",
    metaDescription:
      "See Well'de kornea nakli ve uzman değerlendirme.",
  },
  "strabismus-surgery": {
    title: "Şaşılık ameliyatı",
    excerpt:
      "Çocuk ve yetişkinlerde göz hizası, derinlik algısı ve görünüm için şaşılık düzeltmesi.",
    content: [
      "Şaşılık, gözlerin hizasız olmasıdır; görme ve özgüveni etkileyebilir. Çocuklarda sık, yetişkinlerde de görülebilir.",
      "Tedavi gözlük, terapi veya göz kası cerrahisi içerebilir. Çocuklarda erken tedavi en iyi sonuçları verir.",
    ],
    procedureDuration: "45–90 dakika",
    recoveryTime: "Okul/işe ~1 hafta; tam hizalama haftalar içinde",
    candidacy:
      "Gözlük/terapi yeterli olmayan kalıcı göz hizasızlığı olan çocuk ve yetişkinler.",
    metaTitle: "Şaşılık ameliyatı Tiran | See Well",
    metaDescription:
      "See Well'de çocuk ve yetişkin şaşılık cerrahisi.",
  },
  vitrectomy: {
    title: "Vitroktomi",
    excerpt:
      "Retina dekolmanı, makula deliği, diyabetik göz hastalığı ve arka segment cerrahisi.",
    content: [
      "Vitroktomi, retina dekolmanı, makula deliği, epiretinal membran ve diyabetik komplikasyonlar gibi durumlarda vitreus jelinin çıkarıldığı mikrocerrahidir.",
    ],
    procedureDuration: "1–3 saat",
    recoveryTime: "2–6 hafta; pozisyon kısıtları önerilebilir",
    candidacy:
      "Retina dekolmanı, makula deliği, membran veya diyabetik retina komplikasyonları.",
    metaTitle: "Vitroktomi Tiran | See Well",
    metaDescription:
      "See Well'de ileri vitreoretinal cerrahi.",
  },
  "vitreoretinal-injections": {
    title: "Vitreoretinal enjeksiyonlar",
    excerpt:
      "Yaşa bağlı makula dejenerasyonu, diyabetik makula ödemi ve retinal ven oklüzyonu için intravitreal enjeksiyonlar.",
    content: [
      "İntravitreal enjeksiyonlar, yaşa bağlı makula dejenerasyonu, diyabetik makula ödemi ve retinal ven oklüzyonu gibi durumlarda ilacı doğrudan göze uygular.",
      "İşlem birkaç dakika sürer; lokal damla anestezi ile steril ortamda yapılır.",
    ],
    procedureDuration: "10–15 dakika",
    recoveryTime: "Aynı gün; hafif irritasyon 24–48 saat",
    candidacy:
      "Yaşa bağlı makula dejenerasyonu (yaş), diyabetik makula ödemi veya retinal ven oklüzyonu.",
    metaTitle: "Göz içi enjeksiyon Tiran | See Well",
    metaDescription:
      "See Well'de anti-VEGF intravitreal enjeksiyon tedavisi.",
  },
  "excimer-laser": {
    title: "Excimer lazer (refraktif cerrahi)",
    excerpt:
      "Miyopi, hipermetropi ve astigmat için lazer görme düzeltmesi — gözlük bağımlılığını azaltır.",
    content: [
      "Excimer lazer, korneayı şekillendirerek miyopi, hipermetropi ve astigmat gibi kırma kusurlarını düzeltir.",
      "Detaylı preoperatif muayene, gözün uygunluğunu ve en uygun tekniği belirler.",
    ],
    procedureDuration: "İki göz için 10–20 dakika",
    recoveryTime: "Çoğu hasta 2–5 gün içinde işe döner",
    candidacy:
      "Stabil reçete, yeterli kornea kalınlığı ve preoperatif testlerle onaylanmış sağlıklı gözler.",
    metaTitle: "Excimer lazer Tiran | See Well",
    metaDescription:
      "See Well'de excimer lazer refraktif cerrahi.",
  },
  "keratoconus-treatment": {
    title: "Keratokonus tedavisi",
    excerpt:
      "Keratokonusu stabilize etmek ve görme korumak için korneal cross-linking ve diğer seçenekler.",
    content: [
      "Keratokonus, korneanın incelmesi ve şişmesidir. Cross-linking (CXL) korneayı güçlendirir ve ilerlemeyi yavaşlatır veya durdurur.",
      "Evreye göre özel lensler, halka segmentleri veya ileri vakalarda kornea nakli uygulanabilir.",
    ],
    procedureDuration: "Cross-linking: göz başına ~1 saat",
    recoveryTime: "Birkaç gün ışığa hassasiyet; haftalar içinde stabilizasyon",
    candidacy:
      "Kornea güçlendirme ile görme korunabilecek progresif keratokonus.",
    metaTitle: "Keratokonus tedavisi Tiran | See Well",
    metaDescription:
      "See Well'de korneal cross-linking ve keratokonus tedavisi.",
  },
  "retinal-diseases": {
    title: "Retina hastalıkları",
    excerpt:
      "Diyabetik retinopati, makula dejenerasyonu ve diğer retina hastalıklarının tanı ve tedavisi.",
    content: [
      "Retina, gözün ışığa duyarlı arka tabakasıdır. Diyabetik retinopati ve makula dejenerasyonu zamanında tanı ve takip gerektirir.",
      "Kliniğimizde retina görüntüleme, lazer, enjeksiyon ve cerrahi seçenekleri bir arada sunulur.",
    ],
    procedureDuration: "Ziyaret süresi değişir; görüntüleme aynı gün",
    recoveryTime: "Tedaviye göre değişir (enjeksiyon, lazer veya cerrahi)",
    candidacy:
      "Diyabetik retinopati, makula dejenerasyonu, retina yırtığı veya açıklanamayan görme kaybı.",
    metaTitle: "Retina hastalıkları Tiran | See Well",
    metaDescription:
      "See Well'de retina tanı ve tedavisi.",
  },
  "pterygium-surgery": {
    title: "Pterygium ameliyatı",
    excerpt:
      "Modern greft tekniğiyle pterygium (sürüngen göz) çıkarımı ve nüks riskinin azaltılması.",
    content: [
      "Pterygium, göz yüzeyinde iyi huylu bir büyümedir; korneayı kapladığında görme etkilenebilir. Konjonktival oto-greft ile düşük nüks oranı hedeflenir.",
    ],
    procedureDuration: "30–45 dakika",
    recoveryTime: "1–2 hafta damla ve güneşten koruma ile",
    candidacy:
      "Konservatif tedaviye yanıt vermeyen, büyüyen veya rahatsız edici pterygium.",
    metaTitle: "Pterygium ameliyatı Tiran | See Well",
    metaDescription:
      "See Well'de pterygium cerrahisi ve greft tekniği.",
  },
  blepharoplasty: {
    title: "Blefaroplasti (göz kapağı estetiği)",
    excerpt:
      "Fazla deri ve yağ dokusunu alarak üst ve alt göz kapağı estetiği.",
    content: [
      "Blefaroplasti, üst/alt kapaklardaki fazla deri ve yağı alır; sarkık kapak ve torba görünümünü düzeltir. Üst kapak görme alanını kapatıyorsa işlevsel fayda da sağlayabilir.",
      "Göz uzmanları tarafından yapılan oküloplastik cerrahide See Well, önce göz güvenliğini önceler.",
    ],
    procedureDuration: "45–90 dakika",
    recoveryTime: "Şişlik/morluk 1–2 haftada azalır",
    candidacy:
      "Fazla kapak derisi veya alt torba; göz sağlığı cerrahiye uygun olduğunda.",
    metaTitle: "Blefaroplasti Tiran | See Well",
    metaDescription:
      "See Well'de göz kapağı estetiği — oküloplastik uzmanlar.",
  },
  "ptosis-surgery": {
    title: "Ptosis ameliyatı",
    excerpt:
      "Çocuk ve yetişkinlerde düşük üst göz kapağı (ptosis) cerrahi düzeltmesi.",
    content: [
      "Ptosis, üst kapağın düşük olmasıdır; ciddi vakalarda görme alanını kapatabilir. Çocuklarda tedavi edilmezse görsel gelişim etkilenebilir.",
      "Cerrahi, kapağı kaldıran kası güçlendirir veya ayarlar.",
    ],
    procedureDuration: "45–60 dakika",
    recoveryTime: "1–2 hafta; çocuklarda daha sık takip",
    candidacy:
      "Görme alanını kapatan veya görünümü etkileyen düşük üst kapak.",
    metaTitle: "Ptosis ameliyatı Tiran | See Well",
    metaDescription:
      "See Well'de ptosis (düşük kapak) cerrahisi.",
  },
  "chalazion-treatment": {
    title: "Şalazyon tedavisi",
    excerpt:
      "Kapak bezi tıkanıklığına bağlı şalazyon tedavisi ve küçük cerrahi çıkarım.",
    content: [
      "Şalazyon, kapak bezinin tıkanmasıyla oluşan küçük kitlelerdir. Çoğu sıcak kompresle geçer; kalıcı olanlar kısa ofis prosedürüyle alınır.",
    ],
    procedureDuration: "Gerekirse 10–20 dakika",
    recoveryTime: "Ofis müdahalesi sonrası 1–3 gün",
    candidacy:
      "Haftalarca kompres ve hijyene rağmen geçmeyen şalazyon.",
    metaTitle: "Şalazyon tedavisi Tiran | See Well",
    metaDescription:
      "See Well'de şalazyon tedavisi ve kapak bakımı.",
  },
  "ectropion-entropion": {
    title: "Ektropion ve entropion onarımı",
    excerpt:
      "Dışa (ektropion) veya içe (entropion) dönük göz kapağı düzeltmesi.",
    content: [
      "Ektropion ve entropion irritasyon, sulanma ve kornea hasarına yol açabilir. Cerrahi onarım kapak pozisyonunu ve kornea korumasını restore eder.",
    ],
    procedureDuration: "45–60 dakika",
    recoveryTime: "1–2 hafta dikiş bakımı ile",
    candidacy:
      "İrritasyon, sulanma veya kornea maruziyeti yapan kapak dönüşü.",
    metaTitle: "Ektropion/entropion Tiran | See Well",
    metaDescription:
      "See Well'de kapak dönüşü cerrahi onarımı.",
  },
  "orbital-tumours": {
    title: "Orbital tümörler",
    excerpt:
      "Orbit (göz çukuru) tümörlerinin değerlendirilmesi ve cerrahi yönetimi.",
    content: [
      "Oküloplastik cerrahi; kapak, gözyaşı sistemi, orbit ve komşu yüz yapılarının deformitelerini yönetir.",
      "Orbital tümörler dikkatli görüntüleme, tanı ve kişiselleştirilmiş cerrahi plan gerektirir.",
    ],
    procedureDuration: "Vaka karmaşıklığına göre değişir",
    recoveryTime: "Bireysel; takip ve görüntüleme şart",
    candidacy:
      "Orbital kitle, proptozis veya muayene/görüntüleme sonrası tümör şüphesi.",
    metaTitle: "Orbital tümör Tiran | See Well",
    metaDescription:
      "See Well'de orbital tümör değerlendirmesi.",
  },
  "botox-and-filler": {
    title: "Botox ve dolgu",
    excerpt:
      "Göz çevresi medikal estetik: botulinum toksin ve dolgu — uzman hekimlerce.",
    content: [
      "Botox ve dolgu, göz çevresi kırışıklıklarını yumuşatır ve hacim kaybını giderir. See Well'de periorbital anatomiyi iyi bilen hekimler uygular.",
    ],
    procedureDuration: "15–30 dakika",
    recoveryTime: "Minimal; 24 saat ovma yapmayın",
    candidacy:
      "Cerrahi istemeyen sağlıklı yetişkinler; hamilelik/aktif enfeksiyonda uygun değil.",
    metaTitle: "Botox dolgu göz çevresi Tiran | See Well",
    metaDescription:
      "See Well'de göz çevresi Botox ve dolgu uygulamaları.",
  },
  plexr: {
    title: "Plexr (plazma tedavisi)",
    excerpt:
      "Kesiksiz plazma ile kapak sıkılaştırma ve cilt yenileme.",
    content: [
      "Plexr, plazma enerjisiyle fazla kapak derisini sıkılaştırır ve ince kırışıklıkları tedavi eder — seçilmiş hastalar için daha kısa iyileşmeli alternatif.",
    ],
    procedureDuration: "Seans başına 30–45 dakika",
    recoveryTime: "Kabuklar 5–7 günde iyileşir; birden fazla seans gerekebilir",
    candidacy:
      "Hafif-orta kapak derisi fazlalığı; cerrahi istenmeyen gerçekçi beklentili hastalar.",
    metaTitle: "Plexr plazma Tiran | See Well",
    metaDescription:
      "See Well'de Plexr plazma kapak tedavisi.",
  },
  "oculofacial-aesthetics": {
    title: "Okülofasyal estetik",
    excerpt:
      "Uzman hekimlerce göz ve yüz estetiği — invaziv/non-invaziv, anti-aging ve cilt bakımı.",
    content: [
      "Oküloplastik cerrahi; kapak, gözyaşı sistemi, orbit ve yüz yapılarını kapsar.",
      "Kliniğimizde invaziv ve non-invaziv estetik, anti-aging ve ameliyat sonrası bakım sunulur; göz sağlığı her zaman önceliklidir.",
    ],
    procedureDuration: "Seçilen işleme göre değişir",
    recoveryTime: "Non-invaziv aynı gün; cerrahi 1–2 hafta",
    candidacy:
      "Sağlıklı gözlerle periorbital estetik veya rekonstrüktif bakım isteyen hastalar.",
    metaTitle: "Okülofasyal estetik Tiran | See Well",
    metaDescription:
      "See Well'de göz ve yüz estetiği — oküloplastik uzmanlar.",
  },
};
