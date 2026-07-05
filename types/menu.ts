// ─── Universal stage-based food customizer: domain model ─────────────────
// This file describes *food & business*, never pixels. Anything visual is a
// string key (`visual`) resolved by the ingredient registry, so a 3D artist
// can re-skin without touching menu data.

export type Locale = 'cz' | 'en'
export type Currency = 'czk' | 'eur'

/** A string that exists in both menu languages. */
export type I18n = Record<Locale, string>

/** Both currencies kept side-by-side; UI picks one. */
export interface Price {
  czk: number
  eur: number
}

/** EU allergen codes as printed on the Fulala menu (1–14, some sub-coded). */
export type Allergen =
  | '1' | '1a' | '1b' | '1c' | '1d'
  | '2' | '3' | '4' | '5' | '6' | '7'
  | '8' | '9' | '10' | '11' | '12' | '13' | '14'

export type Badge = 'recommended' | 'sweet' | 'sold-out' | 'lactose-free'

/**
 * How an ingredient occupies the dish in 3D. The renderer branches on this
 * alone — it never knows what "noodles" are.
 *  - stack:   piles vertically, each layer rests on the previous height
 *  - scatter: distributed across the surface with a `count`/density
 *  - slot:    placed into a named region (bento, plate, basket cell)
 */
export type Placement = 'stack' | 'scatter' | 'slot'

/** One selectable thing within a stage (a base, a protein, a topping…). */
export interface Option {
  id: string
  name: I18n
  /** Registry key → mesh factory. Reuse keys freely across items. */
  visual: string
  /** Added to the running price when selected (0 for included options). */
  price?: Price
  allergens?: Allergen[]
  /** Optional named region for `slot` placement. */
  slot?: string
  soldOut?: boolean
}

/** A step in the build. `single` = pick one, `multi` = pick many (min/max). */
export interface Stage {
  id: string
  title: I18n
  kind: 'single' | 'multi'
  placement: Placement
  options: Option[]
  /** multi only — selection bounds. */
  min?: number
  max?: number
  /** preselected option ids (defaults). */
  default?: string[]
}

export interface MenuItem {
  slug: string
  category: string
  name: I18n
  /** Chinese name as on the menu (玉兔奶黄包…), shown small. */
  cn?: string
  blurb: I18n
  basePrice: Price
  badges?: Badge[]
  allergens?: Allergen[]
  /** The vessel mesh key (bowl, basket, plate…). */
  vessel: string
  /** Always-present food (a dumpling, a bun). A `count` stage multiplies it. */
  hero?: string
  /** Build steps. An item with no stages is just a tappable card. */
  stages: Stage[]
}

export interface Category {
  id: string
  title: I18n
  icon: string
  items: MenuItem[]
}
