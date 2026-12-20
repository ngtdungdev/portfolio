const profileDetails = [
  { label: "Name", value: "Nguyen Tien Dung" },
  { label: "Age", value: "23" },
  { label: "Location", value: "Ho Chi Minh City, Vietnam" },
  { label: "Gender", value: "Male" },
  {
    label: "Hobbies",
    value:
      "Listening to podcasts, Origami, Sudoku, Playing board games",
    className: "sm:col-span-2",
  },
];

const aboutPoints = [
  "I'm a Software Engineering graduate who enjoys building web and mobile applications that solve real-world problems.",
  "I have experience developing full-stack applications using modern technologies across both frontend and backend.",
  "I enjoy learning new tools, exploring different technologies, and continuously improving my software development skills.",
  "I value teamwork, clean code, and writing software that is easy to maintain and use.",
  "I'm looking forward to growing as a software engineer and contributing to meaningful products.",
];

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2 id="about-title" className="about-title headline-2 mb-8 reveal-up">
          About Me
        </h2>
        <div className="grid items-stretch gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-8">
          <figure className="about-photo reveal-up">
            <img
              src="/images/hero-banner.png"
              alt="Portrait of Ngueyn Tien Dung"
              width={656}
              height={800}
              loading="lazy"
            />
          </figure>

          <div className="grid gap-5">
            <dl className="about-card reveal-up grid gap-x-6 gap-y-4 sm:grid-cols-2">
              {profileDetails.map(({ label, value, className = "" }) => (
                <div
                  key={label}
                  className={`grid grid-cols-[max-content_minmax(0,1fr)] items-start gap-x-2 ${className}`}
                >
                  <dt className="font-bold text-sky-400">{label}:</dt>
                  <dd className="min-w-0 text-zinc-200">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="about-card reveal-up">
              <h3 className="mb-5 text-center text-lg font-bold text-sky-400 sm:text-xl">
                Nguyen Tien Dung - A full stack developer
              </h3>
              <ul className="space-y-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                {aboutPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <svg
                      className="mt-1 h-4 w-4 shrink-0 text-sky-400"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14m-7-7 7 7-7 7" />
                    </svg>
                    <span className="min-w-0 flex-1">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
