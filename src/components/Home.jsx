import React, { useState, useEffect } from "react";
import Clg1 from "../assets/Clg.avif";
import Clg2 from "/clg 2.avif";
import Clg3 from "../assets/clg 3.jpg";
import { FaArrowRight } from "react-icons/fa";
import Bg from '../assets/bg.jpg';
import Bg1 from '../assets/bg1.jpg';
import Bg2 from '../assets/bg2.jpg';
import Dep1 from '../assets/dep1.jpg';
import Dep2 from '../assets/dep2.jpg';
import Dep3 from '../assets/dep3.jpg'
import Aca1 from '../assets/aca1.jpg'
import Aca2 from '../assets/aca2.jpg'
import Aca3 from '../assets/aca3.jpg'
import { IoDocumentTextOutline } from "react-icons/io5";
import { AiOutlineSchedule } from "react-icons/ai";
import { GiGraduateCap } from "react-icons/gi";
import { useNavigate } from "react-router";

const Home = () => {
  const navigate=useNavigate()
  const images = [Clg1, Clg2, Clg3];
  const [index, setIndex] = useState(0);

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const goToSlide = (i) => {
    setIndex(i);
  };

  // Auto slide
  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [index]);

  return (
    <div className="">
    <div className="relative w-full overflow-hidden bg-black">
      
      <div className="absolute inset-0 w-full h-full z-0">
        <div
          className="flex h-full w-full transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {images.map((img, i) => (
            <div key={i} className="w-full h-full flex-shrink-0">
              <img
                src={img}
                className="w-full h-full object-cover"
                alt={`Slide ${i + 1}`}
              />
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-black/50 z-10" />
      </div>

      {/* 2. Side Navigation Buttons (Back to original placement) */}
      <button
        onClick={prevSlide}
        className="absolute z-40 top-1/2 left-4 -translate-y-1/2 bg-black/40 hover:bg-black/70 text-white w-10 h-10 rounded-full flex items-center justify-center transition-all"
      >
        ❮
      </button>
      <button
        onClick={nextSlide}
        className="absolute z-40 top-1/2 right-4 -translate-y-1/2 bg-black/40 hover:bg-black/70 text-white w-10 h-10 rounded-full flex items-center justify-center transition-all"
      >
        ❯
      </button>

      {/* 3. Content Layer */}
      <div className="relative z-20 w-full h-auto lg:h-screen py-24 md:py-32 lg:py-0 flex items-center">
        <div className="container mx-auto px-10 md:px-16 lg:px-24 grid grid-cols-1 md:grid-cols-2 items-center gap-10">
          
          {/* Left Side: Text */}
          <div className="text-center md:text-left">
            <h1 className="font-bold text-white text-4xl sm:text-5xl lg:text-7xl leading-tight">
              EXCELLENCE <br className="hidden lg:block" /> COLLEGE
            </h1>
            <p className="text-white opacity-90 mt-6 text-sm sm:text-lg max-w-lg mx-auto md:mx-0 leading-relaxed">
              Empowering minds, shaping futures. Join a community of innovators, 
              thinkers, and leaders committed to excellence in education and research.
            </p>
            <button onClick={() => navigate("/Admissions")} className="group flex items-center gap-3 bg-teal-600 px-8 py-3 rounded-full mt-8 text-white font-medium hover:bg-teal-700 transition-all transform hover:scale-105 mx-auto md:mx-0">
              <span>Explore Programs</span>
              <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
            </button>
          </div>

          {/* Right Side: Image Stack (Hidden on sm, visible on md+) */}
          <div className="relative hidden md:flex justify-center items-center h-[350px] lg:h-[500px]">
            <img
              src={Bg}
              alt=""
              className="absolute w-32 lg:w-56 h-48 lg:h-80 object-cover rounded-xl shadow-2xl -rotate-12 -translate-x-12 lg:-translate-x-20 z-10 border-2 border-white/20"
            />
            <img
              src={Bg1}
              alt=""
              className="absolute w-32 lg:w-56 h-48 lg:h-80 object-cover rounded-xl shadow-2xl rotate-12 translate-x-12 lg:translate-x-20 z-10 border-2 border-white/20"
            />
            <img
              src={Bg2}
              alt=""
              className="absolute w-36 lg:w-64 h-56 lg:h-[400px] object-cover rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-30 border-4 border-white"
            />
          </div>
        </div>
      </div>

      {/* 4. Dot Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-30">
        {images.map((_, i) => (
          <span
            key={i}
            onClick={() => goToSlide(i)}
            className={`cursor-pointer transition-all duration-300 rounded-full ${
              index === i ? "w-8 h-2 bg-white" : "w-2 h-2 bg-white/40"
            }`}
          />
        ))}
      </div>
    </div>
    <div className='flex justify-center gap-5 py-20 lg:gap-10 md:gap-10 sm:gap-5'>
        <div className='text-center'>
          <h1 className='inline-block bg-teal-600 font-bold text-white h-17 w-17 rounded-full place-content-center text-center'>15K+</h1>
          <p className='mt-2 text-md'>Students Enrolled</p>
          </div>
        <div className='text-center'>
          <h1 className='inline-block bg-teal-600 font-bold text-white h-17 w-17 rounded-full place-content-center text-center'>500+</h1>
          <p className='mt-2 text-md'>Expert Faculty</p>
          </div>
        <div className='text-center'>
          <h1 className='inline-block bg-teal-600 font-bold text-white h-17 w-17 rounded-full place-content-center text-center'>50+</h1>
          <p className='mt-2 text-md'>Programs Offered</p>
          </div>
        <div className='text-center'>
          <h1 className='inline-block bg-teal-600 font-bold text-white h-17 w-17 rounded-full place-content-center text-center'>95%</h1>
          <p className='mt-2 text-md'>Placements Rate</p>
          </div>
      </div>
      <div className='pb-20'>
      <h1 className='text-center font-serif text-4xl/15'>(Our Departments)</h1>
      <p className='text-center opacity-85 lg:px-90 md:px-50 px-9'>Explore our diverse academic departments offering cutting-edge programs and research opportunities</p>
      <div className="p-15 justify-items-center grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        <div className="relative group w-70 h-70 hover:scale-103 hover:cursor-pointer hover:transition-all transform">
  <img
    className="w-full h-full rounded-2xl object-cover" src={Dep1} alt=""/>
      <div className="bg-black/40  absolute inset-0 rounded-2xl"></div>

  <div className="absolute bottom-0 px-3 py-5 ">
  <h1 className="text-white text-xl font-bold">
    Computer Science & Engineering
  </h1>
  <p className="text-white text-xs mt-2 opacity-0 group-hover:opacity-100 transition duration-300">Explore cutting-edge technologies, artificial intelligence, machine learning, and software development. Our program prepares students....</p>
  <button className="flex text-teal-500 mt-2 opacity-0 group-hover:opacity-100 transition duration-300">View Programs<FaArrowRight className="mt-2"/></button>
  </div>
</div>
        <div className="relative group w-70 h-70 hover:scale-103 hover:cursor-pointer hover:transition-all transform mt-10 md:mt-0 lg:mt-0">
  <img
    className="w-full h-full rounded-2xl object-cover" src={Dep2} alt=""/>
      <div className="bg-black/40  absolute inset-0 rounded-2xl"></div>

  <div className="absolute bottom-0 px-3 py-5 ">
  <h1 className="text-white text-xl font-bold">
    Business Administration
  </h1>
  <p className="text-white text-xs mt-2 opacity-0 group-hover:opacity-100 transition duration-300">Master the art of leadership, entrepreneurship, finance, and strategic management. Our MBA and undergraduate programs combine....</p>
  <button className="flex text-teal-500 mt-2 opacity-0 group-hover:opacity-100 transition duration-300">View Programs<FaArrowRight className="mt-2"/></button>
  </div>
</div>
        <div className="relative group w-70 h-70 hover:scale-103 hover:cursor-pointer hover:transition-all transform justify-items-center md:col-span-2 md:justify-self-center lg:col-span-1 mt-10 md:mt-10 lg:mt-0">
  <img
    className="w-full h-full rounded-2xl object-cover" src={Dep3} alt=""/>
      <div className="bg-black/40  absolute inset-0 rounded-2xl"></div>

  <div className="absolute bottom-0 px-3 py-5 ">
  <h1 className="text-white text-xl font-bold">
    Mechanical Engineering
  </h1>
  <p className="text-white text-xs mt-2 opacity-0 group-hover:opacity-100 transition duration-300">Design, analyze, and innovate mechanical systems from robotics to renewable energy. Our state-of-the-art labs provide hands-on....</p>
  <button className="flex text-teal-500 mt-2 opacity-0 group-hover:opacity-100 transition duration-300">View Programs<FaArrowRight className="mt-2"/></button>
  </div>
</div>
      </div>
      <div className="flex justify-center">
      <button onClick={() => navigate("/Dep")} className="flex items-center rounded-4xl gap-1 border-2 py-2 px-4 hover:bg-black hover:text-white cursor-pointer">View All Departments<FaArrowRight/></button>
      </div>
      </div>
      <div className="py-20 bg-gray-100">
        <div className="pb-10 lg:ps-25 md:ps-15 ps-5">
        <h1 className="font-serif text-4xl/15">Academic Programs</h1>
        <p>Choose from our comprehensive range of undergraduate and graduate programs</p>
        </div>
        <div className="lg:px-20 md:px-12 px-5 justify-items-center grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          <div className="bg-white rounded-2xl w-80 h-100 hover:shadow-xl">
            <div className="h-57 bg-teal-50 rounded-t-2xl">
            <div className="p-5">
            <img className="rounded-xl" src={Aca1} alt="" />
            </div>
            </div>
            <div className="p-5">
            <p className="text-center">Bachelor of Technology</p>
            <h1 className="text-center font-bold text-xl">4 Years • 160 Credits</h1>
            <div className="flex justify-center mt-2">
            <button className="border rounded-4xl px-10 py-1 hover:bg-black hover:text-white cursor-pointer">Enroll Now</button>
            </div>
            <p className="text-center mt-2 text-xs">$12,000/year</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl w-80 h-100 hover:shadow-xl mt-10 md:mt-0 lg:mt-0">
            <div className="h-57 bg-teal-50 rounded-t-2xl">
            <div className="p-5">
            <img className="rounded-xl" src={Aca2} alt="" />
            </div>
            </div>
            <div className="p-5">
            <p className="text-center">Master of Business Administration</p>
            <h1 className="text-center font-bold text-xl">2 Years • 60 Credits</h1>
            <div className="flex justify-center mt-2">
            <button className="border rounded-4xl px-10 py-1 hover:bg-black hover:text-white cursor-pointer">Enroll Now</button>
            </div>
            <p className="text-center mt-2 text-xs">$18,000/year</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl w-80 h-100 hover:shadow-xl justify-items-center  md:col-span-2 md:justify-self-center lg:col-span-1 mt-10 md:mt-10 lg:mt-0">
            <div className="h-57 bg-teal-50 rounded-t-2xl">
            <div className="p-5">
            <img className="rounded-xl" src={Aca3} alt="" />
            </div>
            </div>
            <div className="p-5">
            <p className="text-center">Bachelor of Science</p>
            <h1 className="text-center font-bold text-xl">3 Years • 120 Credits</h1>
            <div className="flex justify-center mt-2">
            <button className="border rounded-4xl px-10 py-1 hover:bg-black hover:text-white cursor-pointer">Enroll Now</button>
            </div>
            <p className="text-center mt-2 text-xs">$10,000/year</p>
            </div>
          </div>
        </div>
      </div>
      <div className="py-20">
        <h1 className="font-bold text-5xl text-center sm:px-20 md:px-30 lg:px-100">Ready to Start Your Journey?</h1>
        <p className="text-center mt-4 px-20 md:px-30 lg:px-100">Join thousands of students who have transformed their lives through quality education and innovative learning experiences</p>
        <div className="flex justify-center">
        <button onClick={() => navigate("/Admissions")} className="mt-10 bg-yellow-800 text-white px-7 py-3 rounded-4xl hover:bg-yellow-900 cursor-pointer">Apply For Admission</button>
        </div>
        <div className="flex justify-center gap-5 md:gap-13 lg:gap-13 mt-20">
          <div>
            <div className="p-7 rounded-xl bg-gray-100">
            <IoDocumentTextOutline className=" text-5xl text-teal-700" />
            </div>
            <p className="flex justify-center mt-5">Applications</p>
            </div>
          <div>
            <div className="p-7 rounded-xl bg-gray-100">
            <AiOutlineSchedule className=" text-5xl text-teal-700" />
            </div>
            <p className="flex justify-center mt-5">Schedule</p>
            </div>
          <div>
            <div className="p-7 rounded-xl bg-gray-100">
            <GiGraduateCap className=" text-5xl text-teal-700" />
            </div>
            <p className="flex justify-center mt-5">Graduate</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Home;