const tiers = [
  {
    name: 'Starter',
    price: '$0',
    description: 'Perfect for side projects and small teams getting started.',
    features: ['Up to 3 team members', '5 active projects', 'Basic integrations', 'Community support'],
    cta: 'Get started',
    featured: false,
  },
  {
    name: 'Pro',
    price: '$29',
    description: 'For growing teams that need more power and flexibility.',
    features: [
      'Unlimited team members',
      'Unlimited projects',
      'Advanced integrations',
      'Priority support',
      'Custom workflows',
      'Analytics dashboard',
    ],
    cta: 'Start free trial',
    featured: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'For organizations with advanced security and compliance needs.',
    features: [
      'Everything in Pro',
      'SSO & SAML',
      'Audit logs',
      'Dedicated account manager',
      '99.99% SLA',
      'Custom contracts',
    ],
    cta: 'Contact sales',
    featured: false,
  },
];

export function Pricing() {
  return (
    <section className="bg-muted py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-base font-semibold leading-7 text-primary">Pricing</h2>
          <p className="font-heading mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Simple, transparent pricing
          </p>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Start free and scale as you grow. No hidden fees, no surprises.
          </p>
        </div>

        {/* Pricing cards */}
        <div className="mx-auto mt-16 grid max-w-lg grid-cols-1 gap-8 lg:max-w-none lg:grid-cols-3">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`flex flex-col rounded-3xl p-8 ring-1 ${
                tier.featured
                  ? 'bg-primary ring-primary'
                  : 'bg-card ring-border'
              }`}
            >
              <h3
                className={`font-heading text-lg font-semibold leading-8 ${
                  tier.featured ? 'text-primary-foreground' : 'text-foreground'
                }`}
              >
                {tier.name}
              </h3>
              <p
                className={`mt-4 text-sm leading-6 ${
                  tier.featured ? 'text-primary-foreground/80' : 'text-muted-foreground'
                }`}
              >
                {tier.description}
              </p>
              <p className="mt-6 flex items-baseline gap-x-1">
                <span
                  className={`font-heading text-4xl font-bold tracking-tight ${
                    tier.featured ? 'text-primary-foreground' : 'text-foreground'
                  }`}
                >
                  {tier.price}
                </span>
                {tier.price !== 'Custom' && (
                  <span
                    className={`text-sm font-semibold leading-6 ${
                      tier.featured ? 'text-primary-foreground/80' : 'text-muted-foreground'
                    }`}
                  >
                    /month
                  </span>
                )}
              </p>
              <ul
                className={`mt-8 space-y-3 text-sm leading-6 ${
                  tier.featured ? 'text-primary-foreground/80' : 'text-muted-foreground'
                }`}
              >
                {tier.features.map((feature) => (
                  <li key={feature} className="flex gap-x-3">
                    <svg
                      className={`h-6 w-5 flex-none ${
                        tier.featured ? 'text-primary-foreground' : 'text-primary'
                      }`}
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href="#"
                className={`mt-8 block rounded-lg px-3.5 py-2.5 text-center text-sm font-semibold shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 transition-colors ${
                  tier.featured
                    ? 'bg-background text-primary hover:bg-muted focus-visible:outline-background'
                    : 'bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:outline-ring'
                }`}
              >
                {tier.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
