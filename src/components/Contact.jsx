import React, { useState } from 'react'
import { MdOutlinePhone, MdOutlineEmail } from "react-icons/md";
import { CiLocationOn } from "react-icons/ci";

const Contact = () => {

  const [text, setText] = useState("");
    const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [sub, setSub] = useState("");
  const handleSubmit = () => {
    alert("Application Submitted Successfully!");
  
    setName("");
    setEmail("");
    setSub("");
    setText("");
  };

  return (
    <div id='contact'>

      {/* Header */}
      <div className='justify-items-center py-20'>
        <h1 className='font-semibold text-5xl text-center'>Get In Touch</h1>

        <p className='mt-7 text-center px-5 sm:px-10 md:px-20 lg:px-100'>
          Have questions? We're here to help. Reach out to us and we'll respond as soon as possible
        </p>
      </div>

      {/* Layout */}
      <div className='grid grid-cols-1 md:grid-cols-2 gap-6 px-4 sm:px-6 md:px-10'>

  {/* Form Card */}
  <div className='justify-center py-10 w-full max-w-lg shadow-2xl my-10 mx-auto sm:mx-2 md:mx-auto rounded-xl px-4 sm:px-6 md:px-8'>

    <h1 className='text-center font-bold text-2xl sm:text-3xl'>
      Send Us A Message
    </h1>

    <div className='px-2 sm:px-4 md:px-6'>

      {/* Full Name */}
      <div className="relative w-full mt-12">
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
          Your Name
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
          Email Address
        </label>
      </div>

      {/* Select */}
      <div className="relative w-full mt-7">
        <select
          defaultValue=""
          value={sub}
  onChange={(e) => setSub(e.target.value)}
          required
          className="peer w-full border border-gray-400/40 rounded-md px-3 pt-5 pb-2
          outline-none bg-white opacity-50 hover:opacity-100 cursor-pointer">

          <option value="" disabled hidden></option>
          <option>General Inquiry</option>
          <option>Admissions</option>
          <option>Academic Programs</option>
          <option>Financial AID</option>
          <option>Campus Visit</option>
          <option>Other</option>
        </select>

        <label className="absolute left-3 bg-white px-1 text-gray-500
          transition-all duration-200
          top-3 text-base text-gray-400
          peer-focus:-top-2 peer-focus:text-sm peer-focus:text-teal-600
          peer-valid:-top-2 peer-valid:text-sm">
          Subject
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
      </div>

      <span className=" text-sm text-gray-500">
        {text.length}/500 Characters
      </span>

      {/* Button */}
      <div className='flex justify-center mt-7'>
        <button onClick={handleSubmit} className='bg-teal-500 hover:bg-teal-600 cursor-pointer transition-all duration-200 w-full rounded-md py-3 text-white text-sm sm:text-base'>
          Submit Application
        </button>
      </div>

    </div>
  </div>


  {/* Contact Info Card */}
  <div className='justify-center py-10 w-full max-w-lg shadow-2xl my-10 mx-auto sm:mx-2 md:mx-auto rounded-xl px-4 sm:px-6 md:px-8'>

    <h1 className='text-center font-bold text-2xl sm:text-3xl'>Contact Information</h1>

    <div className='flex mt-12 gap-4'>
      <div className='inline-block bg-teal-100 w-13 h-13 rounded-lg'>
        <MdOutlinePhone className='text-3xl text-teal-800 leading-none mt-3 ms-3'/>
      </div>
      <div>
        <p className='font-semibold'>Phone</p>
        <p>+91 9456734834</p>
        <p>+91 9464582023</p>
      </div>
    </div>

    <div className='flex mt-12 gap-4'>
      <div className='inline-block bg-teal-100 w-13 h-13 rounded-lg'>
        <MdOutlineEmail className='text-3xl text-teal-800 leading-none mt-3 ms-3'/>
      </div>
      <div>
        <p className='font-semibold'>Email</p>
        <p>excellence@coe.in</p>
        <p>excellenceclg@gmail.com</p>
      </div>
    </div>

    <div className='flex mt-12 gap-4'>
      <div className='inline-block bg-teal-100 w-13 h-13 rounded-lg'>
        <CiLocationOn className='text-3xl text-teal-800 leading-none mt-3 ms-3'/>
      </div>
      <div>
        <p className='font-semibold'>Address</p>
        <p>Nagercoil, Kanya Kumari,<br />Tamil Nadu, India.</p>
      </div>
    </div>

    <div className='mt-12 bg-teal-50 inline-block p-3 rounded-lg'>
      <h1 className='font-semibold'>Office Hours</h1>
      <p>
        Monday - Friday: 9:00 AM - 5:00 PM <br/>
        Saturday: 10:00 AM - 2:00 PM <br/>
        Sunday: Closed
      </p>
    </div>

  </div>

</div>
    </div>
  )
}

export default Contact