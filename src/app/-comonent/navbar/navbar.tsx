"use client"
import { CartContext } from '@/context/cardcontext'
import { signOut, useSession } from 'next-auth/react'
import Link from 'next/link'
import React, { useContext, useState } from 'react'

export default function Navbar() {
  const { data: session } = useSession()
  const [isOpen, setIsOpen] = useState(false) // حالة لفتح وقفل المنيو في الموبايل
  const { number } = useContext(CartContext)!
  function logout() {
    signOut({ callbackUrl: "/login" })
  }

  return (
    <nav className='bg-slate-500 text-white shadow-md'>
      <div className='container mx-auto px-4 py-3 flex flex-wrap justify-between items-center md:w-[90%] lg:w-[80%]'>

        {/* Logo */}
        <Link href="/" className='text-xl font-bold flex items-center gap-2'>
          <i className="fas fa-shopping-cart text-green-400"></i> FreshCard
        </Link>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className='md:hidden block text-2xl focus:outline-none'
        >
          <i className={`fas ${isOpen ? 'fa-times' : 'fa-bars'}`}></i>
        </button>

        {/* Links & Auth */}
        <div className={`${isOpen ? 'block' : 'hidden'} w-full md:flex md:w-auto md:items-center gap-x-6 transition-all duration-300`}>

          <ul className='flex flex-col md:flex-row gap-y-3 md:gap-x-5 mt-4 md:mt-0 items-start md:items-center border-t md:border-none pt-4 md:pt-0'>
            <li><Link href="/" className="hover:text-green-300 transition">Home</Link></li>
            <li><Link href="/product" className="hover:text-green-300 transition">Products</Link></li>
            <li><Link href="/categories" className="hover:text-green-300 transition">Categories</Link></li>
            <li><Link href="/brands" className="hover:text-green-300 transition">Brands</Link></li>
            {session && (
              <li>
                <Link className='relative inline-block hover:text-green-300' href="/cart">
                  Cart
                  {number > 0 && <span className='absolute -top-2 -right-4 bg-red-500 text-white text-[10px] rounded-full size-4 flex justify-center items-center'> {number}</span>}

                </Link>
              </li>
            )}
          </ul>

          <div className='flex flex-col md:flex-row gap-y-4 md:gap-x-4 mt-4 md:mt-0 items-start md:items-center border-t md:border-none pt-4 md:pt-0'>
            {/* Social Icons - مخفية في الموبايل عشان الزحمة وممكن تظهرها عادي */}
            <div className='hidden lg:flex gap-x-3 text-sm'>
              <i className="fa-brands fa-facebook hover:text-blue-400 cursor-pointer"></i>
              <i className="fa-brands fa-instagram hover:text-pink-400 cursor-pointer"></i>
              <i className="fa-brands fa-twitter hover:text-blue-300 cursor-pointer"></i>
            </div>

            <ul className='flex flex-col md:flex-row gap-y-3 md:gap-x-4'>
              {!session ? (
                <>
                  <li><Link href="/login" className="bg-green-600 px-4 py-1 rounded hover:bg-green-700 transition">Login</Link></li>
                  <li><Link href="/register" className="border border-white px-4 py-1 rounded hover:bg-white hover:text-slate-500 transition">Register</Link></li>
                </>
              ) : (
                <>
                  <li className='text-gray-200'>Hi, <span className='font-semibold text-white'>{session?.user?.name}</span></li>
                  <li onClick={logout} className='cursor-pointer text-red-300 hover:text-red-500 font-medium'>
                    SignOut
                  </li>
                </>
              )}
            </ul>
          </div>

        </div>
      </div>
    </nav>
  )
}