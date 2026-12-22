import type { Item } from '../../api/types'
import { PackShot } from './PackShot'

/**
 * Product photographs by item name. Import a square image, at least 800 × 800,
 * and add it here; the pack placeholder is used for any name that is missing.
 */
const productPhotos: Partial<Record<string, string>> = {}

/** Fills a square tile. Decorative: the product name is always beside it. */
export function ProductImage({ item, className = '' }: { item: Item; className?: string }) {
  const photo = productPhotos[item.name]
  return (
    <div className={`aspect-square overflow-hidden bg-blush ${className}`}>
      {photo ? (
        <img src={photo} alt="" loading="lazy" className="size-full object-cover" />
      ) : (
        <PackShot item={item} className="size-full p-[7%]" />
      )}
    </div>
  )
}
