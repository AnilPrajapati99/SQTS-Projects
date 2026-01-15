import React from 'react'
import Hero from '../Sections/Hero'
import Navbar from '../Components/Navbar'
import About from '../Sections/About'
import Services from '../Sections/Services'
import WhyChooseUs from '../Sections/WhyChooseUs'
import Contact from '../Sections/Contact'
import Footer from '../Components/Footer'

const Home = () => {
  return (
    <div className='home'>
       <Navbar/>
      <Hero/>
      <About/>
      <Services/>
      <WhyChooseUs/>
      <Contact/>
      <Footer/>
    </div>
  )
}

export default Home
