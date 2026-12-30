'use client'

import SectionContainer from '~/components/Layouts/SectionContainer'
import Panel from '~/components/Panel'
import type { CustomerStoryType } from '~/data/CustomerStories'
import customerStories from '~/data/CustomerStories'
import SectionHeader from 'components/UI/SectionHeader'
import { useTheme } from 'next-themes'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import Link from 'next/link'
import { PropsWithChildren } from 'react'
import { Button, cn } from 'ui'

const CustomersSliderMobile = dynamic(() => import('./CustomersSliderMobile'))
const CutomsersSliderDesktop = dynamic(() => import('./CutomsersSliderDesktop'))

const CustomerStories = () => (
  <div id="customers" className="overflow-hidden pb-16 md:pb-24">
    <SectionContainer className="pb-8! w-full flex gap-4 justify-between flex-col xl:flex-row xl:items-end">
      <SectionHeader
        title="Trusted by the world’s"
        title_alt=" most innovative companies."
        subtitle="Customer Stories"
        paragraph="See how Supabase empowers companies of all sizes to accelerate their growth and streamline their work."
        className="xl:w-1/2"
      />
      <div className="flex gap-2">
        <Button asChild>
          <Link href="/events">View events</Link>
        </Button>
      </div>
    </SectionContainer>
    <CustomersSliderMobile columns={compositionCols} className="md:hidden w-full h-[230px]" />
    <CutomsersSliderDesktop columns={compositionCols} className="hidden md:flex" />
  </div>
)

/**
 * Utils & Components
 */

const getCustomer: (customer: string) => ExtendedCustomerStoryType = (customer) => ({
  ...customerStories.find((story: CustomerStoryType) => customer.includes(story.organization!))!,
})

const compositionCols: CompositionColType[] = [
  {
    type: 'narrow',
    cards: [getCustomer('Quivr'), getCustomer('Tinloof')],
  },
  {
    type: 'narrow',
    cards: [
      {
        logo: '/images/customers/logos/on-light/1password.png',
        logo_inverse: '/images/customers/logos/on-dark/1password.png',
        organization: '1Password',
      },
      getCustomer('Next Door Lending'),
    ],
  },
  {
    type: 'expanded',
    cards: [getCustomer('Maergo')],
  },
  {
    type: 'narrow',
    cards: [
      getCustomer('Shotgun'),
      {
        logo: '/images/customers/logos/on-light/mozilla.png',
        logo_inverse: '/images/customers/logos/on-dark/mozilla.png',
        organization: 'Mozilla',
      },
    ],
  },
  {
    type: 'expanded',
    cards: [getCustomer('Chatbase')],
  },
  {
    type: 'narrow',
    cards: [getCustomer('Mobbin'), getCustomer('HappyTeams')],
  },
  {
    type: 'expanded',
    cards: [getCustomer('Pebblely')],
  },
]

export const CompositionCol: React.FC<CompositionColProps> = ({ column, className }) => {
  return (
    <div className={className}>
      {column.cards.map((customer) =>
        column.type === 'expanded' ? (
          <CustomerCard
            size="expanded"
            key={customer.organization}
            customer={customer}
            className="col-span-12 md:col-span-4 w-full md:w-[450px] h-full pointer-events-none"
          />
        ) : (
          <CustomerCard
            size="narrow"
            key={customer.organization}
            customer={customer}
            className=" pointer-events-none"
          />
        )
      )}
    </div>
  )
}

const CustomerCard: React.FC<CustomerCardProps> = ({
  customer,
  className,
  size,
  children,
  ...rest
}) => {
  const { resolvedTheme } = useTheme()
  const showLogoInverse = customer.logo_inverse && resolvedTheme?.includes('dark')
  const showLogo = !showLogoInverse && customer.logo

  const LogoComponent = ({ logoImage, className }: { logoImage: string; className?: string }) => (
    <div className="relative box-content opacity-50 group-hover:opacity-75 transition-opacity">
      <div className="relative h-[33px] w-auto max-w-[145px]">
        <Image
          src={logoImage}
          alt={customer.title!}
          fill
          priority
          sizes="100%"
          className={cn('object-contain object-left', className)}
        />
      </div>
    </div>
  )

  switch (size) {
    case 'narrow':
      return (
        <Panel
          outerClassName={cn('h-full w-full md:w-[250px] h-full grow', className)}
          innerClassName="flex items-center justify-center"
        >
          <Image
            key={customer.organization}
            src={customer.logo!}
            alt={customer.organization!}
            width={300}
            height={150}
            priority
            className="w-full opacity-50 group-hover/panel:opacity-75 transition-opacity max-w-[140px] filter dark:invert"
          />
        </Panel>
      )
    case 'expanded':
      return (
        <Panel
          outerClassName={cn(
            'relative',
            'w-full h-full',
            'group',
            'cursor-default',
            'overflow-hidden',
            'text-left',
            'transition',
            className
          )}
          innerClassName="h-full p-4 md:p-8 flex flex-col gap-6 justify-between"
          {...rest}
        >

          {showLogoInverse && <LogoComponent logoImage={customer.logo_inverse!} />}
          {showLogo && <LogoComponent logoImage={customer.logo!} />}

          <p className="text-base text-foreground-lighter">{customer.title}</p>
          {children && <span className="text-sm text-foreground-light grow">{children}</span>}
        </Panel>
      )
  }
}

/** Types */

type ColSize = 'narrow' | 'expanded'
type ExtendedCustomerStoryType = Partial<CustomerStoryType>

export type CompositionColType = {
  type: ColSize
  cards: ExtendedCustomerStoryType[]
}

interface CompositionColProps {
  column: CompositionColType
  className?: string
}

interface CustomerCardProps extends PropsWithChildren {
  customer: ExtendedCustomerStoryType
  className?: string
  size?: ColSize
}

export default CustomerStories
