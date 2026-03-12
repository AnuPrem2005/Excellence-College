import React from 'react'
import Dep1 from '../assets/dep1.jpg';
import Dep2 from '../assets/dep2.jpg';
import Dep3 from '../assets/dep3.jpg'
import Dep4 from '../assets/aca3.jpg';
import Dep5 from '../assets/aca1.jpg';
import Dep6 from '../assets/aca2.jpg'
import { FiGithub } from "react-icons/fi";
import { IoPersonOutline } from "react-icons/io5";

const Dep = () => {
  return (
    <div id='dep'>
      <div className='py-20'>
        <h1 className='text-center font-semibold text-5xl'>Our Departments</h1>
        <p className='text-center  px-20 md:px-30 lg:px-100 mt-5'>Explore our diverse academic departments offering world-class education and research opportunities across multiple disciplines</p>
      </div>
      <div>
        <div className='py-10 justify-items-center grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3'>
          <div className='bg-white rounded-2xl w-80 h-120 shadow-lg hover:shadow-xl group'>
            <div className='relative overflow-hidden rounded-t-2xl'>
            <img src={Dep1} alt="" className='rounded-t-2xl h-60 w-80 transition-transform duration-500
             group-hover:scale-110' />
            <div className='bg-black/30 absolute inset-0 rounded-2xl'></div>
            <p className='absolute inset-0 text-white font-bold flex items-end p-4'>Computer Science & Engineering</p>
            </div>
            <div className='p-5 pe-0'>
            <p>Explore cutting-edge technologies, artificial intelligence, machine learning, and software development. Our program prepares students for...</p>
            <div className='flex mt-5'>
              <div className='flex gap-1'>
              <FiGithub  className='mt-1'/>
              <p>15 Programs</p>
              </div>
              <div className='flex gap-1 ml-auto pe-5'>
                <IoPersonOutline className='mt-1'/>
                <p>450 Students</p>
              </div>
            </div>
            <div className='flex justify-center pe-5'>
            <button className='bg-teal-600 px-10 py-2 rounded-lg mt-4 cursor-pointer hover:bg-teal-700'>Explore Department</button>
            </div>
            </div>
          </div>
          <div className='bg-white rounded-2xl w-80 h-120 shadow-lg hover:shadow-xl group  mt-10 md:mt-0 lg:mt-0'>
            <div className='relative overflow-hidden rounded-t-2xl'>
            <img src={Dep2} alt="" className='rounded-t-2xl h-60 w-80 transition-transform duration-500
             group-hover:scale-110' />
            <div className='bg-black/30 absolute inset-0 rounded-2xl'></div>
            <p className='absolute inset-0 text-white font-bold flex items-end p-4'>
Business Administration</p>
            </div>
            <div className='p-5 pe-0'>
            <p>Master the art of leadership, entrepreneurship, finance, and strategic management. Our MBA and undergraduate programs combine...</p>
            <div className='flex mt-5'>
              <div className='flex gap-1'>
              <FiGithub  className='mt-1'/>
              <p>12 Programs</p>
              </div>
              <div className='flex gap-1 ml-auto pe-5'>
                <IoPersonOutline className='mt-1'/>
                <p>380 Students</p>
              </div>
            </div>
            <div className='flex justify-center pe-5'>
            <button className='bg-teal-600 px-10 py-2 rounded-lg mt-4 cursor-pointer hover:bg-teal-700'>Explore Department</button>
            </div>
            </div>
          </div>
          <div className='bg-white rounded-2xl w-80 h-120 shadow-lg hover:shadow-xl group  mt-10 md:mt-10 lg:mt-0 justify-items-center md:col-span-2 md:justify-self-center lg:col-span-1'>
            <div className='relative overflow-hidden rounded-t-2xl'>
            <img src={Dep3} alt="" className='rounded-t-2xl h-60 w-80 transition-transform duration-500
             group-hover:scale-110' />
            <div className='bg-black/30 absolute inset-0 rounded-2xl'></div>
            <p className='absolute inset-0 text-white font-bold flex items-end p-4'>
Mechanical Engineering</p>
            </div>
            <div className='p-5 pe-0'>
            <p>Design, analyze, and innovate mechanical systems from robotics to renewable energy. Our state-of-the-art labs provide hands-on experience...</p>
            <div className='flex mt-5'>
              <div className='flex gap-1'>
              <FiGithub  className='mt-1'/>
              <p>10 Programs</p>
              </div>
              <div className='flex gap-1 ml-auto pe-5'>
                <IoPersonOutline className='mt-1'/>
                <p>320 Students</p>
              </div>
            </div>
            <div className='flex justify-center pe-5'>
            <button className='bg-teal-600 px-10 py-2 rounded-lg mt-4 cursor-pointer hover:bg-teal-700'>Explore Department</button>
            </div>
            </div>
          </div>
        </div>
        <div className='py-10 justify-items-center grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3'>
          <div className='bg-white rounded-2xl w-80 h-120 shadow-lg hover:shadow-xl group'>
            <div className='relative overflow-hidden rounded-t-2xl'>
            <img src={Dep4} alt="" className='rounded-t-2xl h-60 w-80 transition-transform duration-500
             group-hover:scale-110' />
            <div className='bg-black/30 absolute inset-0 rounded-2xl'></div>
            <p className='absolute inset-0 text-white font-bold flex items-end p-4'>
Life Sciences & Biotechnology</p>
            </div>
            <div className='p-5 pe-0'>
            <p>Discover the mysteries of life through genetics, molecular biology, and biomedical research. Our research facilities support groundbreaking work i...</p>
            <div className='flex mt-5'>
              <div className='flex gap-1'>
              <FiGithub  className='mt-1'/>
              <p>8 Programs</p>
              </div>
              <div className='flex gap-1 ml-auto pe-5'>
                <IoPersonOutline className='mt-1'/>
                <p>280 Students</p>
              </div>
            </div>
            <div className='flex justify-center pe-5'>
            <button className='bg-teal-600 px-10 py-2 rounded-lg mt-4 cursor-pointer hover:bg-teal-700'>Explore Department</button>
            </div>
            </div>
          </div>
          <div className='bg-white rounded-2xl w-80 h-120 shadow-lg hover:shadow-xl group  mt-10 md:mt-0 lg:mt-0'>
            <div className='relative overflow-hidden rounded-t-2xl'>
            <img src={Dep5} alt="" className='rounded-t-2xl h-60 w-80 transition-transform duration-500
             group-hover:scale-110' />
            <div className='bg-black/30 absolute inset-0 rounded-2xl'></div>
            <p className='absolute inset-0 text-white font-bold flex items-end p-4'>
Arts & Humanities</p>
            </div>
            <div className='p-5 pe-0'>
            <p>Cultivate creativity, critical thinking, and cultural understanding through literature, philosophy, history, and fine arts. Our programs nurture well-...</p>
            <div className='flex mt-5'>
              <div className='flex gap-1'>
              <FiGithub  className='mt-1'/>
              <p>14 Programs</p>
              </div>
              <div className='flex gap-1 ml-auto pe-5'>
                <IoPersonOutline className='mt-1'/>
                <p>350 Students</p>
              </div>
            </div>
            <div className='flex justify-center pe-5'>
            <button className='bg-teal-600 px-10 py-2 rounded-lg mt-4 cursor-pointer hover:bg-teal-700'>Explore Department</button>
            </div>
            </div>
          </div>
          <div className='bg-white rounded-2xl w-80 h-120 shadow-lg hover:shadow-xl group  mt-10 md:mt-10 lg:mt-0 justify-items-center md:col-span-2 md:justify-self-center lg:col-span-1'>
            <div className='relative overflow-hidden rounded-t-2xl'>
            <img src={Dep6} alt="" className='rounded-t-2xl h-60 w-80 transition-transform duration-500 group-hover:scale-110' />
            <div className='bg-black/30 absolute inset-0 rounded-2xl'></div>
            <p className='absolute inset-0 text-white font-bold flex items-end p-4'>
Civil Engineering</p>
            </div>
            <div className='p-5 pe-0'>
            <p>Build the infrastructure of tomorrow with expertise in structural design, urban planning, and sustainable construction. Learn to create resilien...</p>
            <div className='flex mt-5'>
              <div className='flex gap-1'>
              <FiGithub  className='mt-1'/>
              <p>9 Programs</p>
              </div>
              <div className='flex gap-1 ml-auto pe-5'>
                <IoPersonOutline className='mt-1'/>
                <p>290 Students</p>
              </div>
            </div>
            <div className='flex justify-center pe-5'>
            <button className='bg-teal-600 px-10 py-2 rounded-lg mt-4 cursor-pointer hover:bg-teal-700'>Explore Department</button>
            </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dep
