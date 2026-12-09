
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import { image } from '@/assets/assets'

const Banner = () => {
  return (
    <section id="home" className="relative min-h-screen w-full overflow-hidden bg-black">

        <Image
            src={image.home_banner}
            alt="Krypton banner"
            fill
            priority
            sizes="100vw"
            className="object-cover"
        />

        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 mx-auto grid min-h-screen max-w-[1600px] grid-cols-1 items-center gap-12 px-6 pb-16 pt-32 text-white sm:px-10 md:px-14 lg:grid-cols-9 lg:gap-6 lg:px-20 lg:pb-10 lg:pt-28">

            <div className="relative flex flex-col gap-5 lg:col-span-5">

            <Image
                src={image.shape2}
                alt=""
                className="absolute -left-5 -top-12 -z-10 w-16 sm:-left-10 sm:w-24 lg:-left-20 lg:w-[120px]"
            />

            <Image
                src={image.shape3}
                alt=""
                className="absolute bottom-20 right-5 -z-10 w-6 sm:right-20 lg:right-40"
            />

            <p className="text-sm font-bold uppercase tracking-[0.3em] text-lime-500">
                Welcome To Krypton Digital Studio
            </p>

            <h1 className="font-heading text-5xl uppercase leading-tight sm:text-6xl md:text-7xl xl:text-8xl">
                I<span className="text-lime-500">'</span>m Srinivasan
            </h1>

            <h2 className="w-fit rounded-full border border-lime-500/40 bg-lime-500/5 px-5 py-2 text-xs font-semibold uppercase tracking-widest text-lime-400 sm:text-sm">
                Independent Web Developer
            </h2>

            <p className="text-2xl font-semibold leading-snug sm:text-3xl md:text-4xl">
                I Build Digital Experiences
                <br className="hidden sm:block" />
                <span className="text-lime-500"> That Move Your Business Forward.</span>
            </p>

            <p className="text-base font-medium text-gray-300 sm:text-lg">
                Let's create something amazing together.
            </p>

            <div className="mt-4 flex flex-wrap gap-4">
                <Link
                href="#contact"
                className="rounded-full border border-dashed border-white px-6 py-3 text-sm font-semibold transition-all duration-300 hover:bg-white hover:text-black sm:text-base"
                >
                Get In Touch ↗
                </Link>

                <Link
                href="#projects"
                className="rounded-full border-2 border-lime-500 bg-lime-500 px-6 py-3 text-sm font-semibold text-black transition-all duration-300 hover:bg-transparent hover:text-white sm:text-base"
                >
                View My Work ↗
                </Link>
            </div>
            </div>

            <div className="relative mx-auto w-full max-w-[380px] lg:col-span-4 lg:max-w-none">

            <Image
                src={image.shape1}
                alt=""
                className="absolute -right-2 -top-8 -z-10 w-24 sm:w-36 lg:right-0 lg:w-[200px]"
            />

            <Image
                src={image.img1}
                alt="Srinivasan - Web Developer"
                priority
                className="relative mx-auto w-full max-w-[350px] object-contain lg:max-w-full"
            />

            </div>

        </div>
    </section>
  )
}

export default Banner
