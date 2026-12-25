'use client'

import { domAnimation, LazyMotion, m } from 'motion/react'
import { type ComponentPropsWithoutRef } from 'react'

const DocsCoverLogo = ({ className, ...props }: ComponentPropsWithoutRef<'div'>) => (
  <div className={className} {...props}>
    <LazyMotion features={domAnimation}>
      <m.svg
        viewBox="0 0 32 32"
        width="100%"
        fill="currentColor"
        className="text-foreground"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        aria-hidden="true"
      >
        <path d="M25 3H11a8 8 0 0 0-8 8v10a8 8 0 0 0 8 8h14v-6H11a2 2 0 0 1-2-2V11a2 2 0 0 1 2-2h14V3Z" />
        <path d="M23 13h6v6h-6z" />
      </m.svg>
    </LazyMotion>
  </div>
)

export default DocsCoverLogo
