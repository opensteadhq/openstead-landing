import SectionContainer from '@/components/Layouts/SectionContainer'

const providers = [
  { name: 'Microsoft Azure', logo: 'azure', role: 'Cloud infrastructure', width: 32 },
  { name: 'Render', logo: 'render', role: 'Platform services and API hosting', width: 116 },
  { name: 'Cloudflare', logo: 'cloudflare', role: 'DNS, networking and caching', width: 154 },
  { name: 'PostgreSQL', logo: 'postgresql', role: 'Core database engine', width: 32 },
  { name: 'GitHub', logo: 'github', role: 'Source control and development', width: 108 },
  { name: 'Stripe', logo: 'stripe', role: 'Payments and billing', width: 78 },
  { name: 'Instatus', logo: 'instatus', role: 'Monitoring and status pages', width: 116 },
  { name: 'Docker', logo: 'docker', role: 'Containerized services', width: 134 },
  { name: 'Zoho', logo: 'zoho', role: 'Business email', width: 87 },
  { name: 'Deno', logo: 'deno', role: 'Edge Functions runtime', width: 94 },
]

export function LogosGrid() {
  return (
    <>
      <SectionContainer className="py-6!">
        <h2 id="infrastructure-heading" className="text-sm text-foreground-lighter">
          Built on trusted infrastructure
        </h2>
      </SectionContainer>

      <div className="border-y border-border">
        <SectionContainer className="border-x border-border py-10!">
          <ul
            aria-labelledby="infrastructure-heading"
            className="grid grid-cols-2 md:grid-cols-5 gap-y-10 gap-x-6 list-none"
          >
            {providers.map(({ name, logo, role, width }) => (
              <li
                key={logo}
                title={name + ' — ' + role}
                className="flex items-center justify-center h-10 text-foreground-lighter opacity-70"
              >
                <span className="sr-only">{name} — {role}</span>
                <span
                  aria-hidden="true"
                  className="h-8 w-full bg-current mask-contain mask-center mask-no-repeat"
                  style={{ maxWidth: width, maskImage: `url(/images/infrastructure/${logo}.svg)` }}
                />
                {(logo === 'postgresql' || logo === 'azure') && (
                  <span
                    aria-hidden="true"
                    className="ml-1.5 text-base lg:text-lg font-semibold tracking-tight"
                  >
                    {logo === 'azure' ? 'Azure' : name}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </SectionContainer>
      </div>
    </>
  )
}
