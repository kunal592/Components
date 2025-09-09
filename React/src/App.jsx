import React from 'react'
import Navbar from './components/layouts/Navbar'
import HeroSection from './components/layouts/HeroSection'
import Contact from './components/layouts/Contact'
import Cart from './components/layouts/Cart'
import Footer from './components/layouts/Footer'
import Login from './components/layouts/Login'

const App = () => {
  return (
    <>
    <Navbar/>
    <HeroSection/>
    <Cart/>
    <Contact/>
    <Footer/>
    {/* <Login/> */}
    
    
    </>
  )
}

export default App