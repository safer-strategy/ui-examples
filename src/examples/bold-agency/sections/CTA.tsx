export function CTA() {
  return (
    <section className="bg-foreground py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          {/* Headline */}
          <h2 className="font-heading text-4xl font-black tracking-tight text-background sm:text-6xl">
            Ready to make
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary">
              your mark?
            </span>
          </h2>

          {/* Description */}
          <p className="mt-6 text-xl leading-8 text-background/70">
            Let's talk about how we can help transform your brand and drive real results.
            No pitch decks, just a conversation.
          </p>

          {/* CTAs */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6">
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
              href="mailto:hello@vanguard.agency"
              className="text-base font-semibold text-background hover:text-accent transition-colors"
            >
              hello@vanguard.agency
            </a>
          </div>

          {/* Contact info */}
          <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-background/60">
            <div className="flex items-center gap-2">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
              </svg>
              <span>New York, NY</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
              </svg>
              <span>+1 (555) 123-4567</span>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative gradient line */}
      <div className="mt-24 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
    </section>
  );
}
