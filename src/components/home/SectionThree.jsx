'use client'
import { image } from '@/assets/assets'
import Image from 'next/image'
import React from 'react'
import { motion } from "framer-motion"

const SectionThree = () => {

    const cardVariants = {
        initial: {
            borderColor: '#9ca3af',
            scale: .98
        },
        hover: {
            borderColor: '#84cc16',
            scale:1,
        },
    }

    const cardTransition = {
        duration: .7,
        ease: 'easeInOut',
    }

    const numberVariants = {
        initial: { x: 15, opacity: 0, width: 0 },
        hover: { x: 0, opacity: 1, width: 'auto' },
    }

    const numberTransition = {
        duration: 0.5,
        ease: 'easeInOut',
    }

    const iconVariants= {
        animate: {y: [0,6,0]},
    }

    const iconTransition = {
        duration: 2,
        ease: "easeInOut",
        repeat: Infinity,
    }

  return (
    <div className="px-20 py-10 hidden min-h-screen md:block">
        <div className='flex flex-col gap-4'>
            <h1 className='text-5xl font-londrina uppercase font-semibold flex tracking-widest gap-2'><span className='text-lime-500'>W</span>hy <span className='text-lime-500'>C</span>hoose <span className='text-lime-500'>K</span>RYPTON <motion.span 
            animate ={{y:[0, -18, 0]}}
            transition={{
                duration:2,
                repeat: Infinity,
                ease:"easeInOut"
            }}
            className='text-lime-500 transform rotate-12 block'>?</motion.span></h1>
            <p className='text-xl font-semibold tracking-widest text-gray-200'>More Than Just Websites. We Build Digital Experiences.</p>
        </div>

        <div className='grid grid-cols-3 gap-10 py-30'>

            <motion.div
            variants={cardVariants}
            transition={cardTransition}
            initial="initial"
            whileHover="hover"
            className='group p-5 border-2 border-gray-400 rounded-tl-4xl flex flex-col gap-4 relative mb-20'>
                <h2 className='text-3xl font-press'><motion.span
                variants={numberVariants}
                transition={numberTransition}
                className='text-lime-600'>0</motion.span>1</h2>
                <h1 className='uppercase tracking-widest font-semibold'>Creative Design</h1>
                <p className='text-gray-200 text-sm capitalize tracking-widest'>Unique, modern and visually engaging designs that make your brand stand out.</p>
                <motion.div variants={iconVariants} animate="animate" transition={iconTransition}>
                    <Image src={image.shape6} width={60} height={60} alt='shape6' className='text-green-600'/>
                </motion.div>
                <div className='w-30 h-17 border-b-2 border-l-2 border-gray-500 absolute -right-9 -bottom-19'></div>
            </motion.div>
            
            <motion.div
            variants={cardVariants}
            transition={cardTransition}
            initial="initial"
            whileHover="hover"
            className='p-5 border-2 border-gray-400 rounded-br-4xl flex flex-col gap-4 mt-20 relative'>
                <motion.div variants={iconVariants} animate="animate" transition={iconTransition}>
                    <Image src={image.shape8} width={60} height={60} alt='shape6' className='text-green-600'/>
                </motion.div>
                <h2 className='text-3xl font-press'><motion.span
                variants={numberVariants}
                transition={numberTransition}
                className='text-lime-600'>0</motion.span>2</h2>
                <h1 className='uppercase tracking-widest font-semibold'>Fully Responsive</h1>
                <p className='text-gray-200 text-sm capitalize tracking-widest'>Seamless website experiences across mobiles, tablets and desktops.</p>
                <div className='w-30 h-17 border-t-2 border-l-2 border-gray-500 absolute -right-9 -top-19'></div>
            </motion.div>

            <motion.div
            variants={cardVariants}
            initial='initial'
            transition={cardTransition}
            whileHover="hover"
            className='p-5 border-2 border-gray-400 rounded-tl-4xl flex flex-col gap-4 mb-20 relative'>
                <h2 className='text-3xl font-press'><motion.span
                variants={numberVariants}
                transition={numberTransition}
                className='text-lime-600'>0</motion.span>3</h2>
                <h1 className='uppercase tracking-widest font-semibold'>Performance Focused</h1>
                <p className='text-gray-200 text-sm capitalize tracking-widest'>Fast-loading websites with optimized code and smooth interactions.</p>
                <motion.div variants={iconVariants} animate="animate" transition={iconTransition}>
                    <Image src={image.shape7} width={60} height={60} alt='shape6' className='text-green-600'/>
                </motion.div>
                <div className='w-0 h-25 border-b-2 border-l-2 border-gray-500 absolute right-20 -bottom-28'></div>
            </motion.div>

            <motion.div
            variants={cardVariants}
            initial='initial'
            transition={cardTransition}
            whileHover="hover"
            className='p-5 border-2 border-gray-400 rounded-tr-4xl flex flex-col gap-4 mb-20'>
                <motion.div variants={iconVariants} animate="animate" transition={iconTransition}>
                    <Image src={image.shape11} width={60} height={60} alt='shape6' className='text-green-600'/>
                </motion.div>
                <h2 className='text-3xl font-press'><motion.span
                variants={numberVariants}
                transition={numberTransition}
                className='text-lime-600'>0</motion.span>6</h2>
                <h1 className='uppercase tracking-widest font-semibold'>Modern Technology</h1>
                <p className='text-gray-200 text-sm capitalize tracking-widest'>Built with modern technologies to create scalable and reliable websites.</p>
            </motion.div> 

            <motion.div
            variants={cardVariants}
            initial='initial'
            transition={cardTransition}
            whileHover="hover"
            className='p-5 border-2 border-gray-400 rounded-br-4xl flex flex-col gap-4 relative mt-20'>
                <div className='w-26 h-18 border-b-2 border-l-2 border-gray-500 absolute -left-28 bottom-0'></div>
                <h2 className='text-3xl font-press'><motion.span
                variants={numberVariants}
                transition={numberTransition}
                className='text-lime-600'>0</motion.span>5</h2>
                <h1 className='uppercase tracking-widest font-semibold'>Clear Communication</h1>
                <p className='text-gray-200 text-sm capitalize tracking-widest'>Transparent Updates, Collaboration planning and clear project discussions.</p>
                <motion.div variants={iconVariants} animate="animate" transition={iconTransition}>
                    <Image src={image.shape12} width={60} height={60} alt='shape6' className='text-green-600'/>
                </motion.div>
            </motion.div>

            <motion.div 
            variants={cardVariants}
            initial='initial'
            transition={cardTransition}
            whileHover="hover"
            className='p-5 border-2 border-gray-400 rounded-tr-4xl flex flex-col gap-4 mb-20 relative'>
                <div className='w-26 h-18 border-t-2 border-l-2 border-gray-500 absolute -left-28 top-0'></div>
                <motion.div variants={iconVariants} animate="animate" transition={iconTransition}>
                    <Image src={image.shape10} width={60} height={60} alt='shape6' className='text-green-600'/>
                </motion.div>
                <h2 className='text-3xl font-press'><motion.span
                variants={numberVariants}
                transition={numberTransition}
                className='text-lime-600'>0</motion.span>4</h2>
                <h1 className='uppercase tracking-widest font-semibold'>Ongoing Support</h1>
                <p className='text-gray-200 text-sm capitalize tracking-widest'>Help With Website Updates, maintenance and improvements after launch.</p>
            </motion.div>   
        </div>
    </div>
  )
}

export default SectionThree