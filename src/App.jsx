import React, { useState, useEffect } from 'react'
import Home from './components/Home'
import About from './components/About'
import Dep from './components/Dep'
import Admissions from './components/Admissions'
import Contact from './components/Contact'
import {  Route, Routes, Link, useLocation } from 'react-router-dom'
import Logo from '/1.png'
import { FaArrowRight } from "react-icons/fa";

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    })
  }, [pathname])

  return null
}

const App = () => {

  const [open, setOpen] = useState(false)
  const [text,setText]= useState("")
   const mail = () => {
  alert("Thank you for subscribing! We'll keep you updated.");
  setText("")
};

  return (
    <div>
 
        <ScrollToTop />

        <nav className="bg-teal-100 sticky top-0 z-40 !p-0 !m-0 ">
  <div className="mx-auto max-w-7xl px-4">
    <div className="flex h-16 items-center justify-between">

      {/* LOGO */}
      <Link
        to="/"
        className="flex items-center gap-1 font-bold text-xl md:text-2xl hover:cursor-pointer no-underline hover:no-underline text-gray-800 hover:text-teal-600 whitespace-nowrap"
      >
        <img src={Logo} alt="" className='w-10 h-10' />
        Excellence College
      </Link>

      {/* DESKTOP MENU */}
      <div className="hidden md:flex items-center space-x-2 lg:space-x-4 text-center">

        <Link to="/Home"
          className="px-2 lg:px-3 py-2 text-sm font-medium rounded hover:bg-teal-600 hover:text-white cursor-pointer whitespace-nowrap">
          Home
        </Link>

        <Link to="/About"
          className="px-2 lg:px-3 py-2 text-sm font-medium rounded hover:bg-teal-600 hover:text-white cursor-pointer whitespace-nowrap">
          About Us
        </Link>

        <Link to="/Dep"
          className="px-2 lg:px-3 py-2 text-sm font-medium rounded hover:bg-teal-600 hover:text-white cursor-pointer whitespace-nowrap">
          Department
        </Link>

        <Link to="/Admissions"
          className="px-2 lg:px-3 py-2 text-sm font-medium rounded hover:bg-teal-600 hover:text-white cursor-pointer whitespace-nowrap">
          Admissions
        </Link>

        <Link to="/Contact"
          className="px-2 lg:px-3 py-2 text-sm font-medium rounded hover:bg-teal-600 hover:text-white cursor-pointer whitespace-nowrap">
          Contact Us
        </Link>

        <Link to="/Admissions"
          className="px-3 py-2 text-sm font-medium rounded-full
          bg-teal-600 text-white hover:bg-teal-700 hover:text-white cursor-pointer whitespace-nowrap">
          Apply Now
        </Link>

      </div>

      {/* MOBILE MENU ICON */}
      <button
        className="md:hidden text-3xl"
        onClick={() => setOpen(!open)}
      >
        ☰
      </button>

    </div>
  </div>

  {/* MOBILE MENU */}
  {open && (
    <div className="md:hidden bg-cyan-100 px-4 pb-4 space-y-2">

      <Link to="/Home"
        onClick={() => setOpen(false)}
        className="block px-3 py-2 rounded hover:bg-teal-600 hover:text-white cursor-pointer">
        Home
      </Link>

      <Link to="/About"
        onClick={() => setOpen(false)}
        className="block px-3 py-2 rounded hover:bg-teal-600 hover:text-white cursor-pointer">
        About Us
      </Link>

      <Link to="/Dep"
        onClick={() => setOpen(false)}
        className="block px-3 py-2 rounded hover:bg-teal-600 hover:text-white cursor-pointer">
        Department
      </Link>

      <Link to="/Admissions"
        onClick={() => setOpen(false)}
        className="block px-3 py-2 rounded hover:bg-teal-600 hover:text-white cursor-pointer">
        Admissions
      </Link>

      <Link to="/Contact"
        onClick={() => setOpen(false)}
        className="block px-3 py-2 rounded hover:bg-teal-600 hover:text-white cursor-pointer">
        Contact Us
      </Link>

      <Link to="/Admissions"
        className="block px-3 py-2 text-sm font-medium rounded-full
        bg-teal-600 text-white hover:bg-teal-700 hover:text-white cursor-pointer">
        Apply Now
      </Link>

    </div>
  )}
</nav>

        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/Home' element={<Home />} />
          <Route path='/About' element={<About />} />
          <Route path='/Dep' element={<Dep />} />
          <Route path='/Admissions' element={<Admissions />} />
          <Route path='/Contact' element={<Contact />} />
        </Routes>

     

      <footer className='bg-teal-800 pb-7'>
        <div className='grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 mx-10 py-5'>
          <div className='ps-10 py-5'>
            <img src={Logo} alt="" className='w-20 hover:cursor-pointer'/>
            <p className='text-white'>Excellence College is committed to providing world-class education and fostering innovation, creativity, and leadership in our students.</p>
          </div>
          <div className='ps-10 py-5'>
            <h1 className='font-bold text-white'>STAY CONNECTED</h1>
            <div className='flex mt-5'>
            <input value={text} onChange={(e) => setText(e.target.value)} type="text" placeholder='Your Email Address' className='border-b-2 border-teal-600 focus:outline-none placeholder:text-teal-500 caret-white' />
            <button onClick={mail} className='p-2 bg-teal-500 hover:cursor-pointer'><FaArrowRight className='mt-1 bg-teal-500 text-white' /></button>
            </div>
            <button className='hover:cursor-pointer mt-3 text-teal-500 underline'>Privacy Policy</button>
          </div>
          <div className='ps-10 py-5'>
            <h1 className='font-bold text-white'>EXPLORE</h1>
            <Link to="/About" className='block text-white mt-3 hover:cursor-pointer text-sm hover:text-teal-500'>About Us</Link>
            <Link to="/Dep" className=' block text-white mt-3 hover:cursor-pointer text-sm hover:text-teal-500'>Departments</Link>
            <Link to="/Admissions" className=' block text-white mt-3 hover:cursor-pointer text-sm hover:text-teal-500'>Admissions</Link>
          </div>
          <div className='ps-10 py-5'>
            <h1 className='font-bold text-white'>FOLLOW US</h1>
            <p className='text-white mt-3 hover:cursor-pointer text-sm hover:text-teal-500'>Facebook</p>
            <p className='text-white mt-3 hover:cursor-pointer text-sm hover:text-teal-500'>Twitter</p>
            <p className='text-white mt-3 hover:cursor-pointer text-sm hover:text-teal-500'>Instagram</p>
          </div>
        </div>

        <div className='mx-3 md:mx-10 lg:mx-10 bg-teal-700 h-1'></div>

        <div className='flex justify-between mx-3 md:mx-10 lg:mx-10 pt-3'>
          <p className='text-sm text-white'>© 2025 Excellence College. All rights reserved.</p>
          <p className='text-sm text-white'>Built with React.js & Tailwind CSS</p>
        </div>

      </footer>
    </div>
  )
}

export default App