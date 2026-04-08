import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { LuMapPin } from "react-icons/lu";
import { FaCaretDown } from "react-icons/fa";
import { FaCartArrowDown } from "react-icons/fa";
import { SignedIn, SignedOut, SignInButton, SignUpButton, UserButton } from '@clerk/clerk-react';
import { ImCross } from "react-icons/im";
import { usecart } from '../context/CartContext';

const Navbar = ({ location, getLocation, opendropDown, setopendropDown }) => {
  const { cartItems } = usecart();
  const toggle = () => {
    setopendropDown(prev => !prev);
  }

  return (
    <div className='bg-white py-3 shadow-2xl px-4 md:px-0'>
      <div className='max-w-6xl mx-auto flex justify-between items-center '>
        {/* Logo Section */}
        <div className='flex items-center gap-6'>
          <Link to={'/'}> <h1 className='font-bold text-3xl'><span className='text-red-500 font-serif'>Z</span>aptor</h1>
          </Link>
          <div className='md:flex hidden items-center cursor-pointer gap-3'>
            <LuMapPin className='text-red-500 text-2xl' />
            <span>{location ?
              <div className='-space-y-2'><p className='text-2xl'>{location.city}</p> <p className='text-xl'>{location.countryName}</p></div>
              : 'Add Address'}</span>
            <FaCaretDown onClick={() => { toggle() }} className='cursor-pointer text-2xl' />
            <div>
              {opendropDown ?
                <div className='absolute top-18 left-60 z-1 bg-gray-100 shadow-2xl flex flex-col gap-3 rounded-md w-60 p-3'>
                  <p className=' p-2 cursor-pointer flex items-center justify-between'>Change Address <span><ImCross onClick={() => { toggle() }} className='text-red-500 cursor-pointer' /></span></p>
                  <button onClick={() => { getLocation() }} className=' px-5 py-2 bg-red-500 text-white rounded-2xl cursor-pointer flex items-center justify-center '>Detect My Location</button>
                </div>
                : ''}

            </div>
          </div>
        </div>
        {/* Menu Section */}
        <nav className='flex gap-7 items-center'>
          <ul className='md:flex hidden items-center gap-8 font-medium text-xl'>
            <NavLink to={'/'} className={({ isActive }) => `${isActive ? 'border-b-3 transition-all border-red-500' : ''}`}> <li>Home</li> </NavLink>
            <NavLink to={'/product'} className={({ isActive }) => `${isActive ? 'border-b-3 transition-all border-red-500' : ''}`}><li>Products</li></NavLink>
            <NavLink to={'/about'} className={({ isActive }) => `${isActive ? 'border-b-3 transition-all border-red-500' : ''}`}><li>About</li></NavLink>
            <NavLink to={'/contact'} className={({ isActive }) => `${isActive ? 'border-b-3 transition-all border-red-500' : ''}`}><li>Contact</li></NavLink>
          </ul>
          <Link to={'/cart'} className='relative'>
            <FaCartArrowDown className='h-8 w-8 ' />
            <span className='absolute bg-red-500 px-2 rounded-full text-white -top-3 -right-3'>{cartItems.length}</span>
          </Link>
          <div className='hidden md:block'>
            <SignedOut>
              <SignInButton className='bg-red-500 cursor-pointer text-white rounded-md px-3 py-1' />
            </SignedOut>
            <SignedIn>
              <UserButton />
            </SignedIn>
          </div>
        </nav>
      </div>
    </div>
  )
}

export default Navbar