import Calculator from "../assets/Calculator.png";
import Portfolio from "../assets/Portfolio.png";
import Youtube from "../assets/Youtube.png";
import SanitizeEmail from "../assets/SanitizeEmail.png";
import Cards from "./Cards";

const projects = [
  {
    title: "Personal Portfolio",
    desc: "My React portfolio brings together my work history, qualifications, and front-end projects.",
    image: Portfolio,
    live: "https://www.sagarprasadkushwaha.com.np/",
    github: "https://github.com/Sagar-Kushwahaa/portfolio-website-main",
  },
  {
    title: "YouTube Clone",
    desc: "A front-end practice project that recreates the YouTube interface.",
    image: Youtube,
    live: "https://you-tube-clone-tan-beta.vercel.app/",
    github: "https://github.com/Sagar-Kushwahaa/YouTube-clone",
  },
  {
    title: "Calculator",
    desc: "A browser calculator built with HTML, CSS, and JavaScript.",
    image: Calculator,
    live: "https://calculator-one-phi-35.vercel.app/",
    github: "https://github.com/Sagar-Kushwahaa/Calculator",
  },
  {
    title: "Email Validation",
    desc: "An email validation form built with HTML and CSS.",
    image: SanitizeEmail,
    live: "https://demo-site-plum.vercel.app/",
    github: "https://github.com/Sagar-Kushwahaa/Sanitize-Email-Validation",
  },
];

const Projects = () => (
  <section id="projects" className="bg-gray-100 px-6 py-12 transition-colors duration-300 dark:bg-gray-800 sm:px-8">
    <div className="mx-auto max-w-5xl">
      <h2 className="text-3xl font-semibold text-gray-900 dark:text-white">Projects</h2>
      <div className="mt-6 grid justify-items-center gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => <Cards key={project.title} item={project} />)}
      </div>
    </div>
  </section>
);

export default Projects;
