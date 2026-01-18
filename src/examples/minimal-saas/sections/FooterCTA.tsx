export function FooterCTA() {
  return (
    <section className="bg-indigo-600">
      <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:flex lg:items-center lg:justify-between lg:px-8">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to streamline your workflow?
          </h2>
          <p className="mt-4 text-lg leading-8 text-indigo-100">
            Join thousands of teams already shipping faster with Streamline.
          </p>
        </div>
        <div className="mt-10 flex items-center gap-x-6 lg:mt-0 lg:flex-shrink-0">
          <a
            href="#"
            className="rounded-lg bg-white px-6 py-3 text-sm font-semibold text-indigo-600 shadow-sm hover:bg-indigo-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-colors"
          >
            Start free trial
          </a>
          <a
            href="#"
            className="text-sm font-semibold leading-6 text-white hover:text-indigo-100 transition-colors"
          >
            Schedule a demo <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </div>
    </section>
  );
}
