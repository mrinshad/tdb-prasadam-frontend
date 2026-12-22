import { useId, type ReactNode } from 'react'
import type { Item } from '../../api/types'

const colours: Record<string, string> = {
  Aravana: '#a81c5f',
  Appam: '#d9822b',
  Unniyappam: '#7d3b22',
  Palpayasam: '#e08aa6',
  Neypayasam: '#c9791f',
  'Sharkara Payasam': '#5f2a1c',
  Modakam: '#b79a6b',
  Laddu: '#e59a1c',
  Panchamritham: '#a94a18',
  Ada: '#3d7a54',
  'Aval Nivedyam': '#8d6d45',
  Thrimadhuram: '#c2467c',
}

/** Paper label carrying the Malayalam name, sized to fit its longest word. */
function Label({ name, x = 100, y, width }: { name: string; x?: number; y: number; width: number }) {
  const words = name.split(' ')
  const letters = Math.max(...words.map((word) => word.match(/\p{L}/gu)?.length ?? 1))
  const size = Math.min(19, (width - 10) / (letters * 0.98))
  return (
    <text textAnchor="middle" lang="ml" fontSize={size} fontWeight={700} fill="#2b1024">
      {words.map((word, index) => (
        <tspan key={word} x={x} y={y + size * 0.35 + (index - (words.length - 1) / 2) * size * 1.35}>
          {word}
        </tspan>
      ))}
    </text>
  )
}

/**
 * A blank studio pack with the product's name on it. It stands in until product
 * photographs are supplied, and the shape follows the unit the item is sold in.
 */
export function PackShot({ item, className }: { item: Pick<Item, 'name' | 'nameMl' | 'unit'>; className?: string }) {
  const id = useId()
  const fill = (name: string) => `url(#${id}${name})`
  const colour = colours[item.name] ?? '#a81c5f'

  /** The same path three times: colour, then curved shading over it. */
  const solid = (d: string, base: string, shade = 'round') => (
    <>
      <path d={d} fill={base} />
      <path d={d} fill={fill(shade)} />
    </>
  )

  const packs: Record<string, ReactNode> = {
    Tin: (
      <>
        {solid('M52 52v108c0 9 21 16 48 16s48-7 48-16V52Z', colour)}
        {solid('M52 84c0 9 21 15 48 15s48-6 48-15v52c0 9-21 15-48 15s-48-6-48-15Z', '#fff8f4')}
        <Label name={item.nameMl} y={125} width={88} />
        {solid('M50 152c0 9 22 16 50 16s50-7 50-16v8c0 10-22 17-50 17s-50-7-50-17Z', '#d9d3d6')}
        {solid('M50 44v9c0 9 22 16 50 16s50-7 50-16v-9Z', '#d9d3d6')}
        <ellipse cx="100" cy="44" rx="50" ry="15" fill="#efeaec" />
        <ellipse cx="100" cy="45" rx="42" ry="11.500" fill={fill('lid')} />
      </>
    ),
    Packet: (
      <>
        {solid('M50 34h100c-2 10-1 18 1 28 4 28 5 62 1 98-1 11-4 14-12 15-26 3-54 3-80 0-8-1-11-4-12-15-4-36-3-70 1-98 2-10 3-18 1-28Z', colour, 'pouch')}
        <path d="M50.500 40h99M51 45h98M51 50h98" stroke="#fff" strokeOpacity=".28" strokeWidth="1.200" />
        <path d="M60 58c-5 30-7 66-3 104 3-34 3-70 3-104Z" fill="#fff" opacity=".22" />
        <path d="M58 168c12-9 24-12 42-12s30 3 42 12c-24 5-60 5-84 0Z" fill="#000" opacity=".12" />
        <rect x="63" y="82" width="74" height="60" rx="7" fill="#fff8f4" />
        <Label name={item.nameMl} y={112} width={74} />
      </>
    ),
    Container: (
      <>
        {solid('M42 82h116l-11 80c-1 8-21 14-47 14s-46-6-47-14Z', '#f6eef0')}
        {solid('M45.500 104c12 8 32 11 54.500 11s42-3 54.500-11l-6.500 47c-10 7-28 10-48 10s-38-3-48-10Z', colour)}
        <ellipse cx="100" cy="135" rx="38" ry="17" fill="#fff8f4" />
        <Label name={item.nameMl} y={135} width={70} />
        {solid('M36 72v8c0 10 28 18 64 18s64-8 64-18v-8Z', '#f3e9ec')}
        <ellipse cx="100" cy="71" rx="64" ry="18" fill="#fffafb" />
        <ellipse cx="100" cy="72" rx="53" ry="13.500" fill={fill('lid')} />
      </>
    ),
    Jar: (
      <>
        {solid('M62 60c-10 7-15 14-15 26v72c0 11 20 18 53 18s53-7 53-18V86c0-12-5-19-15-26Z', colour)}
        <path d="M62 62c-7 6-10 13-10 24v68c0 5 2 8 6 11V84c0-10 2-15 8-20Z" fill="#fff" opacity=".38" />
        {solid('M47 94c0 8 21 14 53 14s53-6 53-14v46c0 8-21 14-53 14s-53-6-53-14Z', '#fff8f4')}
        <Label name={item.nameMl} y={131} width={92} />
        {solid('M56 36v19c0 7 19 13 44 13s44-6 44-13V36Z', '#cf9a3a')}
        <ellipse cx="100" cy="36" rx="44" ry="12" fill="#e9bd66" />
        <ellipse cx="100" cy="36.500" rx="37" ry="9" fill={fill('lid')} opacity=".5" />
      </>
    ),
    Cup: (
      <>
        {solid('M52 66h96l-13 98c-1 7-16 12-35 12s-34-5-35-12Z', '#fff5f0')}
        {solid('M56.300 98c10 6 25 8 43.700 8s33.700-2 43.700-8l-5.500 42c-9 5-22 7-38.200 7s-29.200-2-38.200-7Z', colour)}
        <ellipse cx="100" cy="126" rx="32" ry="13" fill="#fff8f4" />
        <Label name={item.nameMl} y={126} width={62} />
        <ellipse cx="100" cy="66" rx="50" ry="14" fill="#fffafb" />
        <ellipse cx="100" cy="67" rx="44" ry="10.500" fill="#e9b765" />
        <ellipse cx="92" cy="65" rx="26" ry="5" fill="#f6d79a" opacity=".8" />
      </>
    ),
  }

  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}round`}>
          <stop offset="0" stopColor="#2b1024" stopOpacity=".42" />
          <stop offset=".14" stopColor="#2b1024" stopOpacity=".1" />
          <stop offset=".3" stopColor="#fff" stopOpacity=".42" />
          <stop offset=".46" stopColor="#fff" stopOpacity="0" />
          <stop offset=".74" stopColor="#2b1024" stopOpacity=".08" />
          <stop offset="1" stopColor="#2b1024" stopOpacity=".46" />
        </linearGradient>
        <linearGradient id={`${id}pouch`} x2="1" y2=".35">
          <stop offset="0" stopColor="#fff" stopOpacity=".3" />
          <stop offset=".35" stopColor="#fff" stopOpacity=".04" />
          <stop offset=".7" stopColor="#2b1024" stopOpacity=".04" />
          <stop offset="1" stopColor="#2b1024" stopOpacity=".36" />
        </linearGradient>
        <linearGradient id={`${id}lid`} x2="1" y2="1">
          <stop offset="0" stopColor="#cbbfc5" />
          <stop offset="1" stopColor="#fbf8f9" />
        </linearGradient>
        <radialGradient id={`${id}shadow`}>
          <stop offset="0" stopColor="#2b1024" stopOpacity=".42" />
          <stop offset="1" stopColor="#2b1024" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="106" cy="175" rx="74" ry="13" fill={fill('shadow')} />
      {packs[item.unit] ?? packs.Packet}
    </svg>
  )
}
