import React from 'react'
import Navbar from './Component/Navbar'
import Home from './Component/Home'
import Particle from './Component/Particle'
import About from './Component/About'
import Skills from './Component/Skills'
import Projects from "./Component/Projects"
import Education from "./Component/Education"
import Contact from './Component/Contact'
import Footer from './Component/Footer'

const App = () => {
  return (
    <>
    <Particle/>
    <Navbar/>
    <Home/>
   <About/>
   <Skills/>
  <Projects/>
  <Education/>
  <Contact/>
  <Footer/>
    </>
  )
}

export default App