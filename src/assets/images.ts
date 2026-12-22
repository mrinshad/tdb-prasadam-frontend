/**
 * Every picture in the app is chosen here. To replace one, add the new file
 * under src/assets and change its import. Containers crop to fit.
 *
 * Suggested sizes: hero 2400×1200 (subject right, calm area left),
 * temples 800×1000 portrait, prasadam 800×800 square.
 */
import hero from './hero/hero.svg'
import aranmula from './temples/aranmula.jpg'
import chengannur from './temples/chengannur.jpg'
import ettumanoor from './temples/ettumanoor.jpg'
import sabarimala from './temples/sabarimala.jpg'
import vaikom from './temples/vaikom.jpg'

export const heroImage = hero

/** By temple id. Photo sources and licences are listed in the README. */
export const templeImages: Partial<Record<string, string>> = {
  sabarimala,
  ettumanoor,
  vaikom,
  aranmula,
  chengannur,
}

/** By item name, for example `Aravana: aravanaPhoto`. Items without one use a drawing. */
export const prasadamImages: Partial<Record<string, string>> = {}
