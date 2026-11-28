/**
 * Writes src/content/menu/*.json from the real printed menu board
 * (ürünler.pdf — a two-page in-store menu, not a web listing). This
 * replaces an earlier seed built from a pasted Uber Eats page, which
 * turned out to have several items, prices and a whole category (desserts)
 * that don't exist on the real menu. The PDF is the source of truth now.
 *
 * German text follows the print exactly, including its own spelling
 * ("Ceaser Salat", "Näturlich Box" — not typos to silently "fix", these are
 * the business's actual printed names). English/Turkish are translations
 * done here, not source data. Where the board groups several drinks under
 * one price ("Cola, Fanta, Sprite, Eistee, Apfelschorle — €3,00"), that's
 * kept as one item rather than invented as five identical-price SKUs.
 *
 * Allergens are inferred from the stated ingredients, not a recipe —
 * every item ships with allergensVerified:false so the menu page shows
 * its "provisional, ask in store" notice until the kitchen confirms each
 * one. No photos exist for this menu yet, so `image` is omitted
 * everywhere; cards fall back to the category icon.
 *
 * Run once: node scripts/seed-menu.mjs
 */
import { mkdirSync, writeFileSync, rmSync, readdirSync } from 'node:fs';

const DIR = 'src/content/menu';
rmSync(DIR, { recursive: true, force: true });
mkdirSync(DIR, { recursive: true });

const L = (de, en, tr) => ({ de, en, tr });

function item(slug, order, category, name, description, price, allergens, labels = []) {
  const data = {
    order,
    category,
    name,
    description,
    ...(price != null ? { price } : {}),
    allergens,
    allergensVerified: false,
    labels,
  };
  writeFileSync(`${DIR}/${slug}.json`, JSON.stringify(data, null, 2) + '\n');
}

const G = 'glutenhaltiges-getreide';
const EI = 'eier';
const FI = 'fische';
const SOJA = 'sojabohnen';
const MI = 'milch';
const SCH = 'schalenfruechte';
const SE = 'senf';
const SES = 'sesam';

// ---------------------------------------------------------------- Burger
item('gegrillter-haehnchen-burger', 10, 'burger',
  L('Gegrillter Hähnchen Burger', 'Grilled Chicken Burger', 'Izgara Tavuk Burger'),
  L('Gegrilltes Hähnchenfleisch, Salat, Tomate und Sauce im gerösteten Brötchen.',
    'Grilled chicken, lettuce, tomato and sauce in a toasted bun.',
    'Izgara tavuk, marul, domates ve sosla, kızarmış ekmekte.'),
  9.9, [G, SE], ['halal']);

item('knuspriger-haehnchen-burger', 11, 'burger',
  L('Knuspriger Hähnchen Burger', 'Crispy Chicken Burger', 'Çıtır Tavuk Burger'),
  L('Knusprig paniertes Hähnchen, Salat, Tomate und Sauce im Brötchen.',
    'Crispy breaded chicken, lettuce, tomato and sauce in a bun.',
    'Çıtır panelenmiş tavuk, marul, domates ve sosla ekmekte.'),
  8.9, [G, EI, SE], ['halal']);

item('yuppi-haehnchen-burger', 12, 'burger',
  L('Yuppi Hähnchen Burger', 'Yuppi Chicken Burger', 'Yuppi Tavuk Burger'),
  L('Hähnchenfleisch, geschmolzener Käse, Salat, Tomate und Yuppi-Sauce.',
    'Chicken, melted cheese, lettuce, tomato and Yuppi sauce.',
    'Tavuk eti, eritilmiş peynir, marul, domates ve Yuppi sos.'),
  8.9, [G, MI, SE], ['halal']);

item('knoblauch-haehnchen-burger', 13, 'burger',
  L('Knoblauch Hähnchen Burger', 'Garlic Chicken Burger', 'Sarımsaklı Tavuk Burger'),
  L('Hähnchenfleisch mit Knoblauch, karamellisierten Zwiebeln, Käse und Knoblauchsauce.',
    'Chicken with garlic, caramelised onions, cheese and garlic sauce.',
    'Sarımsaklı tavuk, karamelize soğan, peynir ve sarımsak sos.'),
  8.9, [G, MI, EI, SE], ['halal']);

item('barbecue-haehnchen-burger', 14, 'burger',
  L('Barbecue Hähnchen Burger', 'Barbecue Chicken Burger', 'Barbekü Tavuk Burger'),
  L('Hähnchenfleisch mit Barbecuesauce, Salat, Cheddar und Zwiebelringen.',
    'Chicken with barbecue sauce, lettuce, cheddar and onion rings.',
    'Barbekü soslu tavuk, marul, cheddar ve soğan halkası.'),
  8.9, [G, MI, EI, SE], ['halal']);

item('samurai-haehnchen-burger', 15, 'burger',
  L('Samurai Hähnchen Burger', 'Samurai Chicken Burger', 'Samurai Tavuk Burger'),
  L('Hähnchenfleisch mit Samurai-Sauce auf einem Sesambrötchen.',
    'Chicken with Samurai sauce on a sesame bun.',
    'Samurai soslu tavuk, susamlı ekmekte.'),
  8.9, [G, SES, EI, SOJA, SE], ['halal']);

item('mexikanischer-haehnchenburger', 16, 'burger',
  L('Mexikanischer Hähnchenburger', 'Mexican Chicken Burger', 'Meksika Usulü Tavuk Burger'),
  L('Hähnchenfleisch nach mexikanischer Art mit Käse und würziger Sauce.',
    'Mexican-style chicken with cheese and a spiced sauce.',
    'Meksika usulü tavuk, peynir ve baharatlı sos.'),
  8.9, [G, MI], ['halal']);

item('fisch-burger', 17, 'burger',
  L('Fisch Burger', 'Fish Burger', 'Balık Burger'),
  L('Knuspriges Fischfilet, Salat, Tomate und Sauce im Brötchen.',
    'Crispy fish fillet, lettuce, tomato and sauce in a bun.',
    'Çıtır balık fileto, marul, domates ve sosla ekmekte.'),
  10.9, [G, FI, EI, SE], []);

item('vegan-burger', 18, 'burger',
  L('Vegan Burger', 'Vegan Burger', 'Vegan Burger'),
  L('Veganes Patty, Salat, Tomate und Sauce im Brötchen.',
    'Vegan patty, lettuce, tomato and sauce in a bun.',
    'Vegan köfte, marul, domates ve sosla ekmekte.'),
  10.9, [G, SOJA, SE], ['vegan']);

item('cheeseburger', 19, 'burger',
  L('Cheeseburger', 'Cheeseburger', 'Cheeseburger'),
  L('Rinderpatty, geschmolzener amerikanischer Käse, Salat, Tomate, Gewürzgurken und Mayonnaise.',
    'Beef patty, melted American cheese, lettuce, tomato, pickles and mayonnaise.',
    'Köfte, eritilmiş amerikan peyniri, marul, domates, turşu ve mayonez.'),
  11.9, [G, MI, EI, SE], ['halal']);

item('refuel-spezialburger', 20, 'burger',
  L('Refuel Spezialburger', 'Refuel Special Burger', 'Refuel Spezialburger'),
  L('Doppeltes Rinderpatty, geschmolzener Käse, Salat, Tomate und geheime Sauce.',
    'Double beef patty, melted cheese, lettuce, tomato and secret sauce.',
    'Çift köfte, eritilmiş peynir, marul, domates ve gizli sos.'),
  13.5, [G, MI, EI, SE], ['halal']);

item('kinder-menue', 21, 'burger',
  L('Kinder Menü', "Kids' Menu", 'Çocuk Menüsü'),
  L('Nuggets mit Pommes und einer Capri Sun.',
    'Nuggets with fries and a Capri Sun.',
    'Patates kızartması ve bir Capri Sun ile nugget.'),
  8.9, [G, EI, MI], []);

// -------------------------------------------------------------------- Wraps
item('wrap-gegrilltes-haehnchen', 30, 'wraps',
  L('Wrap mit gegrilltem Hähnchen und Pommes', 'Grilled Chicken Wrap with Fries', 'Izgara Tavuklu Wrap ve Patates'),
  L('Gegrilltes Hähnchen und Salat im weichen Tortilla, mit Pommes.',
    'Grilled chicken and lettuce in a soft tortilla, with fries.',
    'Izgara tavuk ve marul, yumuşak tortillada, patates kızartmasıyla.'),
  8.9, [G, SE], ['halal']);

item('wrap-hamburger-style', 31, 'wraps',
  L('Wrap Hamburger Style mit Pommes', 'Hamburger-Style Wrap with Fries', 'Hamburger Tarzı Wrap ve Patates'),
  L('Rinderpatty und geschmolzener Käse im Tortilla, mit Pommes.',
    'Beef patty and melted cheese in a tortilla, with fries.',
    'Köfte ve eritilmiş peynir tortillada, patates kızartmasıyla.'),
  8.9, [G, MI], ['halal']);

item('wrap-vegan', 32, 'wraps',
  L('Wrap Vegan mit Pommes', 'Vegan Wrap with Fries', 'Vegan Wrap ve Patates'),
  L('Veganes Patty und frisches Gemüse im Tortilla, mit Pommes.',
    'Vegan patty and fresh vegetables in a tortilla, with fries.',
    'Vegan köfte ve taze sebzeler tortillada, patates kızartmasıyla.'),
  8.9, [G, SOJA, SE], ['vegan']);

item('wrap-fishburger-style', 33, 'wraps',
  L('Wrap Fishburger Style mit Pommes', 'Fish Burger-Style Wrap with Fries', 'Balık Burger Tarzı Wrap ve Patates'),
  L('Knuspriges Fischfilet im Tortilla, mit Pommes.',
    'Crispy fish fillet in a tortilla, with fries.',
    'Çıtır balık fileto tortillada, patates kızartmasıyla.'),
  8.9, [G, FI, EI, SE], []);

item('wrap-knuspriges-haehnchen', 34, 'wraps',
  L('Wrap mit knusprigem Hähnchen und Pommes', 'Crispy Chicken Wrap with Fries', 'Çıtır Tavuklu Wrap ve Patates'),
  L('Knuspriges Hähnchen im weichen Tortilla, mit Pommes.',
    'Crispy chicken in a soft tortilla, with fries.',
    'Çıtır tavuk yumuşak tortillada, patates kızartmasıyla.'),
  7.9, [G, EI], ['halal']);

// ----------------------------------------------------------- Pfannen-Gerichte
item('italienisches-haehnchen', 40, 'pfannen-gerichte',
  L('Italienisches Hähnchen', 'Italian Chicken', 'İtalyan Usulü Tavuk'),
  L('Gebratenes Hähnchenfleisch mit Pesto-Sauce.',
    'Pan-fried chicken with pesto sauce.',
    'Pesto soslu, tavada pişirilmiş tavuk.'),
  13.9, [SCH, MI], ['halal']);

item('barbecue-haehnchen', 41, 'pfannen-gerichte',
  L('Barbecue-Hähnchen', 'Barbecue Chicken', 'Barbekü Tavuk'),
  L('Hähnchenfleisch mit rauchiger Barbecuesauce.',
    'Chicken with smoky barbecue sauce.',
    'Dumanlı barbekü soslu tavuk.'),
  13.9, [SE], ['halal']);

item('mexikanisches-haehnchen', 42, 'pfannen-gerichte',
  L('Mexikanisches Hähnchen', 'Mexican Chicken', 'Meksika Usulü Tavuk'),
  L('Hähnchenfleisch nach mexikanischer Art mit Gewürzen.',
    'Mexican-style chicken with spices.',
    'Meksika usulü baharatlı tavuk.'),
  13.9, [], ['halal']);

item('curry-haehnchen', 43, 'pfannen-gerichte',
  L('Curry-Hähnchen', 'Curry Chicken', 'Köri Soslu Tavuk'),
  L('Hähnchenfleisch in einer Currysauce.',
    'Chicken in a curry sauce.',
    'Köri soslu tavuk.'),
  13.9, [MI], ['halal']);

item('haehnchen-mit-pilzen', 44, 'pfannen-gerichte',
  L('Hähnchen mit Pilzen', 'Chicken with Mushrooms', 'Mantarlı Tavuk'),
  L('Hähnchenbrustfilet mit Pilzsauce.',
    'Chicken breast fillet with mushroom sauce.',
    'Mantar soslu tavuk göğsü fileto.'),
  13.9, [MI, G], ['halal']);

item('suess-scharfes-haehnchen', 45, 'pfannen-gerichte',
  L('Süß-Scharfes Hähnchen', 'Sweet & Spicy Chicken', 'Tatlı-Acı Tavuk'),
  L('Hähnchenpfanne in süß-scharfer Glasur.',
    'Pan-fried chicken in a sweet-and-spicy glaze.',
    'Tatlı-acı sos ile tava tavuğu.'),
  13.9, [SOJA, SE], ['halal', 'scharf']);

item('zitronen-haehnchen', 46, 'pfannen-gerichte',
  L('Zitronen-Hähnchen', 'Lemon Chicken', 'Limonlu Tavuk'),
  L('Gebratenes Hähnchenfleisch in Zitronensauce.',
    'Pan-fried chicken in a lemon sauce.',
    'Limon soslu, tavada pişirilmiş tavuk.'),
  13.9, [G], ['halal']);

item('mexikanisches-kalbfleisch-barbecue', 47, 'pfannen-gerichte',
  L('Mexikanisches Kalbfleisch Barbecue', 'Mexican Veal Barbecue', 'Meksika Usulü Dana Barbekü'),
  L('Zartes Kalbfleisch nach mexikanischer Art mit Barbecuesauce.',
    'Tender veal, Mexican style, with barbecue sauce.',
    'Meksika usulü, barbekü soslu dana eti.'),
  17.9, [SE], ['halal']);

// ------------------------------------------------------- Knuspriges Hähnchen
item('knuspriges-haehnchen-200g', 50, 'knuspriges-haehnchen',
  L('Knuspriges Hähnchen (200 g) mit Pommes', 'Crispy Chicken (200 g) with Fries', 'Çıtır Tavuk (200 g) ve Patates'),
  L('200 g knusprig paniertes Hähnchen mit Pommes. Auf Wunsch auch scharf.',
    '200 g crispy breaded chicken with fries. Also available spicy on request.',
    '200 g çıtır panelenmiş tavuk, patates kızartmasıyla. İstek üzerine acılı da yapılır.'),
  10.9, [G, EI, MI], ['halal']);

item('wings-classic', 51, 'knuspriges-haehnchen',
  L('Wings Classic mit Pommes (6 Stk.)', 'Wings Classic with Fries (6 pcs)', 'Klasik Kanat ve Patates (6 adet)'),
  L('6 knusprige Chicken Wings mit Pommes. Auf Wunsch auch scharf.',
    '6 crispy chicken wings with fries. Also available spicy on request.',
    '6 çıtır tavuk kanadı, patates kızartmasıyla. İstek üzerine acılı da yapılır.'),
  10.9, [G, EI, MI], ['halal']);

item('wasabi-knuspriges-haehnchen', 52, 'knuspriges-haehnchen',
  L('Wasabi Knuspriges Hähnchen (200 g) mit Pommes', 'Wasabi Crispy Chicken (200 g) with Fries', 'Wasabili Çıtır Tavuk (200 g) ve Patates'),
  L('200 g knusprig paniertes Hähnchen mit Wasabi-Sauce und Pommes.',
    '200 g crispy breaded chicken with wasabi sauce and fries.',
    '200 g çıtır panelenmiş tavuk, wasabi sos ve patates kızartmasıyla.'),
  10.9, [G, EI, MI], ['halal']);

item('haehnchenschnitzel', 53, 'knuspriges-haehnchen',
  L('Hähnchenschnitzel mit Pommes und Salat', 'Chicken Schnitzel with Fries and Salad', 'Patates ve Salatalı Tavuk Şnitzel'),
  L('Knusprig gebratenes Hähnchenschnitzel mit Pommes und Salat.',
    'Crispy fried chicken schnitzel with fries and salad.',
    'Çıtır kızartılmış tavuk şnitzel, patates ve salatayla.'),
  9.9, [G, EI, MI], ['halal']);

// ------------------------------------------------------------------- Nudeln
item('penne-mit-pesto', 60, 'nudeln',
  L('Penne mit Pesto', 'Penne with Pesto', 'Pesto Soslu Penne'),
  L('Pestosauce aus frischem Basilikum, Pinienkernen, Parmesan und Olivenöl.',
    'Pesto sauce made from fresh basil, pine nuts, parmesan and olive oil.',
    'Taze fesleğen, çam fıstığı, parmesan ve zeytinyağından yapılan pesto sos.'),
  8.9, [G, SCH, MI], []);

item('penne-alfredo', 61, 'nudeln',
  L('Penne Alfredo', 'Penne Alfredo', 'Penne Alfredo'),
  L('Mit Hähnchen, Pilzen, Parmesan und Alfredo-Sauce zubereitet.',
    'Made with chicken, mushrooms, parmesan and Alfredo sauce.',
    'Tavuk, mantar, parmesan ve Alfredo sos ile hazırlanır.'),
  8.9, [G, MI], ['halal']);

item('penne-mit-curry', 62, 'nudeln',
  L('Penne mit Curry', 'Penne with Curry', 'Köri Soslu Penne'),
  L('Mit Currysauce, Gewürzen, frischem Koriander und Knoblauch.',
    'With curry sauce, spices, fresh coriander and garlic.',
    'Köri sos, baharatlar, taze kişniş ve sarımsakla.'),
  8.9, [G], []);

item('penne-arrabbiata', 63, 'nudeln',
  L('Penne Arrabbiata', 'Penne Arrabbiata', 'Penne Arrabbiata'),
  L('Mit Arrabbiata-Sauce aus Tomaten, Knoblauch, roten Chiliflocken und Olivenöl.',
    'With an arrabbiata sauce of tomatoes, garlic, red chilli flakes and olive oil.',
    'Domates, sarımsak, kırmızı pul biber ve zeytinyağından yapılan arrabbiata sos ile.'),
  8.9, [G], ['scharf']);

item('penne-al-formaggio', 64, 'nudeln',
  L('Penne al Formaggio', 'Penne al Formaggio', 'Penne al Formaggio'),
  L('Garniert mit cremiger Käsesauce.',
    'Topped with a creamy cheese sauce.',
    'Kremalı peynir sosuyla servis edilir.'),
  8.9, [G, MI], []);

// ------------------------------------------------------------------- Salate
item('salat-knuspriges-haehnchen', 70, 'salate',
  L('Salat mit Knusprigem Hähnchen', 'Crispy Chicken Salad', 'Çıtır Tavuklu Salata'),
  L('Knusprige Hähnchenstreifen und gemischtes Grünzeug.',
    'Crispy chicken strips and mixed greens.',
    'Çıtır tavuk şeritleri ve karışık yeşillik.'),
  7.9, [G, EI], ['halal']);

item('salat-gegrilltes-haehnchen', 71, 'salate',
  L('Salat mit gegrilltem Hähnchen', 'Grilled Chicken Salad', 'Izgara Tavuklu Salata'),
  L('Gegrillte Hähnchenstreifen und gemischtes Grünzeug.',
    'Grilled chicken strips and mixed greens.',
    'Izgara tavuk şeritleri ve karışık yeşillik.'),
  9.9, [SE], ['halal']);

item('ceaser-salat', 72, 'salate',
  L('Ceaser Salat', 'Ceaser Salad', 'Sezar Salata'),
  L('Römersalat mit Ceaser-Dressing und knusprigen Croutons.',
    'Romaine lettuce with Ceaser dressing and crispy croutons.',
    'Marul, Sezar sos ve çıtır kruton ile.'),
  9.9, [G, FI, EI, MI], []);

item('thunfisch-salat', 73, 'salate',
  L('Thunfisch Salat', 'Tuna Salad', 'Ton Balıklı Salata'),
  L('Gemischtes Grünzeug mit Thunfischflocken.',
    'Mixed greens topped with tuna flakes.',
    'Ton balığı ile karışık yeşillik.'),
  7.9, [FI], []);

item('gegrillter-halloumi', 74, 'salate',
  L('Gegrillter Halloumi', 'Grilled Halloumi', 'Izgara Halloumi'),
  L('Gegrillte Halloumi-Stücken auf einer Mischung aus drei Salatsorten.',
    'Grilled halloumi pieces on a mix of three lettuce varieties.',
    'Üç çeşit yeşillik karışımı üzerinde ızgara halloumi.'),
  9.9, [MI], ['vegetarisch']);

item('gruener-salat', 75, 'salate',
  L('Grüner Salat', 'Green Salad', 'Yeşil Salata'),
  L('Mischung aus drei Salatsorten, Rotkohl, Karotten, Mais und Dressing.',
    'A mix of three lettuce varieties, red cabbage, carrots, corn and dressing.',
    'Üç çeşit yeşillik karışımı, kırmızı lahana, havuç, mısır ve sosla.'),
  5.5, [], ['vegan']);

item('kraeuter-salat', 76, 'salate',
  L('Kräuter Salat', 'Herb Salad', 'Otlu Salata'),
  L('Frische Kräuter und Blattsalate mit Dressing.',
    'Fresh herbs and leafy greens with dressing.',
    'Taze otlar ve yapraklı yeşilliklerle, sosla.'),
  3.5, [], ['vegan']);

// --------------------------------------------------------------- Vorspeisen
item('zwiebelringe', 80, 'vorspeisen',
  L('Zwiebelringe (6 Stk.)', 'Onion Rings (6 pieces)', 'Soğan Halkası (6 adet)'),
  L('Knusprig panierte Zwiebelringe, 6 Stück.',
    'Crispy breaded onion rings, 6 pieces.',
    'Çıtır panelenmiş soğan halkası, 6 adet.'),
  3.9, [G, EI, MI], ['vegetarisch']);

item('mozzarella-stick', 81, 'vorspeisen',
  L('Mozzarella Stick (4 Stk.)', 'Mozzarella Sticks (4 pieces)', 'Mozzarella Çubuk (4 adet)'),
  L('Knusprig panierte Mozzarella-Sticks, 4 Stück.',
    'Crispy breaded mozzarella sticks, 4 pieces.',
    'Çıtır panelenmiş mozzarella çubuk, 4 adet.'),
  4.9, [G, MI, EI], ['vegetarisch']);

item('nugget', 82, 'vorspeisen',
  L('Nugget (5 Stk.)', 'Chicken Nuggets (5 pieces)', 'Nugget (5 adet)'),
  L('Panierte Hähnchen-Nuggets, 5 Stück.',
    'Breaded chicken nuggets, 5 pieces.',
    'Panelenmiş tavuk nugget, 5 adet.'),
  4.9, [G, EI, MI], ['halal']);

item('pommes-klein', 83, 'vorspeisen',
  L('Pommes klein (100 g)', 'Fries small (100 g)', 'Patates Kızartması küçük (100 g)'),
  L('Knusprig frittierte Pommes frites, 100 g.', 'Crispy fried fries, 100 g.', 'Çıtır kızartılmış patates, 100 g.'),
  2.9, [], ['vegan']);

item('pommes-gross', 84, 'vorspeisen',
  L('Pommes groß (200 g)', 'Fries large (200 g)', 'Patates Kızartması büyük (200 g)'),
  L('Knusprig frittierte Pommes frites, 200 g.', 'Crispy fried fries, 200 g.', 'Çıtır kızartılmış patates, 200 g.'),
  4.0, [], ['vegan']);

item('naeturlich-box', 85, 'vorspeisen',
  L('Näturlich Box', 'Näturlich Box', 'Näturlich Box'),
  L('Beschreibung folgt.', 'Description coming soon.', 'Açıklama yakında.'),
  4.9, [], ['halal']);

// -------------------------------------------------------------------- Soßen
item('mayonnaise', 90, 'sossen', L('Mayonnaise', 'Mayonnaise', 'Mayonez'), L('Mayonnaise, portioniert.', 'Portioned mayonnaise.', 'Porsiyonluk mayonez.'), 0.5, [EI, SE], ['vegetarisch']);
item('ketchup', 91, 'sossen', L('Ketchup', 'Ketchup', 'Ketçap'), L('Ketchup, portioniert.', 'Portioned ketchup.', 'Porsiyonluk ketçap.'), 0.5, [], ['vegan']);
item('samurai-sosse', 92, 'sossen', L('Samurai', 'Samurai Sauce', 'Samurai Sos'), L('Würzige japanische Sauce.', 'Spicy Japanese-style sauce.', 'Baharatlı Japon usulü sos.'), 0.8, [EI, SOJA, SE], ['vegetarisch']);
item('yuppi-sosse', 93, 'sossen', L('Yuppi', 'Yuppi Sauce', 'Yuppi Sos'), L('Unsere Yuppi-Hausauce.', 'Our house Yuppi sauce.', 'Yuppi ev sosumuz.'), 0.8, [EI, SE], ['vegetarisch']);
item('bbq-sosse', 94, 'sossen', L('BBQ', 'BBQ Sauce', 'BBQ Sos'), L('Rauchige Barbecuesauce.', 'Smoky barbecue sauce.', 'Dumanlı barbekü sos.'), 0.8, [SE], ['vegan']);
item('sweet-chilly-sosse', 95, 'sossen', L('Sweet Chilly', 'Sweet Chilly Sauce', 'Tatlı Acı Sos'), L('Süß-scharfe Chilisauce.', 'Sweet and spicy chilli sauce.', 'Tatlı-acı biber sosu.'), 0.8, [], ['vegan', 'scharf']);
item('knoblauch-sosse', 96, 'sossen', L('Knoblauch', 'Garlic Sauce', 'Sarımsak Sos'), L('Cremige Knoblauchsauce.', 'Creamy garlic sauce.', 'Kremalı sarımsak sos.'), 0.8, [EI, MI, SE], ['vegetarisch']);
item('suess-sauer-sosse', 97, 'sossen', L('Süß-Sauer', 'Sweet & Sour Sauce', 'Tatlı Ekşi Sos'), L('Süß-saure Sauce.', 'Sweet and sour sauce.', 'Tatlı-ekşi sos.'), 0.8, [], ['vegan']);

// ------------------------------------------------------------------ Getränke
// Kalte Getränke
item('limonade', 100, 'getraenke', L('Limonade', 'Lemonade', 'Limonata'), L('Hausgemachte Limonade.', 'House-made lemonade.', 'Ev yapımı limonata.'), 4.0, [], ['vegan']);
item('softgetraenke', 101, 'getraenke',
  L('Softgetränk', 'Soft Drink', 'Meşrubat'),
  L('Cola, Fanta, Sprite, Eistee oder Apfelschorle.', 'Cola, Fanta, Sprite, iced tea or apple spritzer.', 'Cola, Fanta, Sprite, buzlu çay veya elma sodası.'),
  3.0, [], ['vegan']);
item('red-bull', 102, 'getraenke', L('Red Bull', 'Red Bull', 'Red Bull'), L('Red Bull Energy Drink.', 'Red Bull energy drink.', 'Red Bull enerji içeceği.'), 3.5, [], []);
item('mineralwasser', 103, 'getraenke',
  L('Mineralwasser', 'Mineral Water', 'Maden Suyu'),
  L('Still oder mit Kohlensäure.', 'Still or sparkling.', 'Sade veya gazlı.'),
  2.5, [], ['vegan']);
item('ayran', 104, 'getraenke', L('Ayran', 'Ayran', 'Ayran'), L('Türkisches Joghurtgetränk.', 'Turkish yoghurt drink.', 'Türk yoğurt içeceği.'), 2.5, [MI], ['vegetarisch']);
item('capri-sun', 105, 'getraenke', L('Capri Sun', 'Capri Sun', 'Capri Sun'), L('Fruchtsaftgetränk im Beutel.', 'Fruit juice drink pouch.', 'Poşet meyve suyu içeceği.'), 2.0, [], ['vegan']);
item('eiskaffee', 106, 'getraenke', L('Eiskaffee', 'Iced Coffee', 'Buzlu Kahve'), L('Kalt servierter Kaffee.', 'Cold-served coffee.', 'Soğuk servis edilen kahve.'), 3.5, [MI], ['vegetarisch']);

// Heiße Getränke
item('caffe-crema', 110, 'getraenke', L('Caffe Crema', 'Caffè Crema', 'Caffe Crema'), L('Milder Filterkaffee mit feiner Crema. Groß für 3,00 € erhältlich.', 'Mild filter coffee with a fine crema. Large available for €3.00.', 'İnce kremalı yumuşak filtre kahve. Büyük boy 3,00 €.'), 2.5, [], ['vegetarisch']);
item('cappuccino', 111, 'getraenke', L('Cappuccino', 'Cappuccino', 'Cappuccino'), L('Espresso mit aufgeschäumter Milch. Groß für 3,00 € erhältlich.', 'Espresso with steamed milk foam. Large available for €3.00.', 'Süt köpüğüyle espresso. Büyük boy 3,00 €.'), 2.5, [MI], ['vegetarisch']);
item('milchkaffee', 112, 'getraenke', L('Milchkaffee', 'Coffee with Milk', 'Sütlü Kahve'), L('Kaffee mit viel Milch. Groß für 3,00 € erhältlich.', 'Coffee with plenty of milk. Large available for €3.00.', 'Bol sütlü kahve. Büyük boy 3,00 €.'), 2.5, [MI], ['vegetarisch']);
item('latte-macchiato', 113, 'getraenke', L('Latte Macchiato', 'Latte Macchiato', 'Latte Macchiato'), L('Geschichtet im Glas: Milch, Espresso, Schaum.', 'Layered in the glass: milk, espresso, foam.', 'Bardakta katmanlı: süt, espresso, köpük.'), 3.2, [MI], ['vegetarisch']);
item('espresso', 114, 'getraenke', L('Espresso', 'Espresso', 'Espresso'), L('Kurz und kräftig.', 'Short and strong.', 'Kısa ve sert.'), 2.5, [], ['vegan']);
item('tuerkischer-mokka', 115, 'getraenke', L('Türkischer Mokka', 'Turkish Mocha', 'Türk Kahvesi'), L('Im Kupferkännchen aufgebrüht.', 'Brewed in a copper pot.', 'Cezvede pişirilir.'), 3.2, [], ['vegan']);
item('tee', 116, 'getraenke', L('Tee', 'Tea', 'Çay'), L('Ein Glas Tee.', 'A glass of tea.', 'Bir bardak çay.'), 1.5, [], ['vegan']);

console.log(`${readdirSync(DIR).length} menu items written to ${DIR}`);
