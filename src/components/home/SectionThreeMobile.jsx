
import { image } from '@/assets/assets'
import Image from 'next/image'
import React from 'react'

const SectionThreeMobile = () => {
    const features = [
        {
        number: '01',
        title: 'Creative Design',
        description: 'Unique, modern and visually engaging designs that make your brand stand out.',
        icon: image.shape6,
        position: 'top',
        corner: 'rounded-tl-4xl',
        },
        {
        number: '02',
        title: 'Fully Responsive',
        description: 'Seamless website experiences across mobiles, tablets and desktops.',
        icon: image.shape8,
        position: 'bottom',
        corner: 'rounded-br-4xl',
        },
        {
        number: '03',
        title: 'Performance Focused',
        description: 'Fast-loading websites with optimized code and smooth interactions.',
        icon: image.shape7,
        position: 'top',
        corner: 'rounded-tl-4xl',
        },
        {
        number: '04',
        title: 'Modern Technology',
        description: 'Built with modern technologies to create scalable and reliable websites.',
        icon: image.shape11,
        position: 'bottom',
        corner: 'rounded-tr-4xl',
        },
        {
        number: '05',
        title: 'Clear Communication',
        description: 'Transparent updates, collaboration and clear project discussions.',
        icon: image.shape12,
        position: 'top',
        corner: 'rounded-br-4xl',
        },
        {
        number: '06',
        title: 'Ongoing Support',
        description: 'Help with website updates, maintenance and improvements after launch.',
        icon: image.shape10,
        position: 'bottom',
        corner: 'rounded-tr-4xl',
        },
    ]

  return (
    <section className="md:hidden min-h-screen w-full bg-[#080B12] px-6 py-20 text-white sm:px-10 md:px-14 lg:px-20 lg:py-28">

        <div className="flex flex-col gap-5">
            <p className="text-sm font-bold tracking-[0.3em] text-lime-500">
            WHY WORK WITH US?
            </p>

            <h2 className="flex flex-wrap items-center gap-2 font-londrina text-4xl font-semibold uppercase tracking-widest sm:text-5xl md:text-6xl">
            <span className="text-lime-500">W</span>hy
            <span className="text-lime-500">C</span>hoose
            <span className="text-lime-500">K</span>RYPTON
            <span className="text-lime-500">?</span>
            </h2>

            <p className="max-w-2xl text-base font-semibold tracking-wide text-gray-300 sm:text-lg md:text-xl">
            More Than Just Websites. We Build Digital Experiences.
            </p>

            <p className="max-w-2xl text-sm leading-7 text-gray-400 md:text-base">
            We combine creative thinking, modern technology and thoughtful
            development to create websites that help businesses stand out and grow.
            </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-14">

            {features.map((feature) => (
            <div
                key={feature.number}
                className={`group relative flex min-h-[280px] flex-col gap-5 border border-white/20 bg-white/[0.02] p-6 transition-all duration-500 hover:-translate-y-2 hover:border-lime-500/70 hover:bg-lime-500/[0.04] sm:p-8 ${feature.corner} ${feature.position === 'top' ? 'lg:mt-0' : 'lg:mt-12'}`}
            >
                <div className="flex items-center justify-between">
                <h3 className="font-press text-2xl text-lime-500 sm:text-3xl">
                    {feature.number}
                </h3>

                <Image
                    src={feature.icon}
                    width={60}
                    height={60}
                    alt=""
                    className="h-12 w-12 object-contain transition duration-500 group-hover:scale-110 sm:h-14 sm:w-14"
                />
                </div>

                <div>
                <h4 className="text-lg font-bold uppercase tracking-widest sm:text-xl">
                    {feature.title}
                </h4>

                <p className="mt-4 text-sm leading-7 tracking-wide text-gray-400">
                    {feature.description}
                </p>
                </div>

                <div className="mt-auto h-[2px] w-10 bg-lime-500 transition-all duration-500 group-hover:w-full" />

            </div>
            ))}

        </div>
    </section>
  )
}

export default SectionThreeMobile
