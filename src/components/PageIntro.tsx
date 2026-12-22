import type { ReactNode, Ref } from 'react'

interface Props {
  title: string
  children?: ReactNode
  headingRef?: Ref<HTMLHeadingElement>
}

export function PageIntro({ title, children, headingRef }: Props) {
  return (
    <div className="column pt-6 sm:pt-10">
      <h1 ref={headingRef} tabIndex={-1} className="text-4xl outline-none sm:text-5xl">
        {title}
      </h1>
      {children && <div className="mt-3 max-w-[60ch] text-lg text-soft">{children}</div>}
    </div>
  )
}
