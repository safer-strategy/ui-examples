const services = [
  {
    title: 'Brand Strategy',
    description: 'We define who you are, what you stand for, and how you connect with your audience.',
    image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&q=80',
  },
  {
    title: 'Visual Identity',
    description: 'Logos, color systems, typography, and design language that makes you unmistakable.',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&q=80',
  },
  {
    title: 'Digital Products',
    description: 'Websites, apps, and platforms that deliver exceptional user experiences.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80',
  },
  {
    title: 'Content Creation',
    description: 'Photography, video, and motion graphics that tell your story.',
    image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=600&q=80',
  },
];

export function Features() {
  return (
    <section className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="max-w-2xl">
          <h2 className="text-base font-semibold uppercase tracking-widest text-muted-foreground">
            What we do
          </h2>
          <p className="font-heading mt-4 text-4xl font-black tracking-tight text-foreground sm:text-5xl">
            Services that
            <br />
            drive results
          </p>
        </div>

        {/* Services grid */}
        <div className="mt-16 grid gap-8 sm:grid-cols-2">
          {services.map((service) => (
            <a
              key={service.title}
              href="#"
              className="group relative overflow-hidden rounded-2xl bg-foreground"
            >
              {/* Background image */}
              <div className="aspect-[4/3]">
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-full w-full object-cover opacity-60 transition-all duration-500 group-hover:scale-105 group-hover:opacity-40"
                />
              </div>

              {/* Content overlay */}
              <div className="absolute inset-0 flex flex-col justify-end p-8">
                <h3 className="font-heading text-2xl font-bold text-background">{service.title}</h3>
                <p className="mt-2 text-background/70 opacity-0 translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                  {service.description}
                </p>
                <div className="mt-4 flex items-center text-accent opacity-0 translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                  <span className="text-sm font-semibold">Learn more</span>
                  <svg className="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
                  </svg>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
