
import React from 'react'
import { FaCode, FaLightbulb, FaRocket } from 'react-icons/fa6'

const About = () => {
  const highlights = [
    {
      icon: <FaLightbulb />,
      title: 'Creative Thinking',
      desc: 'Turning unique ideas into meaningful digital experiences.'
    },
    {
      icon: <FaCode />,
      title: 'Modern Development',
      desc: 'Building responsive websites with clean and modern code.'
    },
    {
      icon: <FaRocket />,
      title: 'Built For Growth',
      desc: 'Creating digital solutions that help businesses move forward.'
    }
  ]

  return (
    <section id="about" className="w-full bg-[#080B12] px-6 py-34 md:px-16 lg:px-24">
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

        {/* Left Content */}
        <div>
          <p className="mb-5 text-sm font-bold tracking-[0.3em] text-lime-500">
            ABOUT KRYPTON
          </p>

          <h2 className="font-heading text-4xl leading-tight text-white md:text-5xl lg:text-6xl">
            We Turn Ideas Into
            <span className="block text-lime-500">Digital Reality.</span>
          </h2>

          <p className="mt-8 max-w-xl text-base leading-8 text-gray-400 md:text-lg">
            KRYPTON Digital Studio is focused on creating modern websites
            and digital experiences that help businesses build a strong
            online presence. We combine creative design, modern technology,
            and thoughtful development to bring ideas to life.
          </p>

          <p className="mt-5 max-w-xl text-base leading-8 text-gray-400">
            From business websites to e-commerce platforms, every project
            is built with attention to detail, performance, and user experience.
          </p>

          <a
            href="mailto:krypton.websites@gmail.com"
            className="mt-9 inline-flex items-center gap-3 border border-lime-500 px-7 py-4 text-sm font-bold tracking-widest text-lime-400 transition-all duration-300 hover:bg-lime-500 hover:text-black"
          >
            LET'S WORK TOGETHER
            <span>↗</span>
          </a>
        </div>

        {/* Right Content */}
        <div className="relative">
          <div className="absolute -right-5 -top-5 h-32 w-32 border-r-2 border-t-2 border-lime-500/60" />
          <div className="absolute -bottom-5 -left-5 h-32 w-32 border-b-2 border-l-2 border-lime-500/60" />

          <div className="relative space-y-4 border border-white/10 bg-white/[0.03] p-6 md:p-10">
            <div className="mb-8">
              <span className="text-xs font-bold tracking-[0.3em] text-lime-500">
                WHAT DEFINES US
              </span>
              <h3 className="mt-3 text-3xl font-bold text-white">
                Beyond The Ordinary<span className="text-lime-500">.</span>
              </h3>
            </div>

            {highlights.map((item, index) => (
              <div
                key={index}
                className="group flex gap-5 border-b border-white/10 py-6 last:border-none"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-lime-500/30 text-xl text-lime-500 transition-all group-hover:bg-lime-500 group-hover:text-black">
                  {item.icon}
                </div>

                <div>
                  <h4 className="text-lg font-bold text-white">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-sm leading-6 text-gray-400">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}

export default About
