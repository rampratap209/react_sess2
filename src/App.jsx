import React from 'react'
import Home from './components/Home'
import Aboutus from './components/Aboutus'
import Contactus from './components/Contactus'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import  { BrowserRouter,Route, Routes } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'

const App = () => {
  return (
    <>
    <BrowserRouter>
    <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<Aboutus />} />
        <Route path="/contact" element={<Contactus />} />
      </Routes>
      <Footer/>
    </BrowserRouter>
    </>
  )
}

export default App
