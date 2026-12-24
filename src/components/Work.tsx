const projects = [
  {
    title: "RescueApp",
    subtitle: "Emergency Vehicle Assistance Platform",
    collaboration: "Teamwork",
    techStack: "Java, Spring Boot, PHP, Google Maps API, WebSocket, SQL",
    highlights: [
      "Developed a platform for roadside emergency assistance.",
      "Integrated Google Maps to locate nearby mechanics.",
      "Implemented authentication and real-time repair requests.",
    ],
    videoId: "LOz92Hg8-GU",
    repository: "https://github.com/ngtdungdev/Rescue",
  },
  {
    title: "Food App",
    repository: "https://github.com/ngtdungdev/food_app",
  },
  {
    title: "PrimeHealth App",
    repository: "https://github.com/ngtdungdev/primehealth_app",
  },
  {
    title: "Instar Frontend (Android)",
    repository: "https://github.com/ngtdungdev/instar-frontend-android",
  },
  {
    title: "QR Generator",
    repository: "https://github.com/ngtdungdev/qr-generator",
  },
];

const Work = () => (
  <section id="projects" className="section" aria-labelledby="projects-title">
    <div className="container">
      <h2
        id="projects-title"
        className="mb-8 text-center font-mono text-3xl font-bold text-sky-400 underline underline-offset-4 reveal-up"
      >
        Projects
      </h2>
      <div className="relative space-y-5 pl-8 sm:pl-10">
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-[11px] top-3 w-px bg-sky-400/70"
        />
        {projects.map(
          ({
            title,
            repository,
            subtitle,
            collaboration,
            techStack,
            highlights,
            videoId,
          }) => (
          <article
            key={title}
            className="relative rounded-xl bg-zinc-800/70 p-3 ring-1 ring-inset ring-zinc-50/10 reveal-up sm:p-4"
          >
            <div
              aria-hidden="true"
              className="absolute -left-[33px] top-2 z-10 grid size-6 place-items-center rounded-full bg-zinc-50 sm:-left-[41px]"
            >
              <span className="size-3 rounded-full bg-sky-400" />
            </div>
            <div className="grid gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
              {videoId ? (
                <div className="aspect-video overflow-hidden rounded-md bg-zinc-900">
                  <iframe
                    className="h-full w-full"
                    src={`https://www.youtube-nocookie.com/embed/${videoId}`}
                    title={`${title} demo video`}
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
              ) : (
                <div
                  className="grid aspect-video place-items-center rounded-md bg-zinc-700/70 text-center"
                  aria-label={`${title} video preview placeholder`}
                >
                  <div className="font-mono text-sm text-zinc-400">
                    <span
                      aria-hidden="true"
                      className="material-symbols-rounded mb-2 block text-3xl text-sky-400"
                    >
                      play_circle
                    </span>
                    Video preview will be added later
                  </div>
                </div>
              )}
              <div className="flex flex-col items-start gap-3 py-1">
                <h3 className="font-mono text-lg font-bold text-zinc-100">
                  {title}
                </h3>
                {(subtitle || collaboration) && (
                  <p className="font-mono text-sm text-sky-400">
                    {subtitle}
                    {subtitle && collaboration && " | "}
                    {collaboration}
                  </p>
                )}
                {techStack && (
                  <p className="font-mono text-xs leading-relaxed text-zinc-400">
                    Tech Stack: {techStack}
                  </p>
                )}
                {highlights && (
                  <ul className="list-disc space-y-1 pl-5 font-mono text-xs leading-relaxed text-zinc-300">
                    {highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                )}
                {repository && (
                  <a
                    href={repository}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-auto rounded-full border border-sky-400 px-4 py-1.5 font-mono text-sm text-sky-400 transition-colors hover:bg-sky-400 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
                  >
                    Source
                  </a>
                )}
              </div>
            </div>
          </article>
          ),
        )}
      </div>
    </div>
  </section>
);

export default Work;
