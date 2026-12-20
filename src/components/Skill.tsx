import {useState} from "react";

const skillsAssetUrl = (file: string) =>
    `https://zs02s7gizl0we3kb.public.blob.vercel-storage.com/assets/skills/${file}`;

const skillCategories = [
    {
        id: 'languages',
        label: 'Languages',
        skills: [
            {name: 'Java', icon: skillsAssetUrl('java.svg')},
            {name: 'Kotlin', icon: skillsAssetUrl('kotlin.svg')},
            {name: 'C#', icon: skillsAssetUrl('c_sharp.svg')},
            {name: 'Python', icon: skillsAssetUrl('python.svg')},
            {name: 'Dart', icon: skillsAssetUrl('dart.svg')},
            {name: 'TypeScript', icon: skillsAssetUrl('typescript.svg')},
            {name: 'JavaScript', icon: skillsAssetUrl('javascript.svg')},
            {name: 'HTML5', icon: skillsAssetUrl('html5.svg')},
            {name: 'CSS3', icon: skillsAssetUrl('css3.svg')},
            {name: 'C++', icon: skillsAssetUrl('c_plus_plus.svg')},
            {name: 'C', icon: skillsAssetUrl('c.svg')},
        ],
    },
    {
        id: 'frontend',
        label: 'Frontend',
        skills: [
            {name: 'React', icon: skillsAssetUrl('react.svg')},
            {name: 'Next.js', icon: skillsAssetUrl('nextjs.svg')},
            {name: 'Flutter', icon: skillsAssetUrl('flutter.svg')},
            {name: 'Tailwind CSS', icon: skillsAssetUrl('tailwindcss.svg')},
            {name: 'shadcn/ui', icon: skillsAssetUrl('shadcn_ui.svg')},
            {name: 'TanStack', icon: skillsAssetUrl('tanstack.png')},
            {name: 'Axios', icon: skillsAssetUrl('axios.svg')},
            {name: 'Zod', icon: skillsAssetUrl('zod.svg')},
            {name: 'Redux', icon: skillsAssetUrl('redux.svg')},
            {name: 'Sass', icon: skillsAssetUrl('sass.svg')},
            {name: 'Motion', icon: skillsAssetUrl('motion.svg')},
            {name: 'Bootstrap', icon: skillsAssetUrl('bootstrap.svg')},
            {name: 'Vite', icon: skillsAssetUrl('vite.svg')},
        ],
    },
    {
        id: 'backend',
        label: 'Backend',
        skills: [
            {name: 'Spring', icon: skillsAssetUrl('spring.svg')},
            {name: '.NET Core', icon: skillsAssetUrl('dotnet_core.svg')},
            {name: 'Node.js', icon: skillsAssetUrl('nodejs.svg')},
            {name: 'Express.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg'},
            {name: 'Flask', icon: skillsAssetUrl('flask.svg')},
            {name: 'FastAPI', icon: skillsAssetUrl('fastapi.svg')},
            {name: 'EF Core', icon: skillsAssetUrl('ef_core.svg')},
            {name: 'Hibernate', icon: skillsAssetUrl('hibernate.svg')},
            {name: 'Swagger', icon: skillsAssetUrl('swagger.svg')},
        ],
    },
    {
        id: 'databases',
        label: 'Databases',
        skills: [
            {name: 'PostgreSQL', icon: skillsAssetUrl('postgresql.svg')},
            {name: 'MySQL', icon: skillsAssetUrl('mysql.svg')},
            {name: 'Microsoft SQL Server', icon: skillsAssetUrl('sql_server.svg')},
            {name: 'MongoDB', icon: skillsAssetUrl('mongodb.svg')},
            {name: 'Redis', icon: skillsAssetUrl('redis.svg')},
            {name: 'Firestore', icon: skillsAssetUrl('firestore.svg')},
        ],
    },
    {
        id: 'devops-cloud',
        label: 'DevOps & Cloud',
        skills: [
            {name: 'Docker', icon: skillsAssetUrl('docker.svg')},
            {name: 'Azure DevOps', icon: skillsAssetUrl('azure_devops.svg')},
            {name: 'Google Cloud', icon: skillsAssetUrl('google_cloud.svg')},
            {name: 'Firebase', icon: skillsAssetUrl('firebase.svg')},
            {name: 'Vercel', icon: skillsAssetUrl('vercel.svg')},
            {name: 'Render', icon: skillsAssetUrl('render.svg')},
            {name: 'GitHub Actions', icon: skillsAssetUrl('github_actions.svg')},
        ],
    },
    {
        id: 'ai-ml',
        label: 'AI / ML',
        skills: [
            {name: 'PyTorch', icon: skillsAssetUrl('pytorch.svg')},
            {name: 'OpenCV', icon: skillsAssetUrl('opencv.svg')},
            {name: 'Kaggle', icon: skillsAssetUrl('kaggle.svg')},
        ],
    },
    {
        id: 'developer-tools',
        label: 'Developer Tools',
        skills: [
            {name: 'Git', icon: skillsAssetUrl('git.svg')},
            {name: 'GitHub', icon: skillsAssetUrl('github.svg')},
            {name: 'Postman', icon: skillsAssetUrl('postman.svg')},
            {name: 'Figma', icon: skillsAssetUrl('figma.svg')},
            {name: 'Jira', icon: skillsAssetUrl('jira.svg')},
            {name: 'Trello', icon: skillsAssetUrl('trello.svg')},
        ],
    },
];

const Skill = () => {
    const [selectedSkill, setSelectedSkill] = useState<{
        category: string;
        name: string;
    } | null>(null);

    return (
        <section id="skills" className="section" aria-labelledby="skills-title">
            <div className="container">
                <h2
                    id="skills-title"
                    className="mb-8 text-center font-mono text-3xl font-bold text-emerald-400 underline underline-offset-4 reveal-up"
                >
                    Skills
                </h2>
                <div className="relative pl-11">
                    <div
                        aria-hidden="true"
                        className="absolute left-[11px] top-3 bottom-3 w-px bg-emerald-400/70"
                    />
                    <div className="space-y-3">
                        {skillCategories.map(({id, label, skills}) => (
                            <div key={id} className="relative">
                                <div
                                    aria-hidden="true"
                                    className="absolute left-[-44px] top-2 z-10 grid size-6 place-items-center rounded-full bg-zinc-50"
                                >
                                    <span className="size-3 rounded-full bg-emerald-400" />
                                </div>
                                <article
                                    aria-labelledby={`skill-category-${id}`}
                                    className="rounded-xl bg-zinc-800/70 p-4 ring-1 ring-inset ring-zinc-50/10 reveal-up sm:p-5"
                                >
                                    <h3
                                        id={`skill-category-${id}`}
                                        className="font-mono text-base font-semibold text-zinc-100"
                                    >
                                        {label}
                                    </h3>
                                    <div className="mt-3 flex flex-wrap items-center gap-2 sm:gap-3">
                                        {skills.map(({name, icon}) => {
                                            const isSelected =
                                                selectedSkill?.category === id &&
                                                selectedSkill.name === name;

                                            return (
                                                <div key={name} className="group relative">
                                                    <button
                                                        type="button"
                                                        aria-label={name}
                                                        aria-pressed={isSelected}
                                                        onClick={() =>
                                                            setSelectedSkill(
                                                                isSelected ? null : {category: id, name},
                                                            )
                                                        }
                                                        className={`grid size-14 place-items-center rounded-xl transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 ${
                                                            isSelected
                                                                ? 'scale-105 bg-emerald-400/15 ring-2 ring-emerald-400 shadow-[0_0_16px_rgba(52,211,153,0.28)]'
                                                                : 'bg-zinc-900/20 ring-1 ring-zinc-50/10 hover:scale-105 hover:bg-emerald-400/5 hover:ring-emerald-400/70'
                                                        }`}
                                                    >
                                                        <img
                                                            src={icon}
                                                            alt=""
                                                            width={36}
                                                            height={36}
                                                            loading="lazy"
                                                            className="size-9 object-contain transition-transform duration-200 group-hover:scale-110"
                                                        />
                                                    </button>
                                                    <span
                                                        role="tooltip"
                                                        className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-md border border-zinc-200/10 bg-zinc-50 px-2 py-1 text-xs font-medium text-zinc-900 opacity-0 shadow-lg transition-[opacity,transform] duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100"
                                                    >
                                                        {name}
                                                    </span>
                                                </div>
                                            );
                                        })}
                                    </div>
                                    {selectedSkill?.category === id && (
                                        <p
                                            key={`${id}-${selectedSkill.name}`}
                                            aria-live="polite"
                                            className="skill-name-reveal mt-3 w-fit rounded-lg bg-emerald-400/10 px-3 py-1 text-sm font-medium text-emerald-300"
                                        >
                                            {selectedSkill.name}
                                        </p>
                                    )}
                                </article>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skill;
