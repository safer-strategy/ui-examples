export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background">
      {/* Gradient background accent */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />

      <div className="relative mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          {/* Badge */}
          <div className="mb-8 flex justify-center">
            <span className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary ring-1 ring-inset ring-primary/20">
              Now in public beta
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-heading text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
            Ship faster with
            <span className="text-primary"> Streamline</span>
          </h1>

          {/* Subheading */}
          <p className="mt-6 font-body text-lg leading-8 text-muted-foreground">
            The modern project management platform that helps teams move from idea to shipped product in record time.
            Designed for developers who value simplicity.
          </p>

          {/* CTAs */}
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <a
              href="#"
              className="rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring transition-colors"
            >
              Start free trial
            </a>
            <a
              href="#"
              className="text-sm font-semibold leading-6 text-foreground hover:text-primary transition-colors"
            >
              Live demo <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-primary/20 opacity-50 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-accent/20 opacity-50 blur-3xl" />
      </div>
    </section>
  );
}
