import { Source_Code_Pro } from 'next/font/google'

export const sourceCodePro = Source_Code_Pro({
  variable: '--font-source-code-pro',
  display: 'swap',
  fallback: ['Source Code Pro', 'Office Code Pro', 'Menlo', 'monospace'],
  subsets: ['latin'],
})
