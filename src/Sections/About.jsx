import React from 'react'

const About = () => {
  return (
    <div className='about container' id='about'>
      <h1 className='h1-about'>About Us</h1>

      <div className='about-content'>
        <div className="left">
            <h1>Who we Are</h1>
            <p>Spark Que Tech Solutions is a forward-thinking technology company dedicated to helping businesses grow through smart, reliable, and scalable digital solutions. We work closely with startups and enterprises to understand their goals and deliver technology that creates real impact.</p>
        </div>
        <div className="right">
            <h1>What We Do</h1>
            <p>At Spark Que Tech Solutions, we provide end-to-end technology and staffing services tailored to modern business needs.</p>
        </div>
        <div>
          <ul className='accordian'>
            <li><label for="first">IT Services <span>&#x3e;</span></label>
            <input type="radio" name='accordion' id='first' checked/>
            <div className='content'>
              <p>We design and develop high-performance websites, web applications, and software solutions that are secure, scalable, and user-friendly.</p>
            </div>
            </li>
            <li><label for="second">Staffing Solutions <span>&#x3e;</span></label>
            <input type="radio" name='accordion' id='second' checked/>
            <div className='content'>
              <p>We help companies build strong teams by providing skilled IT professionals for short-term projects and long-term engagements, ensuring the right talent at the right time.</p>
            </div>
            </li>
            <li><label for="third">Digital Solutions <span>&#x3e;</span></label>
            <input type="radio" name='accordion' id='third' checked/>
            <div className='content'>
              <p>We boost your online presence through digital marketing, SEO, data analytics, and CRM solutions that drive visibility, engagement, and measurable growth.</p>
            </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default About
