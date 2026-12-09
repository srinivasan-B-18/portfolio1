
'use client'

import Link from 'next/link'
import React, { useState } from 'react'
import { FaPhoneAlt } from 'react-icons/fa'
import {FaBars, FaXmark } from 'react-icons/fa6'

const Navbar = () => {

    const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="absolute top-0 left-0 z-50 w-full">
        <nav className="flex items-center justify-between px-6 py-6 text-white md:px-12 lg:px-16">

            <Link href="/" className="text-xl font-press tracking-widest text-gray-100">
            Krypton<span className="text-lime-500">.</span>
            </Link>

            <div className="hidden items-center gap-10 font-semibold tracking-widest md:flex">
            <Link href="/" className="transition hover:text-lime-400">Home</Link>
            <Link href="/about" className="transition hover:text-lime-400">About Me</Link>
            </div>

            <div className="flex items-center gap-4">
            <Link
                href="tel:+918838694221"
                aria-label="Call Krypton"
                className="inline-flex rounded-full border border-white/50 p-3 transition duration-300 hover:border-lime-500 hover:bg-lime-500 hover:text-black"
            >
                <FaPhoneAlt />
            </Link>

            <button
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                className="inline-flex rounded-full border border-white/50 p-3 text-xl transition hover:border-lime-500 hover:text-lime-400 md:hidden"
            >
                {menuOpen ? <FaXmark /> : <FaBars />}
            </button>
            </div>
        </nav>

        {menuOpen && (
            <div className="mx-5 rounded-xl border border-white/10 bg-[#080B12]/95 p-6 shadow-xl backdrop-blur-xl md:hidden">
            <div className="flex flex-col gap-6 font-semibold tracking-widest">
                <Link href="/" onClick={() => setMenuOpen(false)} className="transition hover:text-lime-400">
                Home
                </Link>
                <Link href="/about" onClick={() => setMenuOpen(false)} className="transition hover:text-lime-400">
                About Me
                </Link>
            </div>
            </div>
        )}
    </header>
  )
}

export default Navbar
