export function Hero() {
  return (
    <section className="relative bg-foreground overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.15'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-32 sm:py-48 lg:px-8 lg:py-56">
        <div className="max-w-3xl">
          {/* Overline */}
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">
            Award-winning creative agency
          </p>

          {/* Headline */}
          <h1 className="font-heading mt-6 text-5xl font-black tracking-tight text-background sm:text-7xl lg:text-8xl">
            We build
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary">
              bold brands
            </span>
          </h1>

          {/* Description */}
          <p className="mt-8 text-xl leading-8 text-background/70 max-w-2xl">
            Vanguard is a full-service creative agency helping ambitious companies
            make their mark. Strategy, design, and development that moves the needle.
          </p>

          {/* CTAs */}
          <div className="mt-12 flex flex-wrap items-center gap-6">
            <a
              href="#"
              className="inline-flex items-center rounded-full bg-background px-8 py-4 text-base font-bold text-foreground shadow-lg hover:bg-muted transition-colors"
            >
              Start a project
              <svg className="ml-2 h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
              </svg>
            </a>
            <a
              href="#"
              className="text-base font-semibold text-background hover:text-accent transition-colors"
            >
              View our work
            </a>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 gap-8 sm:grid-cols-4">
          {[
            { value: '150+', label: 'Projects delivered' },
            { value: '12', label: 'Years in business' },
            { value: '98%', label: 'Client satisfaction' },
            { value: '24', label: 'Awards won' },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-heading text-4xl font-black text-background">{stat.value}</p>
              <p className="mt-1 text-sm text-background/60">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Decorative gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
    </section>
  );
}
