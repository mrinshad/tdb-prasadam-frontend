import type { Item } from '../../api/types'
import ada from '../../assets/prasadam/ada.webp'
import appam from '../../assets/prasadam/appam.webp'
import aravana from '../../assets/prasadam/aravana.webp'
import aval from '../../assets/prasadam/aval.webp'
import laddu from '../../assets/prasadam/laddu.webp'
import modakam from '../../assets/prasadam/modakam.webp'
import neypayasam from '../../assets/prasadam/neypayasam.webp'
import palpayasam from '../../assets/prasadam/palpayasam.webp'
import panchamritham from '../../assets/prasadam/panchamritham.webp'
import sharkara from '../../assets/prasadam/sharkara.webp'
import thrimadhuram from '../../assets/prasadam/thrimadhuram.webp'
import unniyappam from '../../assets/prasadam/unniyappam.webp'
import { LotusMark } from '../../components/LotusMark'

/**
 * Temporary rendered pictures, by item name. Replace a file with a 5:4 photograph,
 * at least 720 × 576, to change it everywhere.
 */
const pictures: Partial<Record<string, string>> = {
  Ada: ada,
  Appam: appam,
  Aravana: aravana,
  'Aval Nivedyam': aval,
  Laddu: laddu,
  Modakam: modakam,
  Neypayasam: neypayasam,
  Palpayasam: palpayasam,
  Panchamritham: panchamritham,
  'Sharkara Payasam': sharkara,
  Thrimadhuram: thrimadhuram,
  Unniyappam: unniyappam,
}

/** Decorative: the product name is always beside it. */
export function ProductImage({ item, className = '' }: { item: Item; className?: string }) {
  const picture = pictures[item.name]
  return (
    <div className={`flex aspect-5/4 items-center justify-center overflow-hidden bg-stone ${className}`}>
      {picture ? (
        <img src={picture} alt="" width={640} height={512} className="size-full object-cover" />
      ) : (
        <LotusMark className="w-1/4 opacity-30" />
      )}
    </div>
  )
}
