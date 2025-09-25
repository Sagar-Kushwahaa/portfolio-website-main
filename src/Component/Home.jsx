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
    <section className='relative' id="home">
      <div className='max-w-7xl mx-auto'>
        <div className='flex flex-col md:flex-row items-center lg:h-[90vh] justify-between' >
            <div className='md:w-1/2 mb-8 md:mb-0 flex flex-col space-y-4 px-6 lg:px-0 lg:mt-0 mt-10'>
               <h1 className='lg:text-6xl text-4xl font-bold lg:leading-snug'>Hi, <br />I'm Sagar Pd. <span className='text-red-500'>Kushwaha</span></h1>
               <p className='md:text-2xl font-bold text-xl mb-4'>Web Developer & Designer</p>
               <p className='mb-4'>I'm a passionate web developer with expertise in React, Next.js, and modern web technologies. I love creating beautiful and functional website that solve real world problems.</p>
               <button className='bg-black text-white px-3 py-2 w-max rounded-md'><a href="https://drive.google.com/file/d/1BRKLlKiwluEAMI9ArPU3McUro1vO5n9J/view?usp=sharing" download target='_blank'>Download CV</a></button>
            </div>
            <div className='md:w-1/2 relative flex justify-center items-end'>
                 <img src={hero} alt="" className='lg:h-[90vh] h-96'  />
                 <img src={reactLogo} alt="" className='absolute w-10 top-36 left-0 rounded-full '/>
                 <img src={NextJs} alt="" className='absolute w-10 top-105 left-0 rounded-full '/>
                 <img src={JS} alt="" className='absolute w-10 top-15 right-10 '/>
                 <img src={tailwind} alt="" className='absolute w-10 rounded-full right-0 bottom-36 '/>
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
