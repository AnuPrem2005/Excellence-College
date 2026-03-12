import React, { useState } from 'react'
import { FaRegFileAlt } from "react-icons/fa";
import { RiSearchEyeFill, RiMailCheckLine } from "react-icons/ri";
import { MdDone } from "react-icons/md";

const Admissions = () => {

  const [text, setText] = useState("");
  const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [phone, setPhone] = useState("");
const [dep, setDep] = useState("");
const handleSubmit = () => {
  alert("Application Submitted Successfully!");

  setName("");
  setEmail("");
  setPhone("");
  setDep("");
  setText("");
};

  return (
    <div id='admissions'>
      <div className='py-20'>
        <h1 className='font-semibold text-5xl text-center'>Admissions</h1>
        <p className='text-center mt-4 px-20 md:px-30 lg:px-100'>Begin your journey to excellence. Apply now and join a community of innovators, thinkers, and leaders</p>
      </div>
      <div className='px-0 md:px-30 lg:px-20 justify-items-center grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3'>

  <div className='justify-items-center p-5'>
    <div className="p-5 rounded-xl bg-teal-600">
      <FaRegFileAlt className='text-5xl text-white' />
    </div>
    <h1 className='font-bold text-xl mt-4 '>Submit Application</h1>
    <p className='text-center mt-4'>
      Complete the online application form with your academic records and personal statement
    </p>
  </div>

  <div className='justify-items-center p-5'>
    <div className="p-5 rounded-xl bg-teal-600">
      <RiSearchEyeFill className='text-5xl text-white' />
    </div>
    <h1 className='font-bold text-xl mt-4 '>Review Process</h1>
    <p className='text-center mt-4'>
      Our admissions team carefully reviews each application based on merit and potential
    </p>
  </div>

  {/* ✅ third card centered on md */}
  <div className='justify-items-center p-5 md:col-span-2 md:justify-self-center lg:col-span-1'>
    <div className="p-5 rounded-xl bg-teal-600">
      <RiMailCheckLine className='text-5xl text-white' />
    </div>
    <h1 className='font-bold text-xl mt-4 '>Receive Decision</h1>
    <p className='text-center mt-4'>
      Get your admission decision within 2-3 weeks and start your journey with us
    </p>
  </div>

</div>
      <div className="px-4 sm:px-6 md:px-8">   {/* ✅ outer side gap */}

  <div className='justify-center py-10 w-full max-w-2xl shadow-2xl my-10 mx-auto rounded-xl px-4 sm:px-6 md:px-8'>
    <h1 className='text-center font-bold text-2xl sm:text-3xl'>Apply for Admission</h1>

    <div className='px-2 sm:px-4 md:px-6'>

      {/* Full Name */}
      <div className="relative w-full mt-7">
        <input
          type="text"
          placeholder=" "
           value={name}
  onChange={(e) => setName(e.target.value)}
          className="peer w-full border border-gray-400/40 rounded-md px-3 pt-5 pb-2 
          outline-none opacity-50 hover:opacity-100 cursor-text"
        />
        <label className="absolute left-3 -top-2 bg-white px-1 text-sm text-gray-500
          transition-all duration-200
          peer-placeholder-shown:top-3
          peer-placeholder-shown:text-base
          peer-placeholder-shown:text-gray-400
          peer-focus:-top-2
          peer-focus:text-sm
          peer-hover:text-gray-600">
          Full Name
        </label>
      </div>

      {/* Email */}
      <div className="relative w-full mt-7">
        <input
          type="text"
          placeholder=" "
            value={email}
  onChange={(e) => setEmail(e.target.value)}
          className="peer w-full border border-gray-400/40 rounded-md px-3 pt-5 pb-2 
          outline-none opacity-50 hover:opacity-100 cursor-text"
        />
        <label className="absolute left-3 -top-2 bg-white px-1 text-sm text-gray-500
          transition-all duration-200
          peer-placeholder-shown:top-3
          peer-placeholder-shown:text-base
          peer-placeholder-shown:text-gray-400
          peer-focus:-top-2
          peer-focus:text-sm
          peer-hover:text-gray-600">
          Email Address*
        </label>
      </div>

      {/* Phone */}
      <div className="relative w-full mt-7">
        <input
          type="text"
          placeholder=" "
            value={phone}
  onChange={(e) => setPhone(e.target.value)}
          className="peer w-full border border-gray-400/40 rounded-md px-3 pt-5 pb-2 
          outline-none opacity-50 hover:opacity-100 cursor-text"
        />
        <label className="absolute left-3 -top-2 bg-white px-1 text-sm text-gray-500
          transition-all duration-200
          peer-placeholder-shown:top-3
          peer-placeholder-shown:text-base
          peer-placeholder-shown:text-gray-400
          peer-focus:-top-2
          peer-focus:text-sm
          peer-hover:text-gray-600">
          Phone Number
        </label>
      </div>

      {/* Select */}
      <div className="relative w-full mt-7">
        <select
          defaultValue=""
          value={dep}
  onChange={(e) => setDep(e.target.value)}
          required
          className="peer w-full border border-gray-400/40 rounded-md px-3 pt-5 pb-2
          outline-none bg-white opacity-50 hover:opacity-100 cursor-pointer">

          <option value="" disabled hidden></option>

          <option value="civil">B.Tech</option>
          <option value="cse">MBA</option>
          <option value="ece">B.Sc</option>
          <option value="mech">B.A</option>
          <option value="mech">M.Tech</option>
          <option value="mech">PhD</option>
        </select>

        <label className="absolute left-3 bg-white px-1 text-gray-500
          transition-all duration-200
          top-3 text-base text-gray-400
          peer-focus:-top-2 peer-focus:text-sm peer-focus:text-teal-600
          peer-valid:-top-2 peer-valid:text-sm">
          Select Department
        </label>
      </div>

      {/* Message */}
      <div className="relative w-full mt-7">
        <textarea
          maxLength={500}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder=" "
          rows={4}
          className="peer w-full border border-gray-400/40 rounded-md px-3 pt-5 pb-8 
          outline-none resize-none opacity-50 hover:opacity-100 cursor-text"
        />

        <label className="absolute left-3 -top-2 bg-white px-1 text-sm text-gray-500
          transition-all duration-200
          peer-placeholder-shown:top-3
          peer-placeholder-shown:text-base
          peer-placeholder-shown:text-gray-400
          peer-focus:-top-2
          peer-focus:text-sm
          peer-hover:text-gray-600">
          Additional Message (Optional)
        </label>

        <span className="absolute bottom-2 right-3 text-xs text-gray-500">
          {text.length}/500
        </span>
      </div>

      <div className='flex justify-center mt-7'>
        <button onClick={handleSubmit} className='bg-teal-500 hover:bg-teal-600 cursor-pointer transition-all duration-200 w-full rounded-md py-3 text-white text-sm sm:text-base'>
          Submit Application
        </button>
      </div>

    </div>
  </div>

</div>
      <h1 className='text-center font-bold text-3xl py-20'>Admission Requirements</h1>
      <div className='grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 pb-20'>
        <div className='pl-10 md:pl-20 lg:pl-30'>
          <h1 className=' font-bold text-xl'>Undergraduate Programs</h1>
          <div className='flex mt-7 gap-2'>
            <MdDone className='mt-1 text-white bg-teal-600 rounded-full' />
            <p className='opacity-85'>High school diploma or equivalent</p>
          </div>
          <div className='flex mt-7 gap-2'>
            <MdDone className='mt-1 text-white bg-teal-600 rounded-full' />
            <p className='opacity-85'>
              Minimum GPA of 3.0</p>
          </div>
          <div className='flex mt-7 gap-2'>
            <MdDone className='mt-1 text-white bg-teal-600 rounded-full' />
            <p className='opacity-85'>
              SAT/ACT scores (optional)
            </p>
          </div>
          <div className='flex mt-7 gap-2'>
            <MdDone className='mt-1 text-white bg-teal-600 rounded-full' />
            <p className='opacity-85'>
              Letters of recommendation</p>
          </div>
          <div className='flex mt-7 gap-2'>
            <MdDone className='mt-1 text-white bg-teal-600 rounded-full' />
            <p className='opacity-85'>
              Personal statement</p>
          </div>
        </div>
<div className='pl-10 md:pl-20 lg:pl-30'>
            <h1 className='font-bold text-xl mt-10 md:mt-0 lg:mt-0'>Graduate Programs</h1>
          <div className='flex mt-7 gap-2'>
            <MdDone className='mt-1 text-white bg-teal-600 rounded-full' />
            <p className='opacity-85'>
              Bachelor's degree from accredited institution</p>
          </div>
          <div className='flex mt-7 gap-2'>
            <MdDone className='mt-1 text-white bg-teal-600 rounded-full' />
            <p className='opacity-85'>

              Minimum GPA of 3.5</p>
          </div>
          <div className='flex mt-7 gap-2'>
            <MdDone className='mt-1 text-white bg-teal-600 rounded-full' />
            <p className='opacity-85'>

              GRE/GMAT scores (program dependent)
            </p>
          </div>
          <div className='flex mt-7 gap-2'>
            <MdDone className='mt-1 text-white bg-teal-600 rounded-full' />
            <p className='opacity-85'>

              Statement of purpose</p>
          </div>
          <div className='flex mt-7 gap-2'>
            <MdDone className='mt-1 text-white bg-teal-600 rounded-full' />
            <p className='opacity-85'>

              Research experience (preferred)</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Admissions
