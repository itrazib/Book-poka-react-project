import React from 'react';
import { Link, NavLink } from 'react-router';
import './style.css'

const Navbar = () => {
    const links = <>
    
    <NavLink className='btn btn-outline btn-success' to='/'><li className=''>Home</li></NavLink>
    <NavLink className='btn btn-outline btn-success' to='/list_book'><li>Lists Book</li></NavLink>
   <NavLink className='btn btn-outline btn-success' to='/pages_to_read'> <li>Pages to Read</li></NavLink>
    </>
    return (
      <div className="navbar bg-base-100 shadow-sm">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow ">
        {
            links
        }
      </ul>
    </div>
    <a className="btn btn-ghost text-xl">Book Vibe</a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1 items-center space-x-6">
      {
        links
      }
    </ul>
  </div>
  <div className="navbar-end ">
    <a className="btn mr-4 btn-success text-white">Sign In</a>
    <a className="btn btn-info text-white">Sign Up</a>
  </div>
</div>
    );
};

export default Navbar;