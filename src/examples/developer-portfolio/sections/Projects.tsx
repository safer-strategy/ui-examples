const projects = [
  {
    title: 'Taskflow',
    description: 'A modern project management app with real-time collaboration, kanban boards, and sprint planning.',
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=600&q=80',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Socket.io'],
    link: '#',
    github: '#',
  },
  {
    title: 'PayStream',
    description: 'Payment processing dashboard with analytics, invoicing, and subscription management.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80',
    tags: ['Next.js', 'Stripe', 'Prisma', 'Tailwind'],
    link: '#',
    github: '#',
  },
  {
    title: 'CloudDeploy',
    description: 'Infrastructure deployment tool for AWS with one-click provisioning and monitoring.',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&q=80',
    tags: ['TypeScript', 'AWS CDK', 'Docker', 'Terraform'],
    link: '#',
    github: '#',
  },
  {
    title: 'DevMetrics',
    description: 'Analytics platform for development teams tracking velocity, code quality, and deployment frequency.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80',
    tags: ['Vue.js', 'GraphQL', 'ClickHouse', 'Redis'],
    link: '#',
    github: '#',
  },
];

export function Projects() {
  return (
    <section className="bg-muted py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-base font-semibold leading-7 text-primary">
            Portfolio
          </h2>
          <p className="font-heading mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Featured Projects
          </p>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            A selection of projects I've worked on, from side projects to client work.
          </p>
        </div>

        {/* Projects grid */}
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 lg:max-w-none lg:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group relative flex flex-col overflow-hidden rounded-2xl bg-card shadow-sm ring-1 ring-border transition-all hover:shadow-lg"
            >
              {/* Project image */}
              <div className="aspect-[16/9] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-heading text-xl font-semibold text-card-foreground">
                  {project.title}
                </h3>
                <p className="mt-2 flex-1 text-muted-foreground">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="mt-6 flex items-center gap-4">
                  <a
                    href={project.link}
                    className="text-sm font-semibold text-card-foreground hover:text-primary transition-colors"
                  >
                    View project <span aria-hidden="true">&rarr;</span>
                  </a>
                  <a
                    href={project.github}
                    className="text-sm font-medium text-muted-foreground hover:text-card-foreground transition-colors"
                  >
                    <span className="flex items-center gap-1">
                      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                        <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                      </svg>
                      Source
                    </span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* View all link */}
        <div className="mt-12 text-center">
          <a
            href="#"
            className="text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
          >
            View all projects <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </div>
    </section>
  );
}
