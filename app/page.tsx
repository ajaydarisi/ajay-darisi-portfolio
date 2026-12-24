import Image from 'next/image';
import { ContactForm } from '@/components/ContactForm';
import { ThemeToggle } from '@/components/ThemeToggle';
import data from '@/data/portfolio.json';

const { profile, vihari } = data;

type Link = { label: string; href: string };

function Links({ links }: { links: Link[] }) {
  return (
    <p className="links">
      {links.map((link) => (
        <a key={link.href} href={link.href}>{link.label}</a>
      ))}
    </p>
  );
}

export default function Page() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>

      <div className="container">
        <header className="site-header">
          <a className="site-name" href="#main">{profile.name}</a>
          <nav aria-label="Main">
            <a href="#work">Work</a>
            <a className="wide-only" href="#experience">Experience</a>
            <a className="wide-only" href="#contact">Contact</a>
            <a href="/Resume.pdf">Resume</a>
          </nav>
          <ThemeToggle />
        </header>
      </div>

      <main id="main">
        <div className="container hero">
          <div>
            <h1>{data.headline}</h1>
            <p className="hero-intro">{data.intro}</p>
            <div className="hero-actions">
              <a className="button" href="#work">See my work</a>
              <a className="button secondary" href="#contact">Email me</a>
            </div>
          </div>
          <Image
            className="hero-photo"
            src="/Ajay.jpeg"
            alt="Ajay Darisi sitting on rocks by the sea"
            width={960}
            height={1280}
            priority
            sizes="(min-width: 50rem) 300px, 100vw"
          />
        </div>

        <div className="container work" id="work">
          <article className="panel vihari">
            <div className="vihari-sun" aria-hidden="true" />
            <svg className="vihari-hills" viewBox="0 0 1200 470" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
              <path d="M0 210 160 120 330 230 560 70 800 240 1010 170 1200 250V470H0Z" fill="#b3cb98" />
              <path d="M0 290 230 210 450 300 700 200 930 310 1200 220V470H0Z" fill="#7fa36f" />
              <path d="M0 370 300 320 620 380 900 330 1200 370V470H0Z" fill="#456f45" />
            </svg>
            <div className="vihari-text">
              <h2>Vihari</h2>
              <div>
                <p>{vihari.summary}</p>
                <Links links={vihari.links} />
              </div>
            </div>
            <div className="vihari-screens" role="region" aria-label="Vihari app screens" tabIndex={0}>
              {vihari.screens.map((screen) => (
                <Image key={screen.src} src={screen.src} alt={screen.alt} width={720} height={1280} sizes="320px" />
              ))}
            </div>
          </article>

          <article className="panel assistant">
            <div>
              <h2>{vihari.assistant.title}</h2>
              <p>{vihari.assistant.text}</p>
              <Links links={[vihari.assistant.link]} />
            </div>
            <figure>
              <p className="bubble question">{vihari.assistant.example.question}</p>
              <p className="bubble answer">{vihari.assistant.example.answer}</p>
              <figcaption>Example conversation</figcaption>
            </figure>
          </article>

          <div className="project-pair">
            {data.projects.map((project) => (
              <article key={project.id} className={`panel project ${project.id}`}>
                <div>
                  <h2>{project.title}</h2>
                  <p>{project.description}</p>
                  <Links links={project.links} />
                </div>
                <Image
                  src={project.image}
                  alt={`${project.title} home page`}
                  width={1400}
                  height={760}
                  sizes="(min-width: 50rem) 640px, 100vw"
                />
              </article>
            ))}
          </div>
        </div>

        <div className="container section" id="experience">
          <h2>Experience</h2>
          {data.experience.map((job) => (
            <article key={job.company} className="row">
              <p>{job.period}</p>
              <div>
                <h3>{job.role}, {job.company}</h3>
                <p>{job.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="container section">
          <h2>What I work with</h2>
          <dl>
            {data.skills.map((skill) => (
              <div key={skill.area} className="row">
                <dt>{skill.area}</dt>
                <dd>{skill.items}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="container section contact" id="contact">
          <div>
            <h2>Have something to build?</h2>
            <p>
              Send a note, or write to <a href={`mailto:${profile.email}`}>{profile.email}</a>.
            </p>
          </div>
          <ContactForm email={profile.email} />
        </div>
      </main>

      <div className="container">
        <footer className="site-footer">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <Links
            links={[
              { label: 'GitHub', href: profile.socials.github },
              { label: 'LinkedIn', href: profile.socials.linkedin },
              { label: 'X', href: profile.socials.twitter },
            ]}
          />
        </footer>
      </div>
    </>
  );
}
