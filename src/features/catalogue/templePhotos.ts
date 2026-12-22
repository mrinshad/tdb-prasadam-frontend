import aranmula from '../../assets/temples/aranmula.jpg'
import chengannur from '../../assets/temples/chengannur.jpg'
import ettumanoor from '../../assets/temples/ettumanoor.jpg'
import sabarimala from '../../assets/temples/sabarimala.jpg'
import vaikom from '../../assets/temples/vaikom.jpg'

/** Sources and licences are listed in the README. */
export const templePhotos: Partial<Record<string, { src: string; alt: string }>> = {
  sabarimala: { src: sabarimala, alt: 'Steps leading up to the Sabarimala temple entrance' },
  ettumanoor: { src: ettumanoor, alt: 'Entrance arch of the Ettumanoor temple, topped by a Nataraja statue' },
  vaikom: { src: vaikom, alt: 'Vaikom temple and its courtyard seen from above' },
  aranmula: { src: aranmula, alt: 'Red tiled roofs and lamp-lined wall of the Aranmula temple' },
  chengannur: { src: chengannur, alt: 'Tiled gables above the entrance of the Chengannur temple' },
}
