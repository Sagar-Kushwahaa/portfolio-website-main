import React from 'react'
import hero from '../assets/Hero.png'
// import facebook from '../assets/facebook.png'
// import twitter from '../assets/twitter.png'
// import instagram from '../assets/instagram.png'
// import linkedin from '../assets/linkedin.png'
import reactLogo from '../assets/React.png'
import tailwind from '../assets/Tailwind Css.png'
import JS from '../assets/JS.png'
import NextJs from '../assets/NextJs.png'

const Home = () => {
  return (
    <section className='relative bg-white dark:bg-gray-900 transition-colors duration-300' id="home">
      <div className='max-w-7xl mx-auto'>
        <div className='flex flex-col md:flex-row items-center lg:h-[90vh] justify-between' >
            <div className='md:w-1/2 mb-8 md:mb-0 flex flex-col space-y-4 px-6 lg:px-0 lg:mt-0 mt-10'>
               <h1 className='lg:text-6xl text-4xl font-bold lg:leading-snug text-gray-900 dark:text-white'>Hi, <br />I'm Sagar Pd. <span className='text-red-500'>Kushwaha</span></h1>
               <p className='md:text-2xl font-bold text-xl mb-4 text-gray-800 dark:text-gray-200'>Web Developer & Designer</p>
               <p className='mb-4 text-gray-600 dark:text-gray-300'>I'm a passionate web developer with expertise in React, Next.js, and modern web technologies. I love creating beautiful and functional website that solve real world problems.</p>
               <button className='bg-black dark:bg-red-600 hover:bg-gray-800 dark:hover:bg-red-700 text-white px-4 py-3 w-max rounded-md transition-colors duration-200'><a href="https://drive.google.com/file/d/1BRKLlKiwluEAMI9ArPU3McUro1vO5n9J/view?usp=sharing" download target='_blank'>Download CV</a></button>
            </div>
            <div className='md:w-1/2 relative flex justify-center items-end'>
                 <img src={hero} alt="" className='lg:h-[90vh] h-96'  />
                 <img src={reactLogo} alt="React Logo" className='absolute w-8 md:w-10 top-20 md:top-36 left-2 md:left-0 rounded-full '/>
                 <img src={NextJs} alt="Next.js Logo" className='absolute w-8 md:w-10 top-32 md:top-20 left-2 md:left-0 rounded-full '/>
                 <img src={JS} alt="JavaScript Logo" className='absolute w-8 md:w-10 top-8 md:top-16 right-4 md:right-10 '/>
                 <img src={tailwind} alt="Tailwind CSS Logo" className='absolute w-8 md:w-10 rounded-full right-2 md:right-0 bottom-20 md:bottom-36 '/>
            </div>
        </div>
      </div>
      {/* <div className='absolute top-40 right-10 hidden bg-gray-200 p-4 md:flex flex-col gap-6 rounded-full'> 
        <img src={facebook} alt="" className='w-20'/>
        <img src={instagram} alt="" className='w-20'/>
        <img src={twitter} alt="" className='w-20'/>
        <img src={linkedin} alt="" className='w-20'/>
      </div> */}
    </section>
  )
}

export default Home;
