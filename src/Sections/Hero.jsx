import React from 'react'
import {MessageCircle} from 'lucide-react'
const Hero = () => {
  return (
    <div className='hero container' id='hero'>
        <h1>Spark Que Tech Solutions</h1>
        <h3>Our wish to accomplish your wish.</h3>
        <button className='btn cta'>Get Free Consultation <span className='btn-icon'><MessageCircle  size={18}/></span></button>
    </div>
  )
}

export default Hero
