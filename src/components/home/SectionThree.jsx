import { image } from '@/assets/assets'
import Image from 'next/image'
import React from 'react'

const SectionThree = () => {
  return (
    <div className="px-20 py-10 hidden min-h-screen md:block">
        <div className='flex flex-col gap-4'>
            <h1 className='text-5xl font-londrina uppercase font-semibold flex tracking-widest gap-2'><span className='text-lime-500'>W</span>hy <span className='text-lime-500'>C</span>hoose <span className='text-lime-500'>K</span>RYPTON <span className='text-lime-500 transform rotate-12 block'>?</span></h1>
            <p className='text-xl font-semibold tracking-widest text-gray-200'>More Than Just Websites. We Build Digital Experiences.</p>
        </div>

        <div className='grid grid-cols-3 gap-10 py-30'>
            <div className='p-5 border-2 border-gray-400 rounded-tl-4xl flex flex-col gap-4 relative mb-20'>
                <h2 className='text-3xl font-press'>01</h2>
                <h1 className='uppercase tracking-widest font-semibold'>Creative Design</h1>
                <p className='text-gray-200 text-sm capitalize tracking-widest'>Unique, modern and visually engaging designs that make your brand stand out.</p>
                <Image src={image.shape6} width={60} height={60} alt='shape6' className='text-green-600'/>
                <div className='w-30 h-17 border-b-2 border-l-2 border-gray-500 absolute -right-9 -bottom-19'></div>
            </div>
            
            <div className='p-5 border-2 border-gray-400 rounded-br-4xl flex flex-col gap-4 mt-20 relative'>
                <Image src={image.shape8} width={60} height={60} alt='shape6' className='text-green-600'/>
                <h2 className='text-3xl font-press'>02</h2>
                <h1 className='uppercase tracking-widest font-semibold'>Fully Responsive</h1>
                <p className='text-gray-200 text-sm capitalize tracking-widest'>Seamless website experiences across mobiles, tablets and desktops.</p>
                <div className='w-30 h-17 border-t-2 border-l-2 border-gray-500 absolute -right-9 -top-19'></div>
            </div>

            <div className='p-5 border-2 border-gray-400 rounded-tl-4xl flex flex-col gap-4 mb-20 relative'>
                <h2 className='text-3xl font-press'>03</h2>
                <h1 className='uppercase tracking-widest font-semibold'>Performance Focused</h1>
                <p className='text-gray-200 text-sm capitalize tracking-widest'>Fast-loading websites with optimized code and smooth interactions.</p>
                <Image src={image.shape7} width={60} height={60} alt='shape6' className='text-green-600'/>
                <div className='w-0 h-25 border-b-2 border-l-2 border-gray-500 absolute right-20 -bottom-28'></div>
            </div>

            <div className='p-5 border-2 border-gray-400 rounded-tr-4xl flex flex-col gap-4 mb-20'>
                <Image src={image.shape11} width={60} height={60} alt='shape6' className='text-green-600'/>
                <h2 className='text-3xl font-press'>06</h2>
                <h1 className='uppercase tracking-widest font-semibold'>Modern Technology</h1>
                <p className='text-gray-200 text-sm capitalize tracking-widest'>Built with modern technologies to create scalable and reliable websites.</p>
            </div> 

            <div className='p-5 border-2 border-gray-400 rounded-br-4xl flex flex-col gap-4 relative mt-20'>
                <div className='w-26 h-18 border-b-2 border-l-2 border-gray-500 absolute -left-28 bottom-0'></div>
                <h2 className='text-3xl font-press'>05</h2>
                <h1 className='uppercase tracking-widest font-semibold'>Clear Communication</h1>
                <p className='text-gray-200 text-sm capitalize tracking-widest'>Transparent Updates, Collaboration planning and clear project discussions.</p>
                <Image src={image.shape12} width={60} height={60} alt='shape6' className='text-green-600'/>
            </div>

            <div className='p-5 border-2 border-gray-400 rounded-tr-4xl flex flex-col gap-4 mb-20 relative'>
                <div className='w-26 h-18 border-t-2 border-l-2 border-gray-500 absolute -left-28 top-0'></div>
                <Image src={image.shape10} width={60} height={60} alt='shape6' className='text-green-600'/>
                <h2 className='text-3xl font-press'>04</h2>
                <h1 className='uppercase tracking-widest font-semibold'>Ongoing Support</h1>
                <p className='text-gray-200 text-sm capitalize tracking-widest'>Help With Website Updates, maintenance and improvements after launch.</p>
            </div>   
        </div>
    </div>
  )
}

export default SectionThree