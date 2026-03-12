import React from 'react'
import { CgProfile } from "react-icons/cg";
import { IoBulbOutline } from "react-icons/io5";
import { MdOutlineGroups2 } from "react-icons/md";
import { RiGlobalLine } from "react-icons/ri";

const About = () => {
  return (
    <div id='about'>
      <div className='flex justify-center mt-20'>
      <h1 className='rounded-md inline-block bg-gray-100 text-black/75 text-sm px-2 py-1'>EST. 1985</h1>
      </div>
      <div className='flex justify-center mt-5'>
      <h1 className='text-center font-serif text-4xl/15'>Building Tomorrow's <br />Leaders Today</h1>
      </div>
      <div className='grid sm:grid-cols-1 md:grid-cols-1 lg:grid-cols-2'>
        <div>
          <div className='flex mt-5 lg:p-10 ms-10 md:p-10 ms-10 sm:p-2 me-5'>
            <p>Excellence College has been at the forefront of higher education for nearly four decades. Founded in 1985, our institution has grown from a small community college to a comprehensive university serving over 15,000 students from around the world.</p>
            <p className='ms-10'>With state-of-the-art facilities, world-class faculty, and a commitment to research excellence, we offer an unparalleled learning environment. Our programs span engineering, business, sciences, arts, and humanities, ensuring diverse pathways to success.</p>
          </div>
          <div className='flex mt-5 lg:px-10 pb-10 ms-10 md:px-10 pb-10 ms-10 sm:px-2 pb-2 me-5'>
            <p>Our mission is to provide transformative education that empowers students to become innovative thinkers, ethical leaders, and engaged global citizens. We believe in the power of knowledge to change lives and communities.</p>
            <p className='ms-10'>We foster a culture of innovation, collaboration, and inclusivity. Our students don't just learn—they discover, create, and lead. Through hands-on projects, industry partnerships, and global exchange programs, we prepare graduates for the challenges of tomorrow.</p>
          </div>
        </div>
        <div className='bg-teal-800 m-15 rounded-2xl p-10'>
          <p className='text-emerald-300 font-bold'>Student Voice</p>
          <p className='mt-10 text-white text-xl'>"Excellence College transformed my life. The supportive faculty, cutting-edge facilities, and vibrant campus culture helped me discover my passion and build a successful career in technology."</p>
          <div className='flex gap-2 mt-15'>
            <CgProfile  className='text-white bg-emerald-700 text-5xl rounded-4xl'/>
            <div>
              <p className='text-white font-bold'>Anu Prem</p>
              <p className='text-emerald-300'>Class of 2026, Computer Science</p>
              </div>
            </div>
        </div>
      </div>
      <div className='flex justify-center gap-5 lg:gap-10 md:gap-10 sm:gap-5'>
        <div className='text-center'>
          <h1 className='inline-block bg-cyan-600 font-bold text-white h-17 w-17 rounded-full place-content-center text-center'>15K+</h1>
          <p className='mt-2 text-md'>Students</p>
          </div>
        <div className='text-center'>
          <h1 className='inline-block bg-cyan-600 font-bold text-white h-17 w-17 rounded-full place-content-center text-center'>500+</h1>
          <p className='mt-2 text-md'>Faculty</p>
          </div>
        <div className='text-center'>
          <h1 className='inline-block bg-cyan-600 font-bold text-white h-17 w-17 rounded-full place-content-center text-center'>50+</h1>
          <p className='mt-2 text-md'>Programs</p>
          </div>
        <div className='text-center'>
          <h1 className='inline-block bg-cyan-600 font-bold text-white h-17 w-17 rounded-full place-content-center text-center'>95%</h1>
          <p className='mt-2 text-md'>Placements</p>
          </div>
      </div>
      <h1 className='p-10 mt-10 font-bold text-2xl text-center'>Our Core Values</h1>
      <div className='p-10 grid sm:grid-cols-1 md:grid-cols-3 lg:grid-cols-3 text-center'>
        <div>
        <div className='flex justify-center'>
          <IoBulbOutline className='bg-teal-100 text-teal-700 rounded-xl h-17 w-17 p-5'/>
          </div>
          <h1 className='font-bold mt-3'>Innovation</h1>
          <p className='text-center mt-3 lg:px-10 md:px-3 sm:px-10'>We encourage creative thinking and embrace new ideas to solve complex challenges.</p>
        </div>
        <div>
        <div className='flex justify-center'>
          <MdOutlineGroups2 className='bg-teal-100 text-teal-700 rounded-xl h-17 w-17 p-5'/>
          </div>
          <h1 className='font-bold mt-3'>Collaboration</h1>
          <p className='text-center mt-3 lg:px-10 md:px-3 sm:px-10'>We believe in the power of teamwork and diverse perspectives to achieve excellence.</p>
        </div>
        <div>
        <div className='flex justify-center'>
          <RiGlobalLine className='bg-teal-100 text-teal-700 rounded-xl h-17 w-17 p-5'/>
          </div>
          <h1 className='font-bold mt-3'>Global Perspective</h1>
          <p className='text-center mt-3 lg:px-10 md:px-3 sm:px-10'>We prepare students to thrive in an interconnected world with cultural awareness.</p>
        </div>
      </div>
    </div>
  )
}

export default About
