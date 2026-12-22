import type { ReactNode, Ref } from 'react'

interface Props {
  title: string
  children?: ReactNode
  headingRef?: Ref<HTMLHeadingElement>
}

/** The tinted heading band of an inner page. It runs up behind the site header. */
export function PageIntro({ title, children, headingRef }: Props) {
  return (
    <div className="column relative -mt-20 overflow-clip rounded-b-[2rem] bg-blush pt-26 pb-9 sm:pt-30 sm:pb-12">
      <div aria-hidden="true" className="absolute top-0 right-0 h-[130%] w-2/5 rounded-tl-[100%] bg-petal/50" />
      <div aria-hidden="true" className="absolute top-1/3 right-0 h-[130%] w-1/4 rounded-tl-[100%] bg-petal" />
      <div className="relative">
        <h1 ref={headingRef} tabIndex={-1} className="text-4xl outline-none sm:text-5xl">
          {title}
        </h1>
        {children && <div className="mt-3 max-w-[60ch] text-lg text-soft">{children}</div>}
      </div>
    </div>
  )
}
