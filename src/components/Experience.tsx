const responsibilities = [
    'Built a full-stack Asset Management System using React, ASP.NET Core, and SQL Server.',
    'Worked in an Agile Scrum team, joining sprint planning, daily stand-ups, reviews, and retrospectives.',
    'Used Azure DevOps to manage tasks, source code, and pull requests.',
    'Implemented features across both frontend and backend, including authentication, CRUD operations, and REST APIs.',
    'Set up unit tests and CI/CD pipelines to improve code quality and deployment.',
];

const Experience = () => {
    return (
        <section id="experience" className="section" aria-labelledby="experience-title">
            <div className="container">
                <h2
                    id="experience-title"
                    className="mb-8 text-center font-mono text-3xl font-bold text-sky-400 underline underline-offset-4 reveal-up"
                >
                    Experience
                </h2>
                <div className="relative pl-11">
                    <div
                        aria-hidden="true"
                        className="absolute left-[11px] top-3 bottom-0 w-px bg-sky-400/70"
                    />
                    <div
                        aria-hidden="true"
                        className="absolute left-0 top-2 z-10 grid size-6 place-items-center rounded-full bg-zinc-50"
                    >
                        <span className="size-3 rounded-full bg-sky-400" />
                    </div>
                    <article className="rounded-2xl bg-zinc-800/70 p-5 ring-1 ring-inset ring-zinc-50/10 reveal-up md:p-8">
                        <div className="flex items-start justify-between gap-5">
                            <div className="min-w-0 font-mono">
                                <h3 className="text-lg font-bold leading-snug text-zinc-50 sm:text-xl">
                                    Software Engineer (Rookie To Engineer)
                                </h3>
                                <p className="mt-1 font-semibold text-sky-400">
                                    NashTech Vietnam Company Limited
                                </p>
                                <p className="mt-1 text-sm font-semibold text-zinc-400">
                                    Ho Chi Minh City, Vietnam
                                </p>
                                <p className="mt-1 font-semibold text-sky-400">
                                    04/2026 - Present
                                </p>
                            </div>
                            <div
                                aria-label="NashTech"
                                className="grid size-16 shrink-0 place-items-center border-2 border-sky-400 px-1 font-mono text-sm font-bold leading-tight text-sky-400 sm:size-24 sm:border-4 sm:text-lg"
                            >
                                <span>Nash<br />Tech.</span>
                            </div>
                        </div>
                        <ul className="mt-4 space-y-3 font-mono text-sm leading-relaxed text-zinc-300 sm:text-base">
                            {responsibilities.map((responsibility) => (
                                <li
                                    key={responsibility}
                                    className="grid grid-cols-[16px_1fr] items-start gap-x-3"
                                >
                                    <svg
                                        aria-hidden="true"
                                        className="mt-1 h-4 w-4 text-sky-400"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                    >
                                        <path
                                            d="M4 12h15m-6-6 6 6-6 6"
                                            stroke="currentColor"
                                            strokeWidth="2.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                    <span>{responsibility}</span>
                                </li>
                            ))}
                        </ul>
                    </article>
                </div>
            </div>
        </section>
    );
};

export default Experience;
