# Yayın öncesi kapatılması gerekenler

Bu maddeler kod içinde `TODO:` olarak da işaretli. Numaralandırma öncelik sırasına göre:
1–4 hukuki risk taşır, 6–7 dönüşümü doğrudan etkiler, 8–10 tamamlayıcıdır.
(Teslimat platformu linkleri maddesi kapatıldı — gerçek sipariş sayfalarına bağlandı.)

## 1. Impressum verileri — hukuki zorunluluk

`src/data/site.ts` içindeki köşeli parantezli alanlar. Eksik veya yanlış Impressum
Almanya'da doğrudan Abmahnung riskidir.

- [x] `legalForm` — `GmbH` olarak onaylandı.
- [x] `representative` — `Mikail Akar` olarak onaylandı.
- [ ] `registerCourt` + `registerNumber` — Handelsregister kaydı (varsa)
- [ ] `vatId` — USt-IdNr.
- [ ] `chamber` — yetkili IHK (Wiesbaden için IHK Wiesbaden)
- [ ] `foodAuthority` — yetkili Lebensmittelüberwachungsbehörde

## 2. Telefon numarası

- [x] `site.phone` / `site.phoneHref` — `+49 611 1234567` gerçek numara olarak onaylandı.
- [x] `src/content/locations/wiesbaden-biebrich.json` içindeki `telephone` alanı da aynı ve doğru.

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
      dönülürse diye duruyorlar; eski işlenmiş fotoğraflar ve ~30 ham DSCF
      dosyası `src/menu/` klasöründe (bkz. madde 11 altındaki not), ek
      olarak `products-pool/` klasöründe de bekletilen fotoğraflar var.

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
- [x] `site.whatsapp` — `496111234567` olarak ayarlandı (telefon numarasıyla aynı,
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
      Biebrich ile aynı (`+49 611 1234567` / `refuel@refuelbucket.com`) —
      kullanıcı onayıyla girildi, şubeye özel gerçek numara/e-posta geldiğinde
      güncellenmeli.
      [x] `geo` eklendi — OpenStreetMap'te "Lili" AVM binasının merkezi
      (50.0706 / 8.2414) kullanıldı, GBP pin'i ile birebir eşleşmeyebilir,
      gerçek GBP kaydı açılınca karşılaştırılmalı. Hâlâ eksik: AVM içindeki
      **kat/ünite numarası** (olmadan da sayfa çalışır, Google haritada pin
      hassasiyeti biraz düşük olur).
- [ ] **Lili'nin detay sayfasındaki teslimat butonları** (Lieferando/Uber
      Eats/Wolt) `site.deliveryPartners`'tan geliyor — bunlar Biebrich'in
      kendi restoran listeleme sayfaları (`.../refuel-bucket-wiesbaden` vb.),
      şubeye özel değil. Kullanıcı onayıyla **şimdilik bilinçli olarak aynı**
      tutuluyor; Lili kendi platform listelerini açtığında
      `DeliveryButtons.astro`'ya şube bazlı link desteği eklenip
      `wiesbaden-lili.json` içine kendi linkleri girilmeli.
- [ ] Türkiye şehirleri (İstanbul, İzmir, Manisa) sadece şehir adıyla, tam
      adressiz eklendi — bilinçli olarak "küçük kart" seviyesinde tutuluyor.
      Tam adres/telefon/saat gelirse `hasDetailPage: true` yapılıp kendi
      sayfaları açılabilir.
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
- [ ] `src/menu/` altındaki **getraenke, knuspriges-haehnchen,
      nudeln, pfannen-gerichte, salate, vorspeisen, wraps** klasörlerinde
      henüz işlenmemiş ~30 adet ham DSCF fotoğrafı ve birkaç PNG duruyor
      (WebP'e çevrilip isimlendirilmedi, menüye bağlanmadı) — "sırayla
      yapacağız" dediğiniz için bekletiliyor, sırası geldikçe devam edilebilir.
      **Önemli:** Bu klasör artık hiçbir glob/import tarafından taranmıyor
      (madde 11'in üstündeki not), yani build'i şişirme riski kalmadı — ama
      içindeki ham fotoğraflar başka hiçbir yerde kopyası olmayan tek nüsha,
      bu yüzden silmedim. Kategori başına 9 işlenmiş fotoğraf zaten
      `src/assets/menu/` içine kopyalandı; bu klasördeki geri kalanlar
      (işlenmiş + ham karışık) sadece ileride tek tek ürün kartına
      dönülürse işe yarayacak, isterseniz elle temizleyebilirsiniz.

## 12. Blog kapsamı

- [x] 6 Almanca blog yazısının kalan 4'ü (Allergene, Lieferung/Abholung,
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
