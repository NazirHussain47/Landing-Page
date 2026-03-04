import React from 'react'
import Navbar from './components/Navbar/Navbar.jsx' 
import Hero from './components/Hero/Hero.jsx'
import Programs from './components/Programs/Programs.jsx'
import Title from './components/Title/Title.jsx'
import About from './components/About/About.jsx'
import Campus from './components/Campus/Campus.jsx'
import Testimonials from './components/Testimonials/Testimonials.jsx'
import CondactUs from './components/ContactUs/ContactUs.jsx'
import Footer from './components/Footer/Footer.jsx'

function App() {
  

  return (
    <>
      <Navbar />
      <Hero />
      <div className="container">
      <Title subTitle='Our Programs' title='What We Offer'/>
      <Programs />
      <About />
      <Title subTitle='Gallery' title='Our Campus Photos'/>
      <Campus />
      <Title subTitle='Testimonials' title='What Students Say'/>
      <Testimonials />
      <Title subTitle='Contact Us' title='Get In Touch'/>
      <CondactUs />
      <Footer />
      </div>
      

    </>
  )
}

export default App
