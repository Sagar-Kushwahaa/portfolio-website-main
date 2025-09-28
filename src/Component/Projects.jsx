import Calculator from "../assets/Calculator.png"
import Portfolio from "../assets/Portfolio.png"
import Youtube from "../assets/Youtube.png"
import SanitizeEmail from "../assets/SanitizeEmail.png"
import Cards from "./Cards";

const Projects = () => {

    const projectJson = [
        {
          title: 'Portfolio',
          desc: 'Webelite Builders did an amazing job on our website. Their professionalism and dedication to our project were outstanding.',
          image: Portfolio,
          live: "https://portfolio-website-4i7u6e8va-sagar-kushwahas-projects-24597f7e.vercel.app/",
          github: "https://github.com/Sagar-Kushwahaa/Sagar-Portfolio"
        },
        {
          title: 'YouTube Clone',
          desc: 'Working with Webelite Builders was a seamless experience. They brought our vision to life with a modern, responsive website.',
          image: Youtube,
          live: "https://you-tube-clone-tan-beta.vercel.app/",
          github: "https://github.com/Sagar-Kushwahaa/YouTube-clone"
        },
        {
          title: 'Calculator',
          desc: 'Build Smilple Calculator. Using Html, Css and JavaScript',
          image: Calculator,
          live: "https://calculator-one-phi-35.vercel.app/",
          github: "https://github.com/Sagar-Kushwahaa/Calculator"
        },
        {
          title: 'Sanitize-Email-Validation',
          desc: 'Build Email Validation using Html and CSS',
          image: SanitizeEmail,
          live: "https://demo-site-plum.vercel.app/",
          github: "https://github.com/Sagar-Kushwahaa/Sanitize-Email-Validation"
        },
      ];

  return (
    <section id='projects' className='relative bg-gray-300 dark:bg-gray-900 py-10 px-4 transition-colors duration-300'>
      <div className='mb-16 max-w-7xl mx-auto'>
        <h2 className='text-3xl md:text-4xl lg:text-5xl font-semibold mb-4 underline underline-offset-9 text-center text-red-500 dark:text-red-400'>My Projects</h2>
        <p className="text-gray-600 dark:text-gray-300 text-lg text-center font-semibold max-w-4xl mx-auto">
                A showcase of the projects I have worked on, highlighting my skills and experience in various technologies
               </p>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 place-items-center mt-8'>
            {projectJson.map((items,idx)=> {
                return <Cards item={items} key={idx}/>
            })}
        </div>
      </div>
    </section>
  )
}

export default Projects
