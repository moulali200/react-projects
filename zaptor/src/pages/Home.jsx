import React, { useEffect } from 'react'
import Carousel from '../components/Carousel'
import Catogory from '../components/Catogory'
import MidBanner from '../components/MidBanner'
import Features from '../components/Features'

const Home = () => {

  useEffect(() => {
   window.scrollTo(0,0);
  }, [])
  
  return (
    <div>
      <Carousel />
      <Catogory />
      <MidBanner />
      <Features />
    </div>
  )
}

export default Home