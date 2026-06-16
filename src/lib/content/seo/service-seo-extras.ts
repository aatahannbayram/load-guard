import type { SeoBundle } from "./types";

type Extra = Pick<SeoBundle, "focusKeyphrase" | "aeoSummary" | "faqItems">;

function ex(
  focusKeyphrase: string,
  aeoSummary: string,
  faq: [string, string][],
): Extra {
  return {
    focusKeyphrase,
    aeoSummary,
    faqItems: faq.map(([question, answer]) => ({ question, answer })),
  };
}

export const SERVICE_SEO_EXTRAS_SQ: Record<string, Extra> = {
  "examination-and-tests": ex(
    "ekzaminim syri Tiranë",
    "See Well në Tiranë ofron ekzaminime të plota syri dhe teste diagnostike me pajisje moderne, nga e hëna në të shtunën në Blloku.",
    [
      ["Sa zgjat një ekzaminim i plotë syri në See Well?", "Shumica e ekzaminimeve zgjasin 45–90 minuta dhe rezultatet diskutohen po aty ditë."],
      ["A nevojitet referim për ekzaminim?", "Jo. Rezervoni me telefon ose formular online për vizitë në Blloku, Tiranë."],
    ],
  ),
  "cataract-surgery": ex(
    "kirurgji katarakte Tiranë",
    "See Well kryen kirurgji moderne të kataraktës në Tiranë me fakoemulsifikim dhe lente intraokulare premium në qendër të Bllokut.",
    [
      ["Sa zgjat kirurgjia e kataraktës?", "Procedura zakonisht zgjat 15–30 minuta për sy, me anestezi lokale."],
      ["A pranoni pacientë ndërkombëtarë?", "Po. See Well ndihmon me planifikimin e konsultës dhe operacionit në Tiranë."],
    ],
  ),
  "glaucoma-treatment": ex(
    "trajtim glaukomë Tiranë",
    "See Well ofron diagnostikim dhe trajtim glaukomë në Tiranë: medikamente, lazer ose kirurgji për të mbrojtur shikimin.",
    [
      ["A shërohet glaukomë plotësisht?", "Jo, por trajtimi i hershëm ngadalëson progresionin dhe mbron shikimin e mbetur."],
      ["Si diagnostikohet glaukomë?", "Me matje presioni, vlerësim nervi optik dhe test fushë vizuale."],
    ],
  ),
  "corneal-transplantation": ex(
    "transplantim kornee Tiranë",
    "See Well vlerëson dhe kryen transplantim kornee në Tiranë për sëmundje, mbresë ose keratokonus të avancuar.",
    [
      ["Kush ka nevojë për transplant kornee?", "Pacientë me dëmtim kornee që ndikon në shikim pas vlerësimit specialist."],
      ["A ofrohet për pacientë nga jashtë?", "Po, me koordinim para vizitës dhe plan kirurgjikal në Tiranë."],
    ],
  ),
  "strabismus-surgery": ex(
    "kirurgji strabizmi Tiranë",
    "See Well trajton strabizmin në Tiranë me syze, terapi ose kirurgji muskujsh syri për fëmijë dhe të rritur.",
    [
      ["Në çfarë moshe duhet vlerësuar strabizmi?", "Sa më herët për fëmijët; të rriturit gjithashtu mund të trajtohen."],
      ["A kërkon qëndrim në spital?", "Shumica e rasteve janë kirurgji ditore me udhëzime rikuperimi."],
    ],
  ),
  vitrectomy: ex(
    "vitrektomi Tiranë",
    "See Well kryen vitrektomi në Tiranë për shkëputje retina, vrima makulare dhe komplikime diabetike të syrit.",
    [
      ["Për çfarë përdoret vitrektomia?", "Për shkëputje retina, hemorragji vitreo, membrana epiretinale dhe sëmundje diabetike."],
      ["Sa zgjat rikuperimi?", "Varion sipas rastit; kirurgu shpjegon pozicionimin dhe vizitat kontroll."],
    ],
  ),
  "vitreoretinal-injections": ex(
    "injeksion syri Tiranë",
    "See Well aplikon injeksione intravitreal në Tiranë për AMD të lagësht, edemë makulare diabetike dhe okluzion venë retinale.",
    [
      ["Sa zgjat një injeksion?", "Vetëm disa minuta me pika anestezie në ambient sterile."],
      ["Sa shpesh duhen injeksionet?", "Frekuenca përcaktohet nga oftalmologu sipas sëmundjes suaj."],
    ],
  ),
  "excimer-laser": ex(
    "kirurgji lazer syri Tiranë",
    "See Well ofron korrigjim refraktiv me lazer excimer në Tiranë pas ekzaminimit paraprak të përshtatshmërisë.",
    [
      ["A jam kandidat për lazer?", "Vlerësohet trashësia korneale, stabiliteti i recetës dhe shëndeti i syrit."],
      ["Kur mund të kthehem në punë?", "Shumë pacientë rikthehen brenda disa ditëve sipas udhëzimeve individuale."],
    ],
  ),
  "keratoconus-treatment": ex(
    "trajtim keratokonus Tiranë",
    "See Well trajton keratokonusin në Tiranë me cross-linking, lente speciale dhe opsione kirurgjikale kur nevojitet.",
    [
      ["Çfarë është cross-linking?", "Forcon korneën për të ngadalësuar progresionin e keratokonusit."],
      ["A mund të shmanget transplantimi?", "Shumë raste menaxhohen me cross-linking dhe lente; transplanti në raste të avancuara."],
    ],
  ),
  "retinal-diseases": ex(
    "sëmundje retinale Tiranë",
    "See Well diagnostikon dhe trajton retinopatinë diabetike, degenerimin makular dhe sëmundje të tjera retinale në Tiranë.",
    [
      ["Pse janë të rëndësishme kontrollet retinale?", "Zbulimi i hershëm mbron shikimin para dëmtimit të pakthyeshëm."],
      ["Çfarë trajtimesh ofrohen?", "Imazheri, injeksione, lazer dhe kirurgji vitreoretinale në një klinikë."],
    ],
  ),
  "pterygium-surgery": ex(
    "kirurgji pterigium Tiranë",
    "See Well heq pterigiumin në Tiranë me teknikë moderne grefte për të reduktuar rikthimin dhe irritimin.",
    [
      ["Kur duhet hequr pterigiumi?", "Kur shkakton irritim të vazhdueshëm ose mbulon korneën duke ulur shikimin."],
      ["A është procedurë ditore?", "Po, zakonisht me kthim në shtëpi të njëjtën ditë."],
    ],
  ),
  blepharoplasty: ex(
    "blefaroplastikë Tiranë",
    "See Well kryen blefaroplastikë në Tiranë nga specialistë okuloplastikë që prioritetizojnë funksionin dhe estetikën natyrale.",
    [
      ["A përmirëson blefaroplastika shikimin?", "Kapakët e varur mund të zgjerojnë fushën vizuale kur pengojnë shikimin."],
      ["Kush kryen kirurgjinë e kapakëve?", "Specialistë oftalmologë me përvojë në anatomi perokulare."],
    ],
  ),
  "ptosis-surgery": ex(
    "kirurgji ptosis Tiranë",
    "See Well korrigjon ptosisin në Tiranë duke rikthyer pozicionin natyral të kapakut dhe shikimin kur pengohet.",
    [
      ["Pse ptosis te fëmijët kërkon vëmendje?", "Mund të ndikojë në zhvillimin vizual nëse mbetet e patrajtuar."],
      ["Me çfarë anestezie bëhet?", "Zgjedhja varet nga mosha dhe rasti; shpjegohet në konsultë."],
    ],
  ),
  "chalazion-treatment": ex(
    "trajtim chalazion Tiranë",
    "See Well trajton chalazionin në Tiranë me kompresa të ngrohta ose heqje të shpejtë kur mbetet i pranishëm.",
    [
      ["A zhduket vetë chalazion?", "Shumë po me kompresa; nodules persistente hiqen me procedurë të shkurtër."],
      ["A është e dhimbshme heqja?", "Përdoret anestezi lokale dhe kujdes i thjeshtë pas procedurës."],
    ],
  ),
  "ectropion-entropion": ex(
    "kirurgji kapakë syri Tiranë",
    "See Well riparon ektropionin dhe entropionin në Tiranë për të mbrojtur korneën dhe reduktuar lotimin.",
    [
      ["Cili është ndryshimi?", "Ektropioni kthen kapakun jashtë; entropioni brenda duke irrituar syun."],
      ["Kur mund të ngas makinë?", "Kirurgu ju udhëzon sipas shërimit dhe rehatisë vizuale."],
    ],
  ),
  "orbital-tumours": ex(
    "tumor orbitar Tiranë",
    "See Well vlerëson tumoret orbitale në Tiranë me plan kirurgjikal okuloplastik të personalizuar.",
    [
      ["Si diagnostikohen?", "Me ekzaminim klinik dhe imazheri para rekomandimit të trajtimit."],
      ["A kryhen procedurat në See Well?", "Ekipi okuloplastik menaxhon rastet e përzgjedhura me koordinim spitalor kur duhet."],
    ],
  ),
  "botox-and-filler": ex(
    "botox sy Tiranë",
    "See Well aplikon botox dhe filler rreth syve në Tiranë, nga specialistë që njohin anatominë perokulare.",
    [
      ["A është i sigurt pranë syve?", "Planifikimi nga specialistët syri minimizon rreziqet për shikimin."],
      ["Sa zgjasin rezultatet e filler?", "Varion sipas produktit; shpjegohet në konsultë."],
    ],
  ),
  plexr: ex(
    "plexr kapakë syri Tiranë",
    "See Well ofron trajtim Plexr plazma në Tiranë si alternativë jo-kirurgjikale për kapakë të selektuar.",
    [
      ["Çfarë është Plexr?", "Përdor energji plazma për të tighten lëkurën e kapakut pa prerje kirurgjikale tradicionale."],
      ["Kush është kandidat?", "Vlerësohet laksiteti i lëkurës dhe shëndeti i syrit në konsultë."],
    ],
  ),
  "oculofacial-aesthetics": ex(
    "estetikë okulofaciale Tiranë",
    "See Well kombinon kirurgji okuloplastike dhe trajtime estetike në Tiranë, duke prioritetizuar shëndetin e syrit.",
    [
      ["Pse klinikë syri për estetikë?", "Specialistët njohin anatominë e kapakëve dhe orbitës, duke reduktuar rreziqet."],
      ["Çfarë procedurash ofrohen?", "Blefaroplastikë, ptosis, botox, filler, Plexr dhe trajtime perokulare."],
    ],
  ),
};

export const SERVICE_SEO_EXTRAS_TR: Record<string, Extra> = {
  "examination-and-tests": ex(
    "göz muayenesi Tiran",
    "See Well Tiran'da Blloku'nda pazartesiden cumartesiye modern ekipmanla kapsamlı göz muayenesi ve tanı testleri sunar.",
    [
      ["Tam göz muayenesi ne kadar sürer?", "Çoğu muayene 45–90 dakika sürer; sonuçlar aynı gün değerlendirilir."],
      ["Muayene için sevk gerekli mi?", "Hayır. Blloku'daki kliniğimizden telefon veya online form ile randevu alın."],
    ],
  ),
  "cataract-surgery": ex(
    "katarakt ameliyatı Tiran",
    "See Well Tiran'da fakoemulsifikasyon ve premium göz içi lenslerle modern katarakt cerrahisi uygular.",
    [
      ["Katarakt ameliyatı ne kadar sürer?", "Göz başına genellikle 15–30 dakika, lokal anestezi altında."],
      ["Uluslararası hastalar kabul ediliyor mu?", "Evet. Konsültasyon ve ameliyat planlaması koordine edilir."],
    ],
  ),
  "glaucoma-treatment": ex(
    "glokom tedavisi Tiran",
    "See Well Tiran'da glokom taraması, ilaç, lazer ve cerrahi seçeneklerle görme kaybını yavaşlatmayı hedefler.",
    [
      ["Glokom tamamen iyileşir mi?", "Hayır, ancak erken tedavi ilerlemeyi yavaşlatır ve kalan görme korunur."],
      ["Glokom nasıl teşhis edilir?", "Göz basıncı, optik sinir ve görme alanı testleriyle."],
    ],
  ),
  "corneal-transplantation": ex(
    "kornea nakli Tiran",
    "See Well Tiran'da kornea hastalığı, skar ve keratokonus için kornea nakli değerlendirmesi ve cerrahisi sunar.",
    [
      ["Kimler kornea nakline aday?", "Görüşü etkileyen kornea hasarı olan hastalar uzman değerlendirmesi sonrası."],
      ["Yurt dışından hastalar?", "Evet, ön değerlendirme ve Tiran'da cerrahi planlama desteklenir."],
    ],
  ),
  "strabismus-surgery": ex(
    "şaşılık ameliyatı Tiran",
    "See Well Tiran'da çocuk ve yetişkin şaşılığı için gözlük, terapi veya kas cerrahisi uygular.",
    [
      ["Şaşılık hangi yaşta tedavi edilmeli?", "Çocuklarda erken değerlendirme önemlidir; yetişkinler de tedavi edilebilir."],
      ["Hastanede yatış gerekir mi?", "Çoğu vaka günübirlik cerrahi ve taburcu sonrası takiple yürür."],
    ],
  ),
  vitrectomy: ex(
    "vitrektomi Tiran",
    "See Well Tiran'da retina dekolmanı, makula delikleri ve diyabetik göz komplikasyonları için vitrektomi yapar.",
    [
      ["Vitrektomi hangi durumlarda?", "Retina dekolmanı, vitre kanaması, epiretinal membran ve diyabetik retinopati."],
      ["İyileşme ne kadar sürer?", "Duruma göre değişir; cerrahınız pozisyon ve kontrol takvimini açıklar."],
    ],
  ),
  "vitreoretinal-injections": ex(
    "göz enjeksiyonu Tiran",
    "See Well Tiran'da yaşa bağlı makula dejenerasyonu ve diyabetik ödem için intravitreal enjeksiyon uygular.",
    [
      ["Enjeksiyon ne kadar sürer?", "Steril ortamda anestezi damlalarıyla birkaç dakika."],
      ["Ne sıklıkla yapılır?", "Hastalığa göre kişiselleştirilmiş tedavi planı oluşturulur."],
    ],
  ),
  "excimer-laser": ex(
    "lazer göz ameliyatı Tiran",
    "See Well Tiran'da excimer lazer refraktif cerrahi için detaylı uygunluk muayenesi sonrası tedavi sunar.",
    [
      ["Lazer için uygun muyum?", "Kornea kalınlığı, reçete stabilitesi ve göz sağlığı değerlendirilir."],
      ["Ne zaman işe dönebilirim?", "Çoğu hasta birkaç gün içinde normal aktivitelere döner."],
    ],
  ),
  "keratoconus-treatment": ex(
    "keratokonus tedavisi Tiran",
    "See Well Tiran'da cross-linking, özel lensler ve gerektiğinde cerrahi ile keratokonus tedavisi sunar.",
    [
      ["Cross-linking nedir?", "Korneayı güçlendirerek keratokonus ilerlemesini yavaşlatır."],
      ["Nakil şart mı?", "Birçok vaka cross-linking ve lenslerle yönetilir; ileri evrede nakil düşünülür."],
    ],
  ),
  "retinal-diseases": ex(
    "retina hastalıkları Tiran",
    "See Well Tiran'da diyabetik retinopati, AMD ve diğer retina hastalıkları için tanı ve tedavi sunar.",
    [
      ["Düzenli retina kontrolü neden önemli?", "Erken teşhis geri dönüşsüz hasardan önce görme korunmasına yardımcı olur."],
      ["Hangi tedaviler var?", "Görüntüleme, enjeksiyon, lazer ve vitreoretinal cerrahi tek çatı altında."],
    ],
  ),
  "pterygium-surgery": ex(
    "pterygium ameliyatı Tiran",
    "See Well Tiran'da pterygium çıkarımı ve modern greft teknikleriyle tekrar riskini azaltır.",
    [
      ["Ne zaman ameliyat gerekir?", "Sürekli irritasyon veya korneaya yayılıp görüşü etkilediğinde."],
      ["Günübirlik mi?", "Evet, genellikle aynı gün taburcu ile yapılır."],
    ],
  ),
  blepharoplasty: ex(
    "blefaroplasti Tiran",
    "See Well Tiran'da oküloplastik uzmanlar tarafından üst ve alt göz kapağı blefaroplasti uygulanır.",
    [
      ["Blefaroplasti görüşü iyileştirir mi?", "Sarkık üst kapaklar görüş alanını daraltıyorsa cerrahi fayda sağlayabilir."],
      ["Kimler yapar?", "Göz ve periorbital anatomiye hakim oftalmik uzmanlar."],
    ],
  ),
  "ptosis-surgery": ex(
    "pitozis ameliyatı Tiran",
    "See Well Tiran'da çocuk ve yetişkinlerde göz kapağı düşüklüğü (pitozis) cerrahi düzeltmesi yapar.",
    [
      ["Çocuklarda neden erken?", "Tedavi edilmezse görsel gelişimi etkileyebilir."],
      ["Anestezi türü?", "Yaş ve vakaya göre cerrahınız en güvenli seçeneği açıklar."],
    ],
  ),
  "chalazion-treatment": ex(
    "şalazyon tedavisi Tiran",
    "See Well Tiran'da şalazyon için sıcak kompres ve gerekirse kısa cerrahi müdahale sunar.",
    [
      ["Kendiliğinden geçer mi?", "Birçoğu kompresle düzelir; kalıcı olanlar kısa işlemle alınır."],
      ["Ağrılı mı?", "Lokal anestezi kullanılır; basit bakım talimatları verilir."],
    ],
  ),
  "ectropion-entropion": ex(
    "göz kapağı ameliyatı Tiran",
    "See Well Tiran'da ektropion ve entropion onarımı ile korneayı korur ve rahatsızlığı azaltır.",
    [
      ["Fark nedir?", "Ektropion dışa, entropion içe dönük kapak; kirpikler gözü tahriş eder."],
      ["Ne zaman araç kullanılır?", "İyileşme ve görsel konfora göre cerrahınız yönlendirir."],
    ],
  ),
  "orbital-tumours": ex(
    "orbita tümörü Tiran",
    "See Well Tiran'da orbita tümörlerinin değerlendirilmesi ve oküloplastik cerrahi planlaması yapılır.",
    [
      ["Nasıl teşhis edilir?", "Klinik muayene ve görüntüleme sonrası tedavi önerilir."],
      ["Ameliyatlar nerede?", "Seçilmiş vakalar See Well ekibi tarafından, gerektiğinde hastane koordinasyonuyla."],
    ],
  ),
  "botox-and-filler": ex(
    "botox göz çevresi Tiran",
    "See Well Tiran'da göz çevresi botox ve dolgu uygulamaları tıbbi uzmanlar tarafından yapılır.",
    [
      ["Göz yakınında güvenli mi?", "Göz uzmanları periorbital anatomiye göre planlama yaparak riski azaltır."],
      ["Dolgu ne kadar kalır?", "Ürün ve bölgeye göre değişir; konsültasyonda açıklanır."],
    ],
  ),
  plexr: ex(
    "plexr göz kapağı Tiran",
    "See Well Tiran'da seçilmiş hastalar için kesiksiz Plexr plazma göz kapağı sıkılaştırma sunar.",
    [
      ["Plexr nedir?", "Geleneksel kesi olmadan fazla kapak derisini sıkılaştırmak için plazma enerjisi kullanır."],
      ["Kimler aday?", "Deri gevşekliği ve göz sağlığı konsültasyonda değerlendirilir."],
    ],
  ),
  "oculofacial-aesthetics": ex(
    "okülofasyal estetik Tiran",
    "See Well Tiran'da cerrahi ve cerrahi dışı okülofasyal estetik, göz sağlığını önceliklendirerek sunulur.",
    [
      ["Neden göz kliniği?", "Oftalmik uzmanlar kapak ve orbita anatomisini bilir, risk azalır."],
      ["Hangi işlemler?", "Blefaroplasti, pitozis, botox, dolgu, Plexr ve periorbital tedaviler."],
    ],
  ),
};
