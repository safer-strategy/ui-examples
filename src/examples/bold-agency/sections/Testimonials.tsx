const testimonials = [
  {
    quote: "Vanguard transformed our brand from forgettable to unforgettable. The results speak for themselves - 40% increase in brand recognition.",
    author: "Sarah Chen",
    role: "CEO, TechFlow",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&q=80&fit=crop",
  },
  {
    quote: "Working with Vanguard was a game-changer. They didn't just design a website, they crafted an experience that converts.",
    author: "Marcus Johnson",
    role: "Founder, Elevate Studios",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&q=80&fit=crop",
  },
  {
    quote: "The team at Vanguard understood our vision from day one. Professional, creative, and delivered ahead of schedule.",
    author: "Emma Rodriguez",
    role: "Marketing Director, Apex Ventures",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&q=80&fit=crop",
  },
];

export function Testimonials() {
  return (
    <section className="bg-muted py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="max-w-2xl">
          <h2 className="text-base font-semibold uppercase tracking-widest text-muted-foreground">
            Client stories
          </h2>
          <p className="font-heading mt-4 text-4xl font-black tracking-tight text-foreground sm:text-5xl">
            Words from those
            <br />
            we've worked with
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.author}
              className="flex flex-col rounded-2xl bg-card p-8 shadow-sm ring-1 ring-border"
            >
              {/* Quote */}
              <blockquote className="flex-1">
                <svg className="h-8 w-8 text-accent" fill="currentColor" viewBox="0 0 32 32">
                  <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
                </svg>
                <p className="mt-4 text-lg leading-relaxed text-card-foreground/80">
                  {testimonial.quote}
                </p>
              </blockquote>

              {/* Author */}
              <div className="mt-8 flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.author}
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-bold text-card-foreground">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Client logos */}
        <div className="mt-20">
          <p className="text-center text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            Trusted by industry leaders
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-8">
            {['TechFlow', 'Elevate', 'Apex', 'Momentum', 'Quantum', 'Stellar'].map((company) => (
              <span
                key={company}
                className="font-heading text-2xl font-black text-muted-foreground/50"
              >
                {company}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
