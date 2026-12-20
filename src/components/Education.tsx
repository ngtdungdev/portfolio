const highlights = [
    'Acquired a strong understanding of data structures, algorithms, databases, and OOP.',
    'Developed problem-solving and critical thinking skills through hands-on coursework.',
    'Designed and implemented full-stack web and mobile applications.',
    'Utilized Git and GitHub for version control and collaborative development.',
];

const Education = () => {
    return (
        <section id="education" className="section" aria-labelledby="education-title">
            <div className="container">
                <h2
                    id="education-title"
                    className="mb-8 text-center font-mono text-3xl font-bold text-sky-400 underline underline-offset-4 reveal-up"
                >
                    Education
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
                                    Software Engineering
                                </h3>
                                <p className="mt-1 font-semibold text-sky-400">
                                    Saigon University
                                </p>
                                <p className="mt-1 text-sm font-semibold text-zinc-400">
                                    Ho Chi Minh City, Vietnam
                                </p>
                                <p className="mt-1 font-semibold text-sky-400">
                                    09/2021 - 03/2026
                                </p>
                            </div>
                            <img
                                src="/images/logo-sgu.png"
                                width={96}
                                height={96}
                                alt="Saigon University logo"
                                className="size-16 shrink-0 object-contain sm:size-24"
                            />
                        </div>
                        <ul className="mt-4 space-y-3 font-mono text-sm leading-relaxed text-zinc-300 sm:text-base">
                            {highlights.map((highlight) => (
                                <li
                                    key={highlight}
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
                                    <span>{highlight}</span>
                                </li>
                            ))}
                        </ul>
                    </article>
                </div>
            </div>
        </section>
    );
};

export default Education;
