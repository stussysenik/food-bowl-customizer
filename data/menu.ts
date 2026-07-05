import type { Category, Currency, Price, Stage } from '~/types/menu'

// Source of truth: live transcription of menu.fulala.cz (Týden #3, červen 2026).
// Kč are the printed prices; € is derived (~25 Kč/€) for the currency toggle.
const kc = (czk: number): Price => ({ czk, eur: Math.round((czk / 25) * 2) / 2 })

export const CURRENCY_SYMBOL: Record<Currency, string> = { czk: 'Kč', eur: '€' }

// ─── Reusable stages (composition over duplication) ──────────────────────
const cookMethod = (): Stage => ({
  id: 'method',
  title: { cz: 'Příprava', en: 'Preparation' },
  kind: 'single',
  placement: 'slot',
  default: ['steamed'],
  options: [
    { id: 'steamed', name: { cz: 'Pářené', en: 'Steamed' }, visual: 'steam' },
    { id: 'fried', name: { cz: 'Smažené', en: 'Fried' }, visual: 'sear' },
  ],
})

const servingStyle = (): Stage => ({
  id: 'style',
  title: { cz: 'Podání', en: 'Style' },
  kind: 'single',
  placement: 'stack',
  default: ['soup'],
  options: [
    { id: 'soup', name: { cz: 'S polévkou', en: 'In soup' }, visual: 'broth' },
    { id: 'tossed', name: { cz: 'Smažené', en: 'Tossed' }, visual: 'none' },
  ],
})

const extras = (): Stage => ({
  id: 'extras',
  title: { cz: 'Extra', en: 'Extras' },
  kind: 'multi',
  placement: 'stack',
  min: 0,
  max: 4,
  options: [
    { id: 'egg-boiled', name: { cz: 'Vařené vejce', en: 'Boiled egg' }, visual: 'egg', price: kc(29), allergens: ['3'] },
    { id: 'egg-easy', name: { cz: 'Vejce na měkko', en: 'Over-easy egg' }, visual: 'egg-soft', price: kc(29), allergens: ['3'] },
    { id: 'noodle-x', name: { cz: 'Extra nudle', en: 'Extra noodles' }, visual: 'noodle', price: kc(49), allergens: ['1a'] },
    { id: 'add-chicken', name: { cz: 'Kuřecí', en: 'Chicken' }, visual: 'chicken', price: kc(79) },
    { id: 'add-pork', name: { cz: 'Vepřové', en: 'Pork' }, visual: 'pork', price: kc(69) },
    { id: 'add-beef', name: { cz: 'Hovězí', en: 'Beef' }, visual: 'beef', price: kc(99) },
  ],
})

const garnish = (): Stage => ({
  id: 'garnish',
  title: { cz: 'Dochucení', en: 'Garnish' },
  kind: 'multi',
  placement: 'scatter',
  min: 0,
  max: 3,
  default: ['scallion', 'chili'],
  options: [
    { id: 'scallion', name: { cz: 'Jarní cibulka', en: 'Scallion' }, visual: 'scallion' },
    { id: 'chili', name: { cz: 'Chilli olej', en: 'Chili oil' }, visual: 'chili-oil' },
    { id: 'sesame', name: { cz: 'Sezam', en: 'Sesame' }, visual: 'sesame', allergens: ['11'] },
    { id: 'cilantro', name: { cz: 'Koriandr', en: 'Cilantro' }, visual: 'cilantro' },
  ],
})

const qtyStage = (): Stage => ({
  id: 'count',
  title: { cz: 'Počet', en: 'Pieces' },
  kind: 'single',
  placement: 'slot',
  default: ['6'],
  options: [
    { id: '3', name: { cz: '3 ks', en: '3 pcs' }, visual: 'none' },
    { id: '6', name: { cz: '6 ks', en: '6 pcs' }, visual: 'none' },
  ],
})

// A noodle bowl is fully described by: a baked-in protein + the shared stages.
const noodleStages = (protein: string): Stage[] => {
  const s = servingStyle()
  const base: Stage = {
    id: 'base',
    title: { cz: 'Základ', en: 'Base' },
    kind: 'single',
    placement: 'stack',
    default: [protein],
    options: [{ id: protein, name: { cz: '', en: '' }, visual: protein }],
  }
  return [base, s, extras(), garnish()]
}

// ─── The menu ────────────────────────────────────────────────────────────
export const MENU: Category[] = [
  {
    id: 'noodles',
    title: { cz: 'Polévky s nudlemi', en: 'Noodle Soups' },
    icon: 'i-ph-bowl-food-fill',
    items: [
      {
        slug: 'braised-beef-noodles',
        category: 'noodles',
        name: { cz: 'Čerstvé nudle s dušeným hovězím', en: 'Braised Beef Brisket Noodles' },
        cn: '牛腩面',
        blurb: { cz: 'Dušené hovězí líčka, čerstvé nudle.', en: 'Slow-braised brisket over fresh noodles.' },
        basePrice: kc(319),
        badges: ['recommended'],
        allergens: ['1a', '6', '9'],
        vessel: 'bowl',
        stages: noodleStages('beef'),
      },
      {
        slug: 'wanza-noodles',
        category: 'noodles',
        name: { cz: 'Wangza nudle', en: 'Chongqing Wanza Noodles' },
        cn: '重庆碗杂面',
        blurb: { cz: 'Pikantní čchongčching styl.', en: 'Spicy Chongqing-style bowl.' },
        basePrice: kc(309),
        badges: ['recommended'],
        allergens: ['1a', '5', '6'],
        vessel: 'bowl',
        stages: noodleStages('pork'),
      },
      {
        slug: 'minced-pork-noodles',
        category: 'noodles',
        name: { cz: 'Nudle s mletým vepřovým', en: 'Minced Pork & Veg Noodles' },
        cn: '猪肉面',
        blurb: { cz: 'Mleté vepřové a sezónní zelenina.', en: 'Minced pork with seasonal vegetables.' },
        basePrice: kc(289),
        badges: ['recommended'],
        allergens: ['1a', '6'],
        vessel: 'bowl',
        stages: noodleStages('pork'),
      },
      {
        slug: 'eggplant-noodles',
        category: 'noodles',
        name: { cz: 'Lilkové nudle', en: 'Eggplant Noodles' },
        cn: '茄子素面',
        blurb: { cz: 'Vegetariánské, hedvábný lilek.', en: 'Vegetarian — silky braised eggplant.' },
        basePrice: kc(269),
        badges: ['recommended'],
        allergens: ['1a', '6'],
        vessel: 'bowl',
        stages: noodleStages('eggplant'),
      },
      {
        slug: 'chicken-pepper-noodles',
        category: 'noodles',
        name: { cz: 'Kuřecí nudle s paprikou', en: 'Diced Chicken & Pepper Noodles' },
        cn: '青红椒炒鸡丁',
        blurb: { cz: 'Kuřecí kostky, červená a zelená paprika.', en: 'Diced chicken, red & green peppers.' },
        basePrice: kc(279),
        badges: ['recommended'],
        allergens: ['1a', '6'],
        vessel: 'bowl',
        stages: noodleStages('chicken'),
      },
      {
        slug: 'tofu-noodles',
        category: 'noodles',
        name: { cz: 'Nudle s tofu pufy', en: 'Fried Tofu Puff Noodles' },
        cn: '豆腐素面',
        blurb: { cz: 'Tofu pufy a houby, vegan.', en: 'Fried tofu puffs & mushrooms — vegan.' },
        basePrice: kc(259),
        badges: ['sold-out', 'lactose-free'],
        allergens: ['1a', '6'],
        vessel: 'bowl',
        stages: noodleStages('tofu'),
      },
    ],
  },
  {
    id: 'dumplings',
    title: { cz: 'Parní knedlíčky', en: 'Steamed Dumplings' },
    icon: 'i-ph-cooking-pot-fill',
    items: [
      {
        slug: 'har-gow',
        category: 'dumplings',
        name: { cz: 'Krevetové Har Gow', en: 'Shrimp Har Gow' },
        cn: '虾饺',
        blurb: { cz: 'Průsvitné těsto, šťavnaté krevety.', en: 'Translucent skins, juicy shrimp.' },
        basePrice: kc(189),
        allergens: ['1a', '2', '6'],
        vessel: 'basket',
        hero: 'dumpling',
        stages: [cookMethod(), qtyStage()],
      },
      {
        slug: 'pork-cabbage-dumplings',
        category: 'dumplings',
        name: { cz: 'Vepřové s čínským zelím', en: 'Pork & Chinese Cabbage' },
        cn: '猪肉蒸饺',
        blurb: { cz: 'Klasika, šťavnatá náplň.', en: 'The classic — juicy and savoury.' },
        basePrice: kc(179),
        badges: ['recommended'],
        allergens: ['1a', '6'],
        vessel: 'basket',
        hero: 'dumpling',
        stages: [cookMethod(), qtyStage()],
      },
      {
        slug: 'beef-onion-dumplings',
        category: 'dumplings',
        name: { cz: 'Hovězí s cibulí', en: 'Beef & Onion' },
        cn: '牛肉蒸饺',
        blurb: { cz: 'Hovězí a sladká cibule.', en: 'Beef with sweet onion.' },
        basePrice: kc(209),
        badges: ['recommended'],
        allergens: ['1a', '6'],
        vessel: 'basket',
        hero: 'dumpling',
        stages: [cookMethod(), qtyStage()],
      },
      {
        slug: 'chicken-cheese-dumplings',
        category: 'dumplings',
        name: { cz: 'Kuřecí se sýrem', en: 'Chicken & Cheese' },
        cn: '鸡肉奶酪',
        blurb: { cz: 'Kuřecí s taveným sýrem.', en: 'Chicken with melted cheese.' },
        basePrice: kc(199),
        badges: ['recommended'],
        allergens: ['1a', '7'],
        vessel: 'basket',
        hero: 'dumpling',
        stages: [cookMethod(), qtyStage()],
      },
    ],
  },
  {
    id: 'bao',
    title: { cz: 'Bao buchty', en: 'Sweet Bao' },
    icon: 'i-ph-bread-fill',
    items: [
      {
        slug: 'custard-bao',
        category: 'bao',
        name: { cz: 'Bao se zlatým vanilkovým krémem', en: 'Golden Custard Bao' },
        cn: '玉兔奶黄包',
        blurb: { cz: 'Pářené, tekutý vanilkový krém.', en: 'Steamed buns, molten custard.' },
        basePrice: kc(89),
        badges: ['sweet'],
        allergens: ['1a', '3', '7'],
        vessel: 'basket',
        hero: 'bao',
        stages: [qtyStage()],
      },
      {
        slug: 'red-bean-bao',
        category: 'bao',
        name: { cz: 'Bao se sladkou fazolovou pastou', en: 'Red Bean Bao' },
        cn: '寿桃豆沙包',
        blurb: { cz: 'Sladká červená fazole.', en: 'Sweet red bean paste.' },
        basePrice: kc(89),
        badges: ['sweet'],
        allergens: ['1a'],
        vessel: 'basket',
        hero: 'bao',
        stages: [qtyStage()],
      },
    ],
  },
  {
    id: 'rice',
    title: { cz: 'Rýže & Wontony', en: 'Rice & Wontons' },
    icon: 'i-ph-bowl-steam-fill',
    items: [
      {
        slug: 'taiwanese-rice',
        category: 'rice',
        name: { cz: 'Tchajwanská rýže', en: 'Taiwanese Rice Bowl' },
        cn: '台湾卤肉饭',
        blurb: { cz: 'Dušené vepřové na rýži.', en: 'Braised pork over rice.' },
        basePrice: kc(269),
        badges: ['recommended', 'sold-out'],
        allergens: ['1a', '6'],
        vessel: 'bowl',
        stages: [
          {
            id: 'base',
            title: { cz: 'Základ', en: 'Base' },
            kind: 'single',
            placement: 'stack',
            default: ['rice'],
            options: [{ id: 'rice', name: { cz: 'Rýže', en: 'Rice' }, visual: 'rice' }],
          },
          garnish(),
        ],
      },
      {
        slug: 'cantonese-wontons',
        category: 'rice',
        name: { cz: 'Kantonské wontony', en: 'Cantonese Wontons' },
        cn: '云吞',
        blurb: { cz: 'Hedvábné wontony v polévce.', en: 'Silky wontons in broth.' },
        basePrice: kc(89),
        badges: ['recommended', 'sold-out'],
        allergens: ['1a', '2', '3'],
        vessel: 'bowl',
        stages: [servingStyle(), garnish()],
      },
    ],
  },
  {
    id: 'drinks',
    title: { cz: 'Nápoje', en: 'Drinks' },
    icon: 'i-ph-cup-fill',
    items: [
      mkDrink('wang-lao-ji', { cz: 'Wang Lao Ji', en: 'Wang Lao Ji Herbal Tea' }, '王老吉', 85, ['recommended']),
      mkDrink('lemonade', { cz: 'Domácí limonáda', en: 'House Lemonade' }, '', 89, ['recommended']),
      mkDrink('tsingtao', { cz: 'Tsingtao', en: 'Tsingtao Beer' }, '青岛啤酒', 79, ['recommended']),
      mkDrink('kofola', { cz: 'Kofola', en: 'Kofola' }, '', 65, ['recommended']),
      mkDrink('coffee', { cz: 'Káva', en: 'Coffee' }, '', 65),
    ],
  },
]

function mkDrink(
  slug: string,
  name: { cz: string; en: string },
  cn: string,
  czk: number,
  badges?: ('recommended' | 'sweet')[],
) {
  return {
    slug,
    category: 'drinks',
    name,
    cn: cn || undefined,
    blurb: { cz: '', en: '' },
    basePrice: kc(czk),
    badges,
    vessel: 'cup',
    stages: [] as Stage[],
  }
}

// Flat lookup by slug (built once).
export const ITEM_BY_SLUG = new Map(MENU.flatMap((c) => c.items).map((i) => [i.slug, i]))
