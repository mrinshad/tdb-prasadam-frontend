import type { ReactNode } from 'react'
import { prasadamImages } from '../../assets/images'

const brass = '#d9a83a'
const brassDark = '#a8761a'
const brown = '#7a4420'
const brownLight = '#a8683a'
const cream = '#f7ecd0'
const red = '#96311c'

/** A wide, shallow uruli with ring handles, filled with payasam. */
const vessel = (filling: string): ReactNode => (
  <>
    <circle cx="8" cy="38" r="4" fill="none" stroke={brassDark} strokeWidth="2.500" />
    <circle cx="64" cy="38" r="4" fill="none" stroke={brassDark} strokeWidth="2.500" />
    <path d="M9 34h54c0 12-9 20-27 20S9 46 9 34Z" fill={brass} />
    <path d="M15 42c4 6 11 8.500 20 8.500" fill="none" stroke={cream} strokeWidth="2" strokeLinecap="round" />
    <ellipse cx="36" cy="33" rx="29" ry="8" fill={brassDark} />
    <ellipse cx="36" cy="32.500" rx="24" ry="5.500" fill={filling} />
  </>
)

const balls = (fill: string, shade: string): ReactNode =>
  [
    [25, 43],
    [47, 43],
    [36, 28],
  ].map(([cx, cy]) => (
    <g key={cx}>
      <circle cx={cx} cy={cy} r="11.500" fill={shade} />
      <circle cx={cx - 1} cy={cy - 1.500} r="10" fill={fill} />
    </g>
  ))

const pictures: Record<string, ReactNode> = {
  Aravana: (
    <>
      <path d="M19 20h34v32c0 3-8 5-17 5s-17-2-17-5Z" fill={red} />
      <path d="M19 29c5 2 29 2 34 0v14c-5 2-29 2-34 0Z" fill={cream} />
      <path d="M36 32c2 2.500 2.500 3.500 2.500 5a2.500 2.500 0 0 1-5 0c0-1.500.5-2.500 2.500-5Z" fill={brassDark} />
      <ellipse cx="36" cy="20" rx="17" ry="5" fill={brass} />
      <ellipse cx="36" cy="20" rx="12.500" ry="3" fill={brassDark} />
    </>
  ),
  Appam: (
    <>
      <ellipse cx="36" cy="47" rx="21" ry="8" fill={brown} />
      <ellipse cx="36" cy="41" rx="21" ry="8" fill={brownLight} />
      <ellipse cx="36" cy="36" rx="21" ry="8" fill={brown} />
      <ellipse cx="36" cy="31" rx="21" ry="8" fill={brownLight} />
      <ellipse cx="36" cy="30" rx="13" ry="4" fill="#c08650" />
    </>
  ),
  Unniyappam: balls(brownLight, brown),
  Laddu: balls('#e9a92f', '#b8781a'),
  Modakam: [24, 48, 36].map((x, index) => (
    <path
      key={x}
      transform={`translate(${x} ${index === 2 ? 40 : 34})`}
      d="M0-17c2 6 12 10 12 19 0 6-5 9-12 9s-12-3-12-9c0-9 10-13 12-19Z"
      fill={index === 2 ? cream : '#e8d6ac'}
      stroke={brassDark}
      strokeWidth="1.500"
    />
  )),
  Palpayasam: vessel('#fbe6df'),
  Neypayasam: vessel('#8a4a1f'),
  'Sharkara Payasam': vessel('#5e2f16'),
  Panchamritham: (
    <>
      <path d="M22 24h28c4 4 5 8 5 14 0 13-6 18-19 18s-19-5-19-18c0-6 1-10 5-14Z" fill="#c9772a" />
      <path d="M17.500 34h37c.5 4 .4 8-.7 12H18.200c-1.100-4-1.200-8-.7-12Z" fill={cream} />
      <path d="M21 16h30v8H21z" fill={brassDark} />
    </>
  ),
  Ada: (
    <>
      <path d="M10 42 30 22l32 8-18 24Z" fill="#3f7a45" />
      <path d="m30 22 5 30M46 26l-7 27" stroke="#24552f" strokeWidth="1.500" />
      <path d="m22 30 33 8.500" stroke={cream} strokeWidth="2.500" />
    </>
  ),
  'Aval Nivedyam': (
    <>
      <path d="M14 46c4-14 12-22 22-22s18 8 22 22Z" fill="#d8b98a" />
      <path d="m26 36 5-2m4-5 5 2m3 6 5 1m-20 5 6-1m8 0 5 1" stroke={brown} strokeWidth="2" strokeLinecap="round" />
      <path d="M10 46h52c-3 7-12 10-26 10s-23-3-26-10Z" fill={brass} />
    </>
  ),
  Thrimadhuram: (
    <>
      <path d="M16 34h40c0 13-7 21-20 21S16 47 16 34Z" fill={brass} />
      <ellipse cx="36" cy="34" rx="20" ry="6" fill={cream} />
      <circle cx="29" cy="32" r="5" fill="#f0d98c" />
      <circle cx="40" cy="31" r="5" fill="#f0d98c" />
      <path d="m44 34 4-2m-13 5h4" stroke={red} strokeWidth="3" strokeLinecap="round" />
    </>
  ),
}

/** Backgrounds for the drawings, so neighbouring items look different. */
const grounds = ['#f6dfae', '#efd3c0', '#dfe3c4', '#f3e3cf']

/**
 * A photo if one is set in assets/images.ts, otherwise an original drawing on
 * a banana leaf. Decorative: the name is always beside it.
 */
export function ItemPicture({ name, className = '' }: { name: string; className?: string }) {
  const photo = prasadamImages[name]
  if (photo) return <img src={photo} alt="" className={`object-cover ${className}`} />
  const ground = grounds[Object.keys(pictures).indexOf(name) % grounds.length] ?? grounds[0]
  return (
    <svg viewBox="-9 -8 90 90" className={className} style={{ background: ground }} aria-hidden="true">
      <ellipse cx="36" cy="68" rx="34" ry="4" fill="#2b151c" opacity=".12" />
      <path d="M3 50C8 32 22 60 36 56s30-22 33-6C66 64 50 70 34 69 18 68 6 63 3 50Z" fill="#6f9a55" />
      <path d="M5 54c18 9 44 9 62-3" fill="none" stroke="#4e7a3d" strokeWidth="1.500" />
      {pictures[name] ?? vessel(cream)}
    </svg>
  )
}
