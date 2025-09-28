import React from "react";
import Group from "../assets/Group.svg"
const About = () => {
  return (
    <div className="relative" id="about">
      <div className="bg-gray-100 dark:bg-gray-800 py-12 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-base text-red-600 dark:text-red-400 font-semibold tracking-wide uppercase">
              About Me
            </h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
              Hi, I'm Sagar Pd. Kushwaha
            </p>
            <p className="mt-4 max-w-2xl text-xl text-gray-500 dark:text-gray-300 lg:mx-auto">
              A Front-End Developer with expertise in web development,
              JavaScript, TailwindCSS, ReactJs and NextJs.
            </p>
          </div>
          <div className="mt-10">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              <div>
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">
                  My Journey Into Web Development
                </h3>
                <p className="mt-4 text-lg text-pretty text-gray-600 dark:text-gray-300">
                  I started my journey in web development with a passion for
                  creating intuitive and scalable applications. With proficiency
                  in the Front-End Developer (HTML, CSS, JavaScript,
                  TailwindCSS, React and Next.js). I’m currently exploring
                  frameworks to expand my skills. I’m still early in my tech
                  journey, but every project I build brings me closer to my goal
                  of becoming a full-stack developer.What truly excites me about
                  tech is the power it gives us to solve real problems. I love
                  building things that are not just functional, but helpful
                  tools and websites that actually make life easier for people.
                  That’s what keeps me learning and improving every day. While
                  I’m still gaining experience, I hope to one day start my own
                  company and use what I’ve learned to create something
                  impactful. For now, I’m focused on building, learning, and
                  growing—one project at a time.
                </p>
              </div>
              <div className='border border-red-200 dark:border-red-800 bg-white dark:bg-gray-700 rounded-lg animate-pulse md:p-7 p-4 w-full max-w-md mx-auto flex flex-col gap-8 items-center shadow-lg shadow-red-300 dark:shadow-red-900/50'>
           <div className='flex items-center justify-center flex-wrap gap-3'>
            <img src={Group} alt="Group"/>
          </div>
          </div>
              </div>
            </div>
          </div>
           
          <div className="mt-12">
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white text-center">
              More About Me
            </h3>
            <p className="mt-4 text-lg text-justify text-gray-600 dark:text-gray-300 max-w-6xl mx-auto px-4">
              Hi, I'm Sagar Prasad Kushwaha, a web development enthusiast from
              Nepal. I come from a technical background with a diploma in
              Computer Engineering from CTEVT, a 3-year program that introduced
              me to the fundamentals of programming and problem-solving. Apart
              from coding, I am passionate about learning new technologies and
              keeping myself up-to-date with the latest trends in web
              development.
            </p>
          </div>
        </div>
      </div>
  );
};

export default About;
