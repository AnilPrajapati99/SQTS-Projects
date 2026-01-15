import React from 'react'
import ServiceCard from '../Components/servicecard/ServiceCard'
import { services } from '../Data/Service.jsx'


const Services = () => {
  return (
    <div className='container service' id='services'>
      <div className='top'>
        <div className='left'>
            <h1>Our Services</h1>
            <p>We deliver reliable, scalable, and cost-effective technology solutions tailored to your business needs, helping you grow faster and smarter.</p>
        </div>
        <button className='btn service-btn'>Get Started</button>
      </div>
      <div className="service-card-2">
        {services.map((val)=>{
          return (
            <ServiceCard key={val.id} id={val.id} icon={val.icon} title={val.title} description={val.description}/>
        )
        })}
      </div>
    </div>
  )
}

export default Services
