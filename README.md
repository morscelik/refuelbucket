# Refuel Bucket

Astro 5 + Tailwind 4 ile kurulmuş statik site. Almanca birincil (`/`), İngilizce
(`/en/`) ve Türkçe (`/tr/`) ikincil. Hem son tüketiciye (menü, sipariş, şube) hem
franchise yatırımcısına hitap ediyor.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # dist/
npm run preview
npm run check     # astro check — TypeScript + Astro
```

## Mimari

| Yol | Görevi |
| --- | --- |
| `src/i18n/routes.ts` | **Tek doğruluk kaynağı.** Sayfa ağacı, hreflang, navigasyon ve sitemap buradan türer. Bir slug'ı değiştirmek için tek yer burası. |
| `src/i18n/ui.ts` | Üç dilin tam çeviri sözlüğü. Tipli — eksik çeviri derleme hatası verir. |
| `src/layouts/Layout.astro` | SEO çekirdeği: title, description, canonical, hreflang, OG/Twitter, global JSON-LD. |
| `src/templates/` | Gerçek sayfa işaretlemesi. Her şablon `lang` alır. |
| `src/pages/` | İnce sarmalayıcılar — şablonu import edip `lang` geçerler. 60+ route'un üç dilde yönetilebilmesinin yolu bu. |
| `src/content/` | Menü, şubeler, SSS, blog. Şemalar `src/content.config.ts` içinde. |
| `src/utils/schema.ts` | JSON-LD üreteçleri. |
| `src/data/site.ts` | Marka, NAP ve iletişim verisi. Yayın öncesi doldurulacaklar burada. |

Sayfa eklerken, menüye ürün eklerken veya blog yazarken
`.claude/skills/wiesbaden-fastfood-seo/SKILL.md` içindeki kural setini uygulayın —
SEO, GEO, Alman mevzuatı ve erişilebilirlik gereklilikleri orada toplu halde.

## Tasarım yönü — Industrial

Sıcak-siyah zemin, baştan sona IBM Plex Mono, **tek** sinyal rengi (turuncu
`#e8692a`). Ayrım gölgeyle değil 1px hairline ile yapılır.

Tailwind'in `--radius-*` ve `--shadow-*` namespace'leri `global.css` içinde
bilerek kapatıldı; `rounded-*` ve `shadow-*` sınıfları mevcut değil. Bu, yönün
zamanla aşınmasını kodun kendisinin engellemesi için.

İmza motifi **Datenblatt**: menü ürünü, şube bilgisi ve franchise kalemi aynı
hairline etiket/değer ızgarasında tabular rakamlarla render edilir — aç müşteri ile
yatırımcı aynı tipografik sistemi paylaşır.

Renk tokenları `--color-void` üzerinde kontrast doğrulaması yapılarak seçildi:
`--color-ink` 16.5:1, `--color-ink-2` 8.3:1, `--color-ink-3` 5.3:1. Turuncu dolgu
her zaman koyu metin taşır (beyaz metin turuncu üzerinde 3.2:1 ile AA'nın altında).

## Hukuki uyum — koda gömülü kısımlar

- **Impressum §5 DDG** dayanaklı (TMG 14.05.2024'te yürürlükten kalktı).
- **Google Maps iframe'i işaretlemede hiç yok.** `MapEmbed.astro` onaydan sonra
  enjekte ediyor (§25 TDDDG). Doğrulama: `grep -r "<iframe" dist` boş dönmeli.
- **Cookie banner opt-in**, "Ablehnen" ile "Akzeptieren" aynı görsel ağırlıkta.
- **Fontlar self-host** (`@fontsource`) — Google Fonts'a istek yok.
- **Analytics yok.** Eklenirse önce consent kategorisine, sonra
  Datenschutzerklärung'a yazılmalı.
- **Alerjenler (LMIV)** her üründe, filtrelenebilir; doğrulanmamışken görünür uyarı.
- **Fiyatlar KDV dahil nihai fiyat** (PAngV).

## Yapılandırılmış veri

Global: `FastFoodRestaurant` + `LocalBusiness` (`/#organization`), `WebSite`.
Sayfa bazlı: `BreadcrumbList` (ana sayfa hariç her yerde), `/menue` üzerinde
`Menu` + `MenuItem`, şube sayfasında `FastFoodRestaurant`, franchise SSS ve
`faq` içeren blog yazılarında `FAQPage`, blog detayda `Article`.

Bilinçli olarak **yok**: `aggregateRating` (doğrulanmış yorum verisi yok) ve
`JobPosting` (açık pozisyon yok). İkisi de uydurulursa Google tarafında manuel
aksiyon riski taşır.

## Yayın öncesi

`TODO.md` — Impressum verileri, telefon numarası, alerjen doğrulaması, teslimat
linkleri ve form ucu dahil on başlık.
