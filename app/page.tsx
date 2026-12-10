import { Header } from "@/components/header";
import { HeroVisual } from "@/components/hero-visual";
import { Section } from "@/components/section";
import {
  achievements,
  certifications,
  education,
  experience,
  otherProjects,
  profile,
  projects,
  services,
  skills,
  stats,
  strengths,
} from "@/lib/content";

const button =
  "inline-flex items-center gap-2 rounded-full px-7 py-4 font-semibold transition duration-300 hover:-translate-y-1";
const projectColors = ["bg-lilac", "bg-sage", "bg-peach", "bg-sky", "bg-sun"];

async function getYear() {
  "use cache";
  return new Date().getFullYear();
}

export default async function Home() {
  const year = await getYear();
  const featured = projects.filter((project) => project.featured);
  const others = projects.filter((project) => !project.featured);

  return (
    <>
      <Header />
      <main id="top" className="flex-1 overflow-x-clip">
        <section className="relative isolate overflow-hidden">
          <div aria-hidden className="dot-backdrop absolute inset-0 -z-10" />
          <div className="mx-auto grid max-w-6xl items-center gap-20 px-6 pb-24 pt-32 lg:min-h-svh lg:grid-cols-[1.2fr_1fr] lg:gap-16">
            <div>
              <h1>
                <span className="enter mb-6 block text-sm font-semibold uppercase tracking-widest text-accent">
                  {profile.name} · {profile.title}
                </span>
                <span className="block font-display text-5xl font-extrabold leading-[0.98] tracking-tight sm:text-7xl xl:text-[4rem]">
                  <span className="enter block [--delay:80ms]">I turn ideas</span>
                  <span className="enter block [--delay:160ms]">into web apps</span>
                  <span className="enter block [--delay:240ms]">
                    people{" "}
                    <em className="marker font-serif font-normal text-accent">love to use.</em>
                  </span>
                </span>
              </h1>
              <p className="enter mt-8 max-w-xl text-lg leading-8 text-muted [--delay:320ms]">
                {profile.tagline}
              </p>
              <div className="enter mt-10 flex flex-wrap gap-4 [--delay:400ms]">
                <a href="#contact" className={`${button} bg-accent text-white shadow-xl shadow-accent/30`}>
                  Start a project <span aria-hidden>→</span>
                </a>
                <a href="#projects" className={`${button} border-2 border-ink bg-white`}>
                  See my work
                </a>
              </div>
              <dl className="enter mt-12 flex flex-wrap gap-x-12 gap-y-4 border-t border-ink/10 pt-8 [--delay:480ms]">
                {stats.map((stat) => (
                  <div key={stat.label} className="flex flex-col">
                    <dt className="order-2 text-sm text-muted">{stat.label}</dt>
                    <dd className="font-display text-4xl font-bold">{stat.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <HeroVisual />
          </div>
        </section>

        <div className="my-6 -rotate-2 scale-105 bg-ink py-5 text-white">
          <div className="marquee" aria-label="Skills">
            <div className="marquee-track">
              {[false, true].map((duplicate) => (
                <ul key={String(duplicate)} aria-hidden={duplicate} className="flex shrink-0 items-center">
                  {skills.map((skill) => (
                    <li key={skill} className="flex items-center whitespace-nowrap font-display text-2xl font-semibold">
                      {skill}
                      <span aria-hidden className="mx-7 text-sage">✦</span>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>

        <Section
          id="about"
          eyebrow="About"
          title={
            <>
              From microcontrollers to <em className="font-serif font-normal text-accent">modern web platforms</em>
            </>
          }
        >
          <div className="reveal grid gap-8 text-xl leading-9 text-muted md:grid-cols-2 md:gap-16">
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <ul className="reveal mt-10 flex flex-wrap gap-3">
            {strengths.map((item, i) => (
              <li key={item} className={`${projectColors[i]} rounded-full px-5 py-2 font-medium`}>
                {item}
              </li>
            ))}
          </ul>
        </Section>

        <div className="rounded-[2.5rem] bg-ink text-white [&_.eyebrow]:text-sage">
          <Section
            id="services"
            eyebrow="Freelance"
            title={
              <>
                Work with me, <em className="font-serif font-normal text-sage">one to one</em>
              </>
            }
          >
            <ul className="grid border-t border-white/15 md:grid-cols-2 md:gap-x-12">
              {services.map((service, i) => (
                <li key={service.title} className="reveal group flex gap-6 border-b border-white/15 py-8">
                  <span className="font-serif text-3xl text-sage">0{i + 1}</span>
                  <div className="transition-transform duration-300 group-hover:translate-x-2">
                    <h3 className="font-display text-2xl font-semibold group-hover:text-sage">{service.title}</h3>
                    <p className="mt-2 leading-7 text-white/70">{service.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="reveal mt-12">
              <a href="#contact" className={`${button} bg-sage text-ink`}>
                Discuss your project <span aria-hidden>→</span>
              </a>
            </p>
          </Section>
        </div>

        <Section
          id="projects"
          eyebrow="Projects"
          title={
            <>
              Things I&apos;ve <em className="font-serif font-normal text-accent">helped build</em>
            </>
          }
        >
          <ul className="grid gap-6 md:grid-cols-2">
            {featured.map((project, i) => (
              <li
                key={project.name}
                className={`reveal tile flex min-h-96 flex-col p-8 md:p-10 ${i === 0 ? "bg-accent text-white" : "bg-sage"}`}
               
              >
                <p className="text-sm font-semibold uppercase tracking-widest opacity-80">{project.category}</p>
                <h3 className="mt-auto font-display text-5xl font-extrabold tracking-tight md:text-6xl">
                  {project.name}
                </h3>
                <p className="mt-4 text-lg leading-8">{project.text}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <li key={tag} className="chip">
                      {tag}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((project, i) => (
              <li
                key={project.name}
                className={`reveal tile flex flex-col p-6 ${projectColors[i % projectColors.length]}`}
               
              >
                <p className="text-xs font-semibold uppercase tracking-widest opacity-70">{project.category}</p>
                <h3 className="mb-2 mt-6 font-display text-2xl font-bold leading-tight">{project.name}</h3>
                <p className="mb-5 leading-7 text-ink/80">{project.text}</p>
                <ul className="mt-auto flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <li key={tag} className="chip">
                      {tag}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <p className="reveal mt-8 text-muted">Also built: {otherProjects.join(" · ")}</p>
        </Section>

        <Section id="experience" eyebrow="Experience" title="Where I've worked">
          <ol className="border-t-2 border-ink">
            {experience.map((job) => (
              <li
                key={`${job.company}-${job.role}`}
                className="reveal grid gap-4 border-b border-ink/15 py-10 md:grid-cols-[1fr_2fr] md:gap-12"
              >
                <div>
                  <p className="font-serif text-3xl text-accent">{job.period}</p>
                  <p className="mt-1 text-muted">{job.place}</p>
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold">{job.role}</h3>
                  <p className="mt-1 font-medium">{job.company}</p>
                  <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-muted marker:text-accent">
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="education" eyebrow="Background" title="Always learning">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-6">
              {education.map((item, i) => (
                <article key={item.degree} className={`reveal tile p-8 ${i === 0 ? "bg-lilac" : "bg-sky"}`}>
                  <p className="text-sm font-semibold">{item.period}</p>
                  <h3 className="mt-3 font-display text-2xl font-bold">{item.degree}</h3>
                  <p className="mt-1 text-ink/75">{item.school}</p>
                </article>
              ))}
              <div className="reveal tile bg-sun p-8">
                <h3 className="font-display text-2xl font-bold">Talks & mentoring</h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 leading-7">
                  {achievements.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="reveal rounded-[2rem] border-2 border-ink bg-white p-8">
              <h3 className="font-display text-2xl font-bold">Certifications</h3>
              <ul className="mt-3 divide-y divide-ink/10">
                {certifications.map((cert) => (
                  <li key={cert.name} className="flex justify-between gap-4 py-4">
                    <div>
                      <p className="font-medium">{cert.name}</p>
                      <p className="text-sm text-muted">{cert.by}</p>
                    </div>
                    <span className="font-serif text-xl text-accent">{cert.year}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <section id="contact" aria-labelledby="contact-title" className="scroll-mt-20 px-4 pb-4">
          <div className="reveal mx-auto max-w-7xl rounded-[2.5rem] bg-[#173f4a] px-6 py-20 text-center text-white md:py-28">
            <h2 id="contact-title" className="font-display text-5xl font-extrabold tracking-tight md:text-8xl">
              Have an idea? <em className="font-serif font-normal text-sage">Let&apos;s build it.</em>
            </h2>
            <p className="mx-auto mt-8 max-w-xl text-lg leading-8 text-white/85">
              Tell me what you&apos;re building, your timeline and budget, and I&apos;ll get back to you.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <a href={`mailto:${profile.email}?subject=Freelance%20project%20enquiry`} className={`${button} bg-white text-ink`}>
                Email me <span aria-hidden>→</span>
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="me noopener noreferrer"
                className={`${button} border-2 border-white/60`}
              >
                Connect on LinkedIn
              </a>
            </div>
            <p className="mt-8 break-all text-white/80">{profile.email}</p>
          </div>
        </section>
      </main>

      <footer className="px-6 py-8 text-center text-sm text-muted">
        © {year} {profile.name} · {profile.location}
      </footer>
    </>
  );
}
