export function FooterCTA() {
  return (
    <section className="bg-primary">
      <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:flex lg:items-center lg:justify-between lg:px-8">
        <div>
          <h2 className="font-heading text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl">
            Ready to streamline your workflow?
          </h2>
          <p className="mt-4 text-lg leading-8 text-primary-foreground/80">
            Join thousands of teams already shipping faster with Streamline.
          </p>
        </div>
        <div className="mt-10 flex items-center gap-x-6 lg:mt-0 lg:flex-shrink-0">
          <a
            href="#"
            className="rounded-lg bg-background px-6 py-3 text-sm font-semibold text-primary shadow-sm hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background transition-colors"
          >
            Start free trial
          </a>
          <a
            href="#"
            className="text-sm font-semibold leading-6 text-primary-foreground hover:text-primary-foreground/80 transition-colors"
          >
            Schedule a demo <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </div>
    </section>
  );
}
