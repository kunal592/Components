import React from 'react'
import Navbar from './components/layouts/Navbar'
import HeroSection from './components/layouts/HeroSection'
import Contact from './components/layouts/Contact'
import Cart from './components/layouts/Cart'
import Footer from './components/layouts/Footer'
import Login from './components/layouts/Login'
import Modal from './components/layouts/others/UI/Modal/Modal'
import Dropdown from './components/layouts/others/UI/Dropdown/Dropdown'
import TestimonialsSection from './components/layouts/others/Sections/TestimonialsSection/TestimonialsSection'
import FAQSection from './components/layouts/others/Sections/FAQSection/FAQSection'
import Signup from './components/layouts/Signup'

const App = () => {
  return (
    <>
    <Navbar/>
    <HeroSection/>
    <Dropdown/>
    <Cart/>
    <Contact/>
    <Modal/>
    <TestimonialsSection/>
    <FAQSection/>
    <Footer/>
    {/* <Login/> */}
    {/* <Signup/> */}
    
    
    </>
  )
}

export default App