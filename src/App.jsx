import { useEffect, useRef, useState } from "react";
import { ArrowDownToLine, ArrowRight, ArrowUpRight, Github, Linkedin } from "lucide-react";
import Navbar from "./Component/Navbar";
import Contact from "./Component/Contact";
import { education, experience, profile, projects, skills } from "./content/portfolio";

function Section({ id, title, children }) {
  return (
    <section className={`section section-${id}`} id={id} tabIndex={-1} aria-labelledby={`${id}-title`}>
      <div className="container section-layout">
        <h2 className="section-title" id={`${id}-title`}>{title}</h2>
        <div className="section-content">{children}</div>
      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  const image = `/projects/${project.id}`;
  const imageLink = useRef(null);
  const [showImage, setShowImage] = useState(false);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      setShowImage(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setShowImage(true);
      observer.disconnect();
    }, { rootMargin: "120px" });
    observer.observe(imageLink.current);
    return () => observer.disconnect();
  }, []);

  return (
    <article className="project">
      <a ref={imageLink} href={project.demo} className="project-image" aria-label={`Open ${project.title} demo`}>
        {showImage && (
          <img
            src={`${image}-640.webp`}
            srcSet={`${image}-360.webp 360w, ${image}-640.webp 640w`}
            sizes="(min-width: 64rem) 230px, (min-width: 42rem) 42vw, 90vw"
            width="640"
            height="400"
            alt={project.alt}
            decoding="async"
            fetchPriority="low"
          />
        )}
      </a>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <div className="project-links">
        <a className="text-link" href={project.demo} aria-label={`Demo for ${project.title}`}>Demo <ArrowUpRight size={14} aria-hidden="true" /></a>
        <a className="text-link" href={project.repository} aria-label={`Source code for ${project.title}`}>Source <ArrowUpRight size={14} aria-hidden="true" /></a>
      </div>
    </article>
  );
}

export default function App() {
  const lastName = profile.name.split(" ").at(-1);
  const givenNames = profile.name.slice(0, -(lastName.length + 1));
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <section id="home" className="hero" tabIndex={-1} aria-labelledby="profile-name">
          <div className="container hero-layout">
            <div>
              <h1 id="profile-name">{givenNames} <span>{lastName}</span></h1>
              <p className="hero-focus">{profile.focus}</p>
              <p className="hero-intro">{profile.introduction}</p>
              <div className="hero-actions">
                <a className="button button-primary" href={profile.cvUrl} target="_blank" rel="noopener noreferrer">
                  {profile.cvLabel} <ArrowDownToLine size={17} aria-hidden="true" />
                </a>
                <a className="button button-secondary" href="#contact">Contact <ArrowRight size={17} aria-hidden="true" /></a>
              </div>
            </div>
            <aside className="hero-context" id="about" tabIndex={-1} aria-labelledby="about-title">
              <div className="about-heading">
                <img
                  className="profile-photo"
                  src={profile.portrait}
                  srcSet={`/profile/sagar-192.webp 192w, ${profile.portrait} 384w`}
                  sizes="(min-width: 73.34rem) 176px, (min-width: 56.67rem) 15vw, 136px"
                  width="384"
                  height="384"
                  alt={`Portrait of ${profile.name}`}
                  decoding="async"
                />
                <h2 id="about-title">About</h2>
              </div>
              <p>{profile.about}</p>
              <a className="text-link" href="#experience">Work experience <ArrowRight size={16} aria-hidden="true" /></a>
            </aside>
          </div>
        </section>

        <Section id="experience" title="Experience">
          <article className="employer">
            <div className="entry-heading">
              <div>
                <h3>{experience.employer}</h3>
                <p>{experience.location}</p>
              </div>
              <span className="entry-date">{experience.period}</span>
            </div>
            <ol className="timeline">
              {experience.roles.map(({ title, responsibilities }) => (
                <li key={title}>
                  <h4>{title}</h4>
                  <ul className="responsibilities">
                    {responsibilities.map((responsibility) => <li key={responsibility}>{responsibility}</li>)}
                  </ul>
                </li>
              ))}
            </ol>
          </article>
        </Section>

        <Section id="education" title="Education">
          <div className="entry-list">
            {education.map(({ title, institution, awardingBody, year, result }) => (
              <article key={title} className="entry-heading education-entry">
                <div>
                  <h3>{title}</h3>
                  <p>{institution}</p>
                  {awardingBody && <p>{awardingBody}</p>}
                </div>
                <div className="education-result">
                  <span className="entry-date">{year}</span>
                  {result && <p>{result}</p>}
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="skills" title="Skills">
          <div className="skills-grid">
            {skills.map(({ title, items }) => (
              <div key={title}>
                <h3>{title}</h3>
                <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="projects" title="Projects">
          <div className="project-grid">
            {projects.map((project) => <ProjectCard project={project} key={project.id} />)}
          </div>
        </Section>

        <Section id="contact" title="Contact">
          <div className="contact-layout">
            <div className="contact-intro">
              <p>Get in touch about accounting, inventory operations, or front-end projects.</p>
              <a href={profile.linkedin} className="text-link"><Linkedin size={16} aria-hidden="true" /> LinkedIn <ArrowUpRight size={14} aria-hidden="true" /></a>
              <a href={profile.github} className="text-link"><Github size={16} aria-hidden="true" /> GitHub <ArrowUpRight size={14} aria-hidden="true" /></a>
            </div>
            <Contact />
          </div>
        </Section>
      </main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <span>{profile.name}</span>
          <a href="#home" className="text-link">Back to top <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      </footer>
    </>
  );
}
