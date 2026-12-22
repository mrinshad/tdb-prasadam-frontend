import aranmula from '../../assets/temples/aranmula.jpg'
import chengannur from '../../assets/temples/chengannur.jpg'
import ettumanoor from '../../assets/temples/ettumanoor.jpg'
import sabarimala from '../../assets/temples/sabarimala.jpg'
import vaikom from '../../assets/temples/vaikom.jpg'

interface TemplePhoto {
  src: string
  /** The part that stays in view in the portrait card, as a CSS object-position. */
  focus: string
}

/** Temporary photographs. Sources and licences are listed in the README. */
export const templePhotos: Partial<Record<string, TemplePhoto>> = {
  sabarimala: { src: sabarimala, focus: '46% 50%' },
  ettumanoor: { src: ettumanoor, focus: '46% 50%' },
  vaikom: { src: vaikom, focus: '74% 50%' },
  aranmula: { src: aranmula, focus: '14% 50%' },
  chengannur: { src: chengannur, focus: '50% 50%' },
}
