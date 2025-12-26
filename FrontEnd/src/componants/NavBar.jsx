import React from 'react'
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
  <div className="navbar bg-white shadow-sm fixed z-50 h-20 ">
  <div className="navbar-start ">
    
    <div className="dropdown text-gray-700">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-gray-200 font-bold  text-gray-900  rounded-box z-1 mt-3 w-52 p-4 shadow">
        <li><a href="/">Home</a></li>
      
      <li><a href="/services">Our Services </a></li>
      <li><a href="/enquiry">Enquiry  </a></li>
      <li><a href="/imagegallery">Image gallery </a></li>
      <li><a href="/newuser">New User  </a></li>
      <li><a href="/viewjob">View Job</a></li>
      <li><a href="/login">Login </a></li>
      </ul>
    </div>
    <div className="flex items-center space-x-3">
          {/* Make sure this logo is placed in /public/classic-logo-new.svg */}
          <img 
            src="jobify-icon.png" 
            alt="Logo" 
            className="h-12 w-12 object-contain float-left m-5 "
          />
          <div>
            <div className="font-semibold text-gray-800 text-lg leading-tight">JOBIFY</div>
          </div>
        </div>

  </div>
  <div className="navbar-center hidden lg:flex  ml-100   ">
    <ul className=" menu-horizontal px-1 text-green-900   text-xl gap-10 ">
      <li><a href="/" className='hover:text-gray-900'>Home</a></li>
      
      <li><a href="/services" className='hover:text-gray-900'>Our Services </a></li>
      <li><a href="/enquiry" className='hover:text-gray-900'>Enquiry  </a></li>
      <li><a href="/gallery" className='hover:text-gray-900'>Image gallery </a></li>
      <li><a href="/newuser" className='hover:text-gray-900'>New User  </a></li>
     <li><a href="/viewjob" className='hover:text-gray-900'>View Job</a></li>

    </ul>
  </div>
  <div className="navbar-end">
    <a className="btn bg-transparent text-gray-500 mr-1 hover:bg-gray-300" href="/login">Login</a>
  </div>
</div>
  )
}

export default Navbar
