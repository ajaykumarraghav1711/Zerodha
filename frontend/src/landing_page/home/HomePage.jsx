import React from 'react'
import Navbar from '../NavBar'
import Hero from './Hero'
import Awards from './Award'
import Stats from './Stat'  
import Pricing from './Pricing'
import Education from './Education'
import OpenAccount from '../OpenAccount'
import Footer from '../Footbar'




const HomePage = () => {
  return (
    <div>
       
      <Hero />
      <Awards />
      <Stats />
      <Pricing />
      <Education />
      <OpenAccount />
      
    </div>
  )
}

export default HomePage