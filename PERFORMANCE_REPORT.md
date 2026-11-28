# Doğrulama Raporu

Tarih: 2026-08-15 · Astro 5.18.2 · Tailwind 4.3.3 · Node 22.18.0

> **Bu rapor ölçülmemiş hiçbir metriği "geçti" saymaz.** Master prompt Bölüm 10'un
> Lighthouse ve Playwright hedefleri **çalıştırılmadı** — gerekçe ve eksik listesi
> en altta. Aşağıdaki "geçti" ibareleri yalnızca fiilen çalıştırılan kontrollere aittir.

## Çalıştırılan kontroller

| Kontrol | Sonuç |
| --- | --- |
| `npm run build` | ✅ 57 sayfa, 0 hata |
| `npx astro check` | ✅ 0 hata, 0 uyarı, 0 ipucu (90 dosya) |
| Route erişilebilirliği | ✅ 60/60 route HTTP 200 (kontrol: uydurma URL 404 döndü) |
| Kırık iç link | ✅ 57 HTML dosyasındaki tüm `/…` linkleri hedefe çözülüyor |
| Sayfa başına tek `<h1>` | ✅ 57/57 |
| `alt` metni olmayan görsel | ✅ yok |
| `<html lang>` | ✅ 57/57 sayfada de/en/tr |
| JSON-LD ayrıştırma | ✅ tüm bloklar geçerli JSON |
| Üçüncü taraf isteği | ✅ derlenmiş HTML'de 0 `<iframe>`, 0 harici script/font |
| Build çıktısı | ✅ 3.6 MB (optimize edilmemiş kaynak görsel sızıntısı yok) |

### Yapılandırılmış veri dağılımı

Örnek sayfalardan doğrulandı:

| Sayfa | Şemalar |
| --- | --- |
| `/` | FastFoodRestaurant+LocalBusiness · WebSite |
| `/menue/` | + BreadcrumbList · Menu (MenuSection → MenuItem) |
| `/standorte/wiesbaden-biebrich/` | + BreadcrumbList · FastFoodRestaurant (şube) |
| `/franchise/faq/` | + BreadcrumbList · FAQPage |
| `/blog/halal-fast-food-wiesbaden/` | + BreadcrumbList · Article · FAQPage |
| `/karriere/` | + BreadcrumbList (JobPosting **yok** — açık pozisyon yok) |

`aggregateRating` bilinçli olarak hiçbir yerde yok: doğrulanabilir yorum verisi
bulunmuyor, uydurulmuş rating Google yapılandırılmış veri politikası ihlalidir.

### hreflang

| Durum | Davranış | Doğrulandı |
| --- | --- | --- |
| Üç dilde var olan sayfa | de + en + tr + x-default(=de) | ✅ |
| Almanca-only hukuki sayfa | yalnızca de + x-default, kendine referans | ✅ |
| Yalnızca Almanca yayınlanmış blog yazısı | yalnızca de + x-default | ✅ |
| Aynı yazının çevirisi olan blog | üç dil birden | ✅ |

Çevirisi olmayan blog yazılarında görünür dil seçici, 404 yerine ilgili dilin blog
indeksine düşüyor — hreflang ile dil seçici bilinçli olarak ayrı besleniyor.

### Sayfa ağırlığı (yerel preview, sıkıştırma tahmini)

| Sayfa | HTML+CSS transfer | Not |
| --- | --- | --- |
| `/` | ~59 KB | hero görseli `fetchpriority=high` ile eager |
| `/menue/` | ~270 KB toplam | 12 ürün görselinin tamamı sayılarak; gerçekte hepsi `loading=lazy` |
| `/franchise/konzept-zahlen/` | ~14 KB | görselsiz |
| `/blog/…` | ~16 KB | görselsiz |

Buna ek olarak font başına ~20–30 KB woff2 (IBM Plex Mono, latin + latin-ext
alt kümeleri, tarayıcı yalnızca gerekeni indirir).

**JavaScript bundle: 0 byte.** `dist/_astro` içinde hiç `.js` dosyası yok; tüm
etkileşim (navigasyon, çerez onayı, harita kapısı, alerjen filtresi, form
doğrulama) sayfa içine gömülü küçük scriptlerle çalışıyor. Framework yok.

### Erişilebilirlik — koda gömülü olanlar

Aşağıdakiler kodda mevcut, ancak **otomatik tarayıcı ile doğrulanmadı**:

- Kontrast oranları token seviyesinde hesaplandı: `--color-ink` 16.5:1,
  `--color-ink-2` 8.3:1, `--color-ink-3` 5.3:1 (`--color-void` üzerinde).
  Turuncu dolgu her zaman koyu metin taşıyor, çünkü beyaz/turuncu 3.2:1 ile
  AA'nın altında kalıyor.
- Tüm interaktif elemanlarda `:focus-visible` halkası
- Alerjen filtresi `<fieldset>` + `<legend>`, sonuç sayısı `aria-live="polite"`
- Form alanları `<label>` + `aria-describedby` + `aria-invalid`
- Sprunglink (skip to content)
- `prefers-reduced-motion` altında marquee ve reveal animasyonları duruyor
- Dokunma hedefleri ≥ 44px; ikonlar gerçek SVG (unicode glif değil)

## Yapılmayanlar

Bunlar tamamlanmış sayılamaz:

| Eksik | Neden | Ne gerekiyor |
| --- | --- | --- |
| **Lighthouse** (Perf ≥90, A11y ≥95, BP ≥95, SEO 100) | Lighthouse CLI kurulu değil, bu ortamda tarayıcı yok | `npm i -D lighthouse` + Chrome |
| **Core Web Vitals** (LCP <2.5s, INP <200ms, CLS <0.1) | Gerçek tarayıcı ölçümü gerekiyor | aynı |
| **Playwright fonksiyonel test** (form, filtre, harita, çerez akışı) | Playwright kurulu değil | `npm i -D @playwright/test` + `npx playwright install` |
| **axe-core erişilebilirlik taraması** | aynı | `npm i -D @axe-core/cli` |
| **Görsel kontrol** (mobil/tablet/masaüstü render) | Bu oturumda tarayıcı erişimi yok | tarayıcıda elle bakılmalı |
| **Rich Results Test / Schema Validator** | Dış servis, canlı URL veya elle yapıştırma gerekiyor | derlenmiş HTML'deki JSON-LD blokları yapıştırılabilir |
| **Ekran okuyucu geçişi** | Otomatikleştirilemez | VoiceOver/NVDA ile elle |

Bu eksikler `/barrierefreiheit` sayfasında da açıkça `TODO` olarak belirtildi —
test edilmemiş bir uyumluluk iddiası, dürüst bir kısmi uyumluluk beyanından
daha kötüdür.

## Elle bakılması gerekenler

`npm run dev` sonrası tarayıcıda:

1. **Çerez akışı:** reddet → harita yüklenmemeli; kabul → harita gelmeli;
   seçim sayfa yenilemede korunmalı; footer'daki "Cookie-Einstellungen" banner'ı
   yeniden açmalı.
2. **Alerjen filtresi:** kutu işaretle → eşleşmeyen ürünler gizlenmeli, sayaç
   güncellenmeli, tüm ürünleri gizlenen kategori başlığı da kaybolmalı.
3. **Dil seçici:** her sayfa tipinde doğru karşılığa gitmeli — özellikle şube
   detayında ve yalnızca Almanca olan blog yazılarında.
4. **Klavye:** Tab ile baştan sona; her adımda görünür focus halkası; mobil menü
   butonu Enter ile açılıp kapanmalı.
5. **Breakpoint'ler:** 375 / 768 / 1024 / 1440.
