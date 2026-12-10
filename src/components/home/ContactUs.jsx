
import Link from 'next/link'
import React from 'react'
import { FaEnvelope, FaInstagram, FaWhatsapp } from 'react-icons/fa6'
import { FaArrowUpRightFromSquare } from 'react-icons/fa6'

const ContactUs = () => {
  return (
    <section id='contactUs' className="w-full min-h-screen bg-gradient-to-bl from-olive-900 to-lime-800 px-6 md:px-20 py-24">

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">

        {/* Left Side */}
        <div className="text-white">

          <p className="text-sm tracking-[0.4em] text-lime-300 mb-6">
            HAVE A PROJECT IN MIND?
          </p>

          <h1 className="text-5xl md:text-7xl font-bold tracking-wide">
            Contact <span className="text-lime-300">Us.</span>
          </h1>

          <h2 className="text-2xl mt-5 font-semibold">
            Let's Work Together.
          </h2>

          <p className="text-white/70 leading-8 mt-5 max-w-lg">
            Have an idea or a project waiting to come to life?
            Let's turn your vision into a powerful digital experience.
            Get in touch and let's create something amazing.
          </p>

          {/* Contact Details */}
          <div className="mt-12 space-y-7">

            <Link
              href="mailto:krypton.websites@gmail.com"
              className="flex items-center gap-5 group"
            >
              <div className="w-12 h-12 rounded-full bg-black/20 flex items-center justify-center text-xl group-hover:bg-lime-300 group-hover:text-black transition">
                <FaEnvelope />
              </div>

              <div>
                <p className="text-xs text-white/50 tracking-widest">EMAIL</p>
                <p className="text-lg group-hover:text-lime-300 transition">
                  krypton.websites@gmail.com
                </p>
              </div>

              <FaArrowUpRightFromSquare className="ml-auto" />
            </Link>

            <Link
              href="https://instagram.com/krypton.websites"
              target="_blank"
              className="flex items-center gap-5 group"
            >
              <div className="w-12 h-12 rounded-full bg-black/20 flex items-center justify-center text-xl group-hover:bg-lime-300 group-hover:text-black transition">
                <FaInstagram />
              </div>

              <div>
                <p className="text-xs text-white/50 tracking-widest">INSTAGRAM</p>
                <p className="text-lg group-hover:text-lime-300 transition">
                  krypton.websites
                </p>
              </div>

              <FaArrowUpRightFromSquare className="ml-auto" />
            </Link>

            <Link
              href="https://wa.me/91YOURNUMBER"
              target="_blank"
              className="flex items-center gap-5 group"
            >
              <div className="w-12 h-12 rounded-full bg-black/20 flex items-center justify-center text-xl group-hover:bg-lime-300 group-hover:text-black transition">
                <FaWhatsapp />
              </div>

              <div>
                <p className="text-xs text-white/50 tracking-widest">WHATSAPP</p>
                <p className="text-lg group-hover:text-lime-300 transition">
                  Let's Chat
                </p>
              </div>

              <FaArrowUpRightFromSquare className="ml-auto" />
            </Link>

          </div>
        </div>

        {/* Right Side - Contact Form */}
        <div className="bg-black/20 backdrop-blur-xl border border-white/20 rounded-2xl p-7 md:p-10 text-white">

          <h2 className="text-3xl font-semibold mb-2">
            Let's Talk.
          </h2>

          <p className="text-white/60 mb-8">
            Tell me a little about your project.
          </p>

          <form className="space-y-6">

            <div>
              <label className="text-sm mb-2 block">Your Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full bg-black/20 border border-white/20 rounded-lg p-4 outline-none focus:border-lime-300 transition"
              />
            </div>

            <div>
              <label className="text-sm mb-2 block">Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-black/20 border border-white/20 rounded-lg p-4 outline-none focus:border-lime-300 transition"
              />
            </div>

            <div>
              <label className="text-sm mb-2 block">Project Type</label>
              <select
                defaultValue=""
                className="w-full bg-black/20 border border-white rounded-lg p-4 outline-none focus:border-lime-300 transition"
              >
                <option className='bg-black' value="" disabled>Select a service</option>
                <option className='bg-black'>Personal Website</option>
                <option className='bg-black'>E-Commerce Website</option>
                <option className='bg-black'>Admin Dashboard</option>
                <option className='bg-black'>Landing Page</option>
                <option className='bg-black'>Other</option>
              </select>
            </div>

            <div>
              <label className="text-sm mb-2 block">Project Details</label>
              <textarea
                rows="4"
                placeholder="Tell me about your idea..."
                className="w-full bg-black/20 border border-white/20 rounded-lg p-4 outline-none focus:border-lime-300 transition resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-lime-400 text-black font-bold tracking-widest py-4 rounded-lg hover:bg-lime-300 transition"
            >
              SEND MESSAGE ↗
            </button>

          </form>
        </div>

      </div>
    </section>
  )
}

export default ContactUs
