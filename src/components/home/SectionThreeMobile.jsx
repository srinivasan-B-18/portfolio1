
'use client'

import { image } from '@/assets/assets'
import Image from 'next/image'
import React, { useState } from 'react'
import { motion } from 'framer-motion'

const SectionThreeMobile = () => {

    const [activeCard, setActiveCard] = useState(null)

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
        <section className="md:hidden relative min-h-screen w-full overflow-hidden bg-[#080B12] px-6 py-20 text-white sm:px-10 md:px-14 lg:px-20 lg:py-28">

            {/* Background glow */}
            <div className="pointer-events-none absolute -left-32 top-40 h-72 w-72 rounded-full bg-lime-500/[0.06] blur-[120px]" />

            {/* Heading */}
            <div className="relative z-10 flex flex-col gap-5">

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false }}
                    transition={{ duration: 0.7 }}
                    className="text-sm font-bold tracking-[0.3em] text-lime-500"
                >
                    WHY WORK WITH US?
                </motion.p>

                <motion.h2
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false }}
                    transition={{ duration: 0.8 }}
                    className="flex flex-wrap items-center gap-2 font-londrina text-4xl font-semibold uppercase tracking-widest sm:text-5xl md:text-6xl"
                >
                    <span className="text-lime-500">W</span>hy
                    <span className="text-lime-500">C</span>hoose
                    <span className="text-lime-500">K</span>RYPTON
                    <span className="text-lime-500">?</span>
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false }}
                    transition={{ duration: 0.8, delay: 0.1 }}
                    className="max-w-2xl text-base font-semibold tracking-wide text-gray-300 sm:text-lg md:text-xl"
                >
                    More Than Just Websites. We Build Digital Experiences.
                </motion.p>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="max-w-2xl text-sm leading-7 text-gray-400 md:text-base"
                >
                    We combine creative thinking, modern technology and thoughtful
                    development to create websites that help businesses stand out and grow.
                </motion.p>

            </div>

            {/* Feature cards */}
            <div className="relative z-10 mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-14">

                {features.map((feature, index) => {

                    const isActive = activeCard === index

                    return (
                        <motion.div
                            key={feature.number}

                            onMouseEnter={() => setActiveCard(index)}
                            onMouseLeave={() => setActiveCard(null)}
                            onClick={() => setActiveCard(isActive ? null : index)}

                            initial={{ opacity: 0, y: 35 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: false, amount: 0.15 }}
                            transition={{
                                duration: 0.7,
                                delay: index * 0.08,
                                ease: [0.22, 1, 0.36, 1]
                            }}

                            animate={{
                                y: isActive ? -8 : 0,
                            }}

                            className={`group relative isolate flex min-h-[280px] cursor-pointer flex-col gap-5 overflow-hidden border border-white/20 bg-[#0D121C] p-6 transition-[border-color,box-shadow] duration-500 hover:border-lime-400/70 hover:shadow-[0_12px_40px_rgba(163,230,53,0.12)] sm:p-8 ${feature.corner} ${feature.position === 'top' ? 'lg:mt-0' : 'lg:mt-12'}`}
                        >

                            {/* Liquid background reveal */}
                            <motion.div
                                initial={false}
                                animate={{
                                    scale: isActive ? 3.5 : 0,
                                    opacity: isActive ? 0.13 : 0,
                                }}
                                transition={{
                                    duration: 0.65,
                                    ease: [0.22, 1, 0.36, 1]
                                }}
                                className="pointer-events-none absolute -bottom-16 -right-16 -z-10 h-40 w-40 rounded-full bg-lime-400 blur-2xl"
                            />

                            {/* Decorative circle */}
                            <motion.div
                                animate={{
                                    scale: isActive ? 1.5 : 1,
                                    rotate: isActive ? 90 : 0,
                                }}
                                transition={{ duration: 0.7 }}
                                className="pointer-events-none absolute -bottom-10 -right-10 -z-10 h-28 w-28 rounded-full border border-lime-400/0 group-hover:border-lime-400/20"
                            />

                            {/* Top row */}
                            <div className="relative flex items-center justify-between">

                                <motion.h3
                                    animate={{
                                        scale: isActive ? 1.15 : 1,
                                        color: isActive ? '#D9F99D' : '#84CC16',
                                    }}
                                    transition={{ duration: 0.4 }}
                                    className="origin-left font-press text-2xl sm:text-3xl"
                                >
                                    {feature.number}
                                </motion.h3>

                                <motion.div
                                    animate={{
                                        rotate: isActive ? 360 : 0,
                                        scale: isActive ? 1.2 : 1,
                                        y: isActive ? -4 : 0,
                                    }}
                                    transition={{
                                        rotate: {
                                            duration: 0.7,
                                            ease: 'easeInOut'
                                        },
                                        scale: {
                                            duration: 0.4
                                        },
                                        y: {
                                            duration: 0.4
                                        }
                                    }}
                                >
                                    <Image
                                        src={feature.icon}
                                        width={60}
                                        height={60}
                                        alt=""
                                        className="h-12 w-12 object-contain sm:h-14 sm:w-14"
                                    />
                                </motion.div>

                            </div>

                            {/* Content */}
                            <div className="relative">

                                <motion.h4
                                    animate={{
                                        color: isActive ? '#A3E635' : '#FFFFFF'
                                    }}
                                    transition={{ duration: 0.35 }}
                                    className="text-lg font-bold uppercase tracking-widest sm:text-xl"
                                >
                                    {feature.title}
                                </motion.h4>

                                <p className="mt-4 text-sm leading-7 tracking-wide text-gray-400 transition-colors duration-500 group-hover:text-gray-200">
                                    {feature.description}
                                </p>

                            </div>

                            {/* Bottom line */}
                            <div className="relative mt-auto h-[2px] w-full overflow-hidden bg-white/10">

                                <motion.div
                                    animate={{
                                        width: isActive ? '100%' : '12%'
                                    }}
                                    transition={{
                                        duration: 0.55,
                                        ease: [0.22, 1, 0.36, 1]
                                    }}
                                    className="h-full bg-lime-400 shadow-[0_0_12px_#A3E635]"
                                />

                            </div>

                        </motion.div>
                    )
                })}

            </div>

        </section>
    )
}

export default SectionThreeMobile
