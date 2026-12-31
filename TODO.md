# Yayın öncesi kapatılması gerekenler

Bu maddeler kod içinde `TODO:` olarak da işaretli. Numaralandırma öncelik sırasına göre:
1–4 hukuki risk taşır, 6–7 dönüşümü doğrudan etkiler, 8–10 tamamlayıcıdır.
(Teslimat platformu linkleri maddesi kapatıldı — gerçek sipariş sayfalarına bağlandı.)

## 1. Impressum verileri — hukuki zorunluluk

`src/data/site.ts` içindeki köşeli parantezli alanlar. Eksik veya yanlış Impressum
Almanya'da doğrudan Abmahnung riskidir.

- [x] `legalForm` — `GmbH` olarak onaylandı.
- [x] `representative` — `Mikail Akar` olarak onaylandı.
- [x] `registerCourt` + `registerNumber` — Amtsgericht Wiesbaden, HRB 35305.
- [ ] `vatId` — USt-IdNr. (ajans Mikail Bey'den alıp iletecek)
- [x] `chamber` — IHK Wiesbaden.
- [x] `foodAuthority` — Landeshauptstadt Wiesbaden.

## 2. Telefon numarası

- [x] `site.phone` / `site.phoneHref` — `+49 177 8225196`; iki şubenin `telephone` alanı da şimdilik bu numara.
- [ ] Şube başına ayrı numara gelirse `wiesbaden-*.json` → `telephone` güncellenmeli; sipariş penceresi,
      footer ve şube sayfası numarayı oradan okuyor.

## 3. Datenschutzerklärung tamamlama

`src/pages/datenschutz.astro` içinde işaretli iki boşluk:

- [x] Hosting sağlayıcısı ve sunucu konumu — Cloudflare Pages kullanılacağı
      onaylandı, metne Cloudflare, Inc. / Cloudflare Germany GmbH, global
      edge network (AB/EWR dışına veri transferi ihtimali) ve Cloudflare'in
      AB standart sözleşme maddeleri içeren AVV'si eklendi.
- [ ] Hâlâ teyit edilmeli: Cloudflare hesabında AVV'nin gerçekten
      kabul/aktif edildiği, ve seçilen Cloudflare paketindeki logfile
      saklama süresi (Art. 28 DSGVO).
- [ ] Form gönderimi devreye girdiğinde: veri kategorileri, amaç, hukuki dayanak,
      saklama süresi, hizmet sağlayıcı ve AVV — **madde 7 ile birlikte yapılmalı**
- [ ] Metnin tamamının avukat / Datenschutzbeauftragte tarafından onaylanması

## 4. Alerjen doğrulaması — gıda güvenliği

- [ ] `src/content/menu/` içindeki **69 ürünün tamamının** alerjen listesi
      mutfaktaki gerçek reçetelerle karşılaştırılmalı — menü artık `ürünler.pdf`
      (gerçek tabela/baskı menü) kaynaklı; isim/açıklama/fiyat oradan, ama
      alerjenler o belgede yoktu, her ürün için isim ve açıklamadaki
      malzemelerden makul şekilde çıkarıldı (ör. "Sesambrötchen" → sesam,
      "Samurai" → soya).
- [ ] Doğrulanan her üründe `allergensVerified: true` yapılmalı
- [x] Alerjen filtresi menüde geçip geçmediğine bakmadan 14 alerjenin tamamını gösteriyor.
- [ ] Hepsi doğrulandığında menü sayfasındaki "vorläufig" uyarısı otomatik kaybolur
- [ ] `Näturlich Box` (`src/content/menu/naeturlich-box.json`) için açıklama
      metni tabelada yoktu — sadece "Beschreibung folgt." yazıyor, gerçek
      içerik eklenmeli.
- [ ] Menüdeki fiyatlar `ürünler.pdf`'teki mağaza/tezgah fiyatları — Lieferando,
      Uber Eats ve Wolt üzerindeki fiyatlar genelde komisyon nedeniyle daha
      yüksek olur. Teslimat platformlarındaki gerçek fiyatlar farklıysa
      buradaki `price` alanları platforma göre ayrıştırılmalı ya da sitede
      "Lieferpreise können abweichen" notu eklenmeli.
- [ ] "Softgetränk" ve "Mineralwasser" ürünleri tabelada birden fazla seçeneği
      (Cola/Fanta/Sprite/Eistee/Apfelschorle; still/sprudel) tek fiyat altında
      grupluyor — sitede de tek ürün olarak tutuldu. İstenirse her biri ayrı
      ürün kartı olarak da ayrılabilir.
- [x] Tek tek ürün fotoğrafı gösterme fikrinden vazgeçildi — menü artık
      kategori başına tek bir fotoğrafla (`src/assets/menu/<kategori>.webp`)
      yoğun, fiyatlı bir metin listesi olarak gösteriliyor (`MenuBillboard`).
      `src/content/menu/<slug>.json` içindeki `image`/`imageAlt` alanları şu
      an hiçbir yerde render edilmiyor — ileride tek tek ürün kartlarına
      dönülürse diye duruyorlar. Kullanılmayan ham DSCF çekimleri ve eski
      ürün fotoğrafları (`products-pool/`, 320 MB) projeden çıkarıldı (bkz. madde 11).

Mevcut listeler makul varsayımlardır, reçeteden gelmemiştir. Menü sayfası bu durumu
kullanıcıya görünür şekilde bildiriyor.

## 6. Franchise rakamları

`src/templates/FranchiseFiguresPage.astro` — hepsi bilinçli olarak "auf Anfrage".

- [ ] Yatırım aralığı, Eintrittsgebühr, laufende Gebühr, Marketingbeitrag
- [ ] Vertragslaufzeit, Flächenbedarf, açılış ekibi, açılışa kadar vorlauf

Rakam girmeden önce: bunlar sözleşme öncesi bilgilendirme kapsamına girer, tahmini
değer yayınlamak yerine boş bırakmak daha güvenli.

## 7. Form gönderim ucu

- [ ] `site.formEndpoint` — Formspree / kendi endpoint'iniz / başka bir servis
- [ ] Ayarlandığında formlar otomatik olarak aktif hale gelir; şu an yerine
      doğrudan e-posta ve telefon gösteriliyor
- [ ] **Aynı anda madde 3'teki Datenschutz maddesi yazılmalı**

## 8. Sosyal medya hesapları

- [x] `site.sameAs` — Facebook, Instagram ve TikTok eklendi
      (`facebook.com/refuelbucket`, `instagram.com/refuelbucket`,
      `tiktok.com/@refuelbucket`).
- [x] Footer (`Footer.astro`) ve sağdaki `SocialSidebar.astro` ikisi de
      `site.sameAs`'tan otomatik besleniyor, hesaplar eklenince otomatik
      göründüler — ayrıca kod değişikliği gerekmedi.
- [x] `site.whatsapp` — `491778225196` olarak ayarlandı (telefon numarasıyla aynı,
      WhatsApp-capable olduğu onaylandı). Sol alttaki `WhatsAppButton.astro`
      artık render ediliyor.

## 9. Google Business Profile ile karşılaştırma

- [ ] `wiesbaden-biebrich.json` içindeki adres yazımı GBP kaydıyla birebir aynı mı?
- [ ] `geo` koordinatları (50.0472 / 8.2260) adresten türetildi — GBP'deki pin ile
      karşılaştırılmalı
- [ ] Çalışma saatleri GBP ile aynı mı?
- [ ] Lili şubesi için de ayrı bir Google Business Profile kaydı açılmalı —
      şu an sadece bir tanesi (Biebrich) için GBP olduğu varsayılıyor.

## 10. Şube verilerinin tamamlanması

- [ ] **Lili Wiesbaden şubesi** (`src/content/locations/wiesbaden-lili.json`) —
      adres (Bahnhofsplatz 3, 65189 Wiesbaden) AVM'nin genel web sitesinden
      alındı, doğrulanmış kaynaktan geliyor. Çalışma saatleri kullanıcı
      kararıyla Biebrich ile aynı (Mo–Sa 10:30–21:00) olacak şekilde
      güncellendi — orijinal AVM kaynağı Mo–Sa 10:00–20:00 idi, restoranın
      kendi saatleri AVM'nin genel saatlerinden farklı olabileceği için bu
      bilinçli bir varsayım. `telephone` ve `email` şimdilik **geçici olarak**
      Biebrich ile aynı (`+49 177 8225196` / `refuel@refuelbucket.com`) —
      kullanıcı onayıyla girildi, şubeye özel gerçek numara/e-posta geldiğinde
      güncellenmeli.
      [x] `geo` eklendi — OpenStreetMap'te "Lili" AVM binasının merkezi
      (50.0706 / 8.2414) kullanıldı, GBP pin'i ile birebir eşleşmeyebilir,
      gerçek GBP kaydı açılınca karşılaştırılmalı. Hâlâ eksik: AVM içindeki
      **kat/ünite numarası** (olmadan da sayfa çalışır, Google haritada pin
      hassasiyeti biraz düşük olur).
- [ ] **Şube bazlı sipariş linkleri** — iki şube ayrı firmalar adına, platform
      hesapları ayrı. Linkler artık her şubenin `orderLinks` alanında
      (`wolt` / `lieferando` / `uberEats`). Biebrich'te mevcut üç link duruyor;
      **Lili'de üçü de `null`**: Lili'de Wolt/Lieferando/Uber Eats butonları
      görünüyor ama şimdilik Lili'nin telefonunu arıyor (`data-fallback="phone"`),
      schema'ya `OrderAction` olarak girmiyor. Ajans her şubenin kendi restoran linklerini iletince
      JSON'a girilmesi yeterli (popup, şube sayfası, ana sayfa ve schema'daki
      `OrderAction` otomatik güncellenir). Biebrich'teki Lieferando/Uber Eats
      linklerinin de gerçekten Biebrich'e ait olduğu doğrulanmalı.
- [ ] **Google İşletme Profili + yorum linkleri** — `googleBusinessUrl` ve
      `googleReviewUrl` alanları hazır (`null`). Girilince harita butonu GBP'ye
      gider, "Bewertung schreiben" butonu çıkar, GBP linki schema `sameAs`'a girer.
- [ ] Şubeye özel metinler (150–250 kelime), şube fotoğrafları ve şubeye özel
      OG görselleri — ajans iletecek.
- [x] Türkiye şubeleri Standorte ve ana sayfadan kaldırıldı (kullanıcı kararı, 2026-12-09);
      sadece "Über uns"ta marka hikâyesinin parçası olarak geçiyor. `turkey-*.json`
      dosyaları duruyor ama hiçbir yerde render edilmiyor — tam adres/Google profili
      gelirse `hasDetailPage: true` ile şube sayfası olarak geri açılabilir.
- [ ] Kalori değerleri (`kcal`) — ölçülmediği için hiçbir üründe yok. Ölçülürse
      eklenince `NutritionInformation` şemasına da girer.
- [ ] Açık pozisyon varsa `src/templates/CareersPage.astro` içindeki `openings`
      dizisi doldurulmalı; ancak o zaman `JobPosting` şeması eklenir.
- [ ] OG görselleri şu an ürün fotoğraflarından kırpılıyor. Marka logosu ve yazı
      içeren özel OG görselleri hazırlanabilir.

## 11. Ürün fotoğrafları — kapsam

- [x] `/menue/` sayfasına, eksik ürün fotoğrafı sorununu dolandıran ikinci bir
      görünüm eklendi: `MenuBillboard.astro` ("Unsere Karte im Überblick"),
      `ürünler.pdf`'teki fiziksel menü panosundan ilham alan, kategori başına
      tek bir (zaten var olan) temsilci fotoğraf + yoğun, fiyatlı liste
      düzeni — tek tek ürün fotoğrafı gerektirmiyor. Eski `MenuBoard`
      (filtre dahil) olduğu gibi duruyor, bu sadece altına eklenen ikinci bir
      sunum. Hiçbir yeni veri uydurulmadı, aynı içerik koleksiyonu kullanıldı.
- [ ] **69 üründen 38'inde fotoğraf var, 31'inde yok** (kategori emoji'si
      gösteriliyor): tüm Hähnchen Burger çeşitleri (grillt/knusprig/yuppi/
      knoblauch/barbecue/samurai/mexikanisch), Fisch Burger, Vegan Burger;
      Pfannen-Gerichte'nin çoğu (barbecue/curry/mantarlı/süß-scharf/
      italienisch/zitronen/kalbfleisch); Penne'nin çoğu (pesto/curry/
      arrabbiata/formaggio); tüm salatalar (Ceaser, tuna, yeşil, otlu, çıtır/
      izgara tavuklu); Caffe Crema; Capri Sun, Limonade, Red Bull, Mineralwasser.
- [ ] **Wraps kategorisindeki 5 fotoğrafın 5'i de** dahil, toplam 9 fotoğrafta
      kova/paket üzerindeki "Bucket" yazısı bozuk çıkıyor ("3ucket"/"Sucket" ve
      anlamsız alt yazı) — kullanılmasına siz karar verdiniz ama not olarak
      duruyor, değiştirmek isterseniz `/menue/` üzerinden görebilirsiniz.
- [ ] `src/menu/` altındaki **getraenke, knuspriges-haehn- [x] Kullanılmayan görseller projeden çıkarıldı (2026-12-09): `products-pool/`
      (ham DSCF çekimleri + eski ürün fotoğrafları, 320 MB), `rounded-logo.png`,
      `story.jpg` ve WebP'ye çevrilen PNG orijinalleri proje dışındaki
      `RFB/website/png-originals/` klasöründe duruyor. Tek tek ürün fotoğrafına
      dönülürse ham çekimler oradan alınabilir; gerek kalmadığında klasör silinebilir.
n 4'ü (Allergene, Lieferung/Abholung,
      Vegane Optionen, Auf Bestellung Frittiert) İngilizce ve Türkçe'ye
      çevrildi. Artık 6 yazının 6'sı da üç dilde mevcut. Çeviriler Almanca
      kaynağa sadık, yeni bilgi eklenmedi; tarihler ve görseller orijinaliyle
      aynı tutuldu. Yayın öncesi bir native-speaker göz atışı önerilir ama
      hukuki/teknik anlamda eksik değil.

## 13. Erişilebilirlik beyanı — gerçek denetim

- [x] axe-core (WCAG 2.1 A/AA) ile 12 temsili sayfa tarandı (ana sayfa x3 dil,
      menü, iki şube detayı, franchise başvuru formu, kontakt formu, bir blog
      yazısı, kariyer, impressum, barrierefreiheit). **11/12 sayfa sıfır
      ihlal.** Sadece ana sayfanın 3 dil versiyonunda, Hero'daki "Jetzt
      bestellen" butonunda tek bir kontrast bulgusu (3.5-3.7:1, gereken 4.5:1)
      çıktı — kök neden: buton CSS'i statik olarak beyaz/kırmızı 5.3:1 veriyor,
      ama axe sayfayı Hero'nun ~1 saniyelik giriş fade-in animasyonu bitmeden
      taradığı için geçiş anındaki bir kareyi yakalamış (gerçek/kalıcı bir
      kusur değil).
- [ ] **İlgili ayrı bulgu** (axe'in değil, bu denetim sırasında elle fark
      edildi): `Hero.astro`'daki 21s'lik crossfade döngüsü yüzünden başlık,
      alt yazı ve "Jetzt bestellen" butonu her döngünün ~%60'ında (slider 2.
      ve 3. görsellere geçtiğinde) tamamen görünmez oluyor — kod yorumunda
      bilinçli bir tasarım kararı gibi görünüyor ama sitenin en kritik CTA'sı
      olduğu için gözden geçirilmeli: her zaman görünür mü kalsın?
- [ ] Yukarıdaki tarama otomatik (axe-core) bir denetimdir, gerçek kullanıcı
      testinin yerini tutmaz; `/barrierefreiheit/` sayfası güncellenirken bu
      ayrım belirtilmeli.

## 14. Google Tag Manager

- [ ] Sitede `GTM-N4594WCB` yüklü (onaya bağlı). Ajans geri bildirimde yer tutucu
      (`GTM-XXXXXXX`) yazdı — bu container'ın onlarınki olduğu teyit edilmeli;
      farklıysa sadece `site.ts` → `gtmId` değişir.
      Sipariş butonlarında GTM tıklama ölçümü için `data-platform`
      (`wolt|lieferando|uber-eats|phone`) ve `data-branch` (şube slug'ı) var.
- [x] Container `GTM-N4594WCB` eklendi (`site.ts` → `gtmId`). **Google'ın
      verdiği kodu olduğu gibi `<head>`'e yapıştırmadım** — bu, onay
      olmadan yüklenir ve §25 TDDDG'yi ihlal eder. Bunun yerine mevcut
      Maps-onay deseni (`MapEmbed.astro`) birebir taklit edildi:
      `GoogleTagManager.astro`, container script'ini yalnızca çerez
      bildirimindeki yeni "Google Tag Manager" onayı (`analytics: true`)
      verildiğinde yüklüyor. `<noscript>` fallback'i bilinçli olarak
      eklenmedi (o her zaman çalışır, onay mantığını by-pass eder).
- [x] Çerez bildirimine ayrı bir "Google Tag Manager" onay kutusu eklendi
      (Maps'ten bağımsız, kendi checkbox'ı).
- [x] Datenschutzerklärung'a yeni bir "Google Tag Manager" bölümü eklendi.
- [ ] **Önemli eksik:** Container'ın içinde **hangi etiketlerin** (Google
      Analytics, Meta Pixel, dönüşüm takibi vb.) tanımlı olduğunu bilmiyorum
      — bu bilgi GTM'in kendi web arayüzünde yönetiliyor, koddan görünmüyor.
      Datenschutzerklärung şu an sadece container'ın kendisini ve onay
      mekanizmasını anlatıyor; **container içine gerçek bir etiket
      eklediğinizde** (ör. GA4), bu bölüme o aracın adı, veri kategorileri,
      saklama süresi ve varsa AVV'si eklenmeli.

## 15. Helal ifadeleri

- [ ] Ajans, Mikail Bey'in helal bilgisinin sitede hiç geçmemesini istediğini hatırlıyor.
      Kullanıcı kararı (2026-12-09): **şimdilik olduğu gibi kalıyor.** Kaldırılırsa
      kapsam geniş: `ui.ts`'de 35+ geçiş (title/description, Hero rozetleri, footer
      rozeti), menü ürünlerindeki `halal` etiketleri, `halal-fast-food-wiesbaden`
      blog yazısı (3 dil) ve `llms.txt`.

## 16. Ajans takip listesi (2026-12-12)

- [x] Lili: `openingNotice` ("Eröffnung im Januar 2027") ile saatler gizli, butonlar "bald verfügbar",
  popup'ta seçilemez, üstte banner (`announcement`). **Açılış günü:** `wiesbaden-lili.json` içinden
  `openingNotice` ve `announcement` alanlarını silmek yeterli; saatler (`openingHours`, şu an
  Mo–Sa 10:30–21:00 planı — açılışta teyit edilmeli), yorum butonu ve schema saatleri kendiliğinden döner.
  Lili sipariş linkleri (`orderLinks`) de o zaman girilmeli.
- [x] Lili telefonu +49 162 9899322. WhatsApp butonu site genelinde Biebrich numarasıyla kalıyor.
- [x] Biebrich Uber Eats linki mağaza ID'li; Google profil + yorum linkleri; puan alanı
  (`googleRating`, elle güncellenir, schema'ya **konmaz**).
- [x] Şube metinleri (`about`). Lili'deki kat cümlesi çıkarıldı; "Veggie Crunch Wrap" menüdeki adıyla
  "Wrap Vegan" yazıldı; helal cümlesi metinlerden çıkarıldı.
- [x] Natürlich Box; e-posta info@refuelbucket.de (posta kutusunun açık olduğu teyit edilmeli);
  USt-IdNr DE464118792; Organization address (yalnızca ana sayfada); priceRange €10–20.
- [x] Helal: ürün etiketleri, hero rozeti, footer rozeti, kayan yazı, ana sayfa title/description/giriş
  cümlesi ve şube açıklamalarından çıkarıldı. Kalan: ana sayfa bilgi kartı, Über uns, franchise, SSS, blog.
- [ ] Slider: kalite 90'a çıkarıldı ama kaynaklar küçük (masaüstü 1344–1672 px, mobil slider-3 **302 px**).
  Tasarımcıdan ≥1920 px masaüstü / ≥1080 px mobil kaynak gerekli; görsellerdeki "Natürlich" yazımı da kontrol.
- [ ] Wolt menü farkları (Zwiebelringe 6/10, Yuppi Burger, Barbecue Burger) — ajans teyidi bekleniyor.

## 17. Ajans düzeltme listesi (2026-12-30) — v1.2.0

- [x] Çerez banner'ı: Notwendig / Statistik (GA4) / Marketing (Meta Pixel) /
      Externe Medien (Maps). Storage anahtarı `rfb-consent-v2` (eski v1 seçimi
      siliniyor, ziyaretçiye tekrar soruluyor).
- [x] Google Consent Mode v2 (basic): her sayfada varsayılan `denied`; GTM
      yalnızca Statistik veya Marketing onayından sonra yükleniyor; her seçim
      `consent update` + `rfb_consent_update` dataLayer olayı gönderiyor.
- [ ] **GTM container'ında (ajans):** GA4 etiketi → "Additional consent:
      analytics_storage", Meta Pixel etiketi → "ad_storage" (+ ad_user_data)
      gerektirsin. Meta Pixel'in tetikleyicisi All Pages yerine
      `rfb_consent_update` olayı (consent_marketing = true) veya Consent
      Initialization sonrası olmalı. GTM Önizleme ile test edilmeli.
- [x] Datenschutz: ajansın B1–B7 metinleri eklendi; "Cloudflare Pages" →
      Cloudflare (site Workers üzerinde); form bölümü ve tüm TODO'lar kaldırıldı;
      GA4 çerez adı `_ga_<Container-ID>` olarak düzeltildi; Stand 2026-12-31.
- [ ] Datenschutz'daki iddiaların doğrulanması (ajans yapacak, 2026-12-31'de iletildi):
      Cloudflare DPA (hesapta), GA4 Data Processing Terms (GA4 Admin → Account
      settings), Meta Pixel'in gerçekten kullanıldığı. Log saklama süresi
      bilinirse "Aufruf der Website" paragrafına somut süre yazılabilir.
- [ ] Datenschutz metnini avukat / eRecht24 ile kontrol ettir (ajans). GA4 hesabına
      Refuel Bucket'ın Yönetici olarak eklenmesi de ajanstan istendi.
- [x] Barrierefreiheit: TODO yerine ajansın cümlesi.
- [x] Slider: kaynaklar zaten 2560 px; srcset'e 2560 genişliği eklendi.
