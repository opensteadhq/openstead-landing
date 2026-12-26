import { plans } from 'shared-data/plans'

import { CANONICAL_ORIGIN } from './canonical'

export function generatePricingContent(): string {
  const tiers = plans.flatMap((plan) => {
    const price =
      typeof plan.priceMonthly === 'number' ? `$${plan.priceMonthly}/month` : plan.priceMonthly

    return [
      `## ${plan.name} — ${price}`,
      '',
      plan.description,
      '',
      ...plan.features.map((feature) => `- ${Array.isArray(feature) ? feature.join(' — ') : feature}`),
      '',
      ...(plan.footer ? [plan.footer, ''] : []),
    ]
  })

  return ['# Openstead Pricing', '', ...tiers, `[Current pricing](${CANONICAL_ORIGIN}/pricing)`, ''].join('\n')
}
