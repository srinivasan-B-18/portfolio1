
import { image } from '@/assets/assets'
import Image from 'next/image'
import React from 'react'

const SectionOne = () => {
    const services = [
        {
        title: 'Website Design',
        description: 'We create modern, visually engaging website designs that reflect your brand identity and deliver a smooth user experience.',
        icon: image.icon1,
        },
        {
        title: 'Hosting & Security',
        description: 'Reliable hosting and essential security practices help keep your website protected, accessible, and running smoothly.',
        icon: image.icon2,
        },
        {
        title: 'Content Writing',
        description: 'We craft clear, engaging website content that communicates your message and helps visitors understand your business.',
        icon: image.icon3,
        },
        {
        title: 'Website Maintenance',
        description: 'Keep your website updated, secure, and performing well with ongoing maintenance and regular improvements.',
        icon: image.icon4,
        },
    ]

  return (
    <section className="w-full bg-black px-6 py-20 text-white md:px-12 lg:px-20 lg:py-28">

        <div className="relative w-fit">
            <Image
            src={image.shape_g1}
            alt=""
            className="absolute -right-5 -top-5 h-14 w-14 md:h-20 md:w-20"
            />
            <Image
            src={image.shape4}
            alt=""
            className="absolute -bottom-2 -left-3 w-2/3"
            />
            <h1 className="relative p-4 text-4xl font-heading capitalize tracking-widest sm:text-5xl md:text-6xl">
            What We Do.
            </h1>
        </div>

        <div className="mt-16 md:mt-24">
            <p className="mb-4 text-sm font-bold tracking-[0.3em] text-lime-500">
            OUR SERVICES
            </p>

            <h2 className="max-w-3xl text-3xl font-semibold leading-tight tracking-wide md:text-4xl lg:text-5xl">
            Turning Ideas Into
            <span className="text-lime-500"> Digital Experiences.</span>
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-400 md:text-base">
            We provide creative and reliable digital solutions to help businesses
            build their online presence and grow with confidence.
            </p>

            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {services.map((service, index) => (
                <div
                key={service.title}
                className="group relative flex min-h-[340px] flex-col overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] p-7 transition-all duration-500 hover:-translate-y-2 hover:border-lime-500/60 hover:bg-lime-500/[0.05]"
                >
                <span className="absolute right-6 top-5 text-sm font-bold tracking-widest text-white/20 transition group-hover:text-lime-500">
                    0{index + 1}
                </span>

                <div className="flex h-20 w-20 items-center justify-center">
                    <Image
                    src={service.icon}
                    alt={service.title}
                    className="h-16 w-16 object-contain transition duration-500 group-hover:scale-110"
                    />
                </div>

                <div className="relative mt-8">
                    <Image
                    src={image.shape5}
                    alt=""
                    className="absolute -left-3 top-1 w-16 opacity-70"
                    />
                    <h3 className="relative text-lg font-bold tracking-wider md:text-xl">
                    {service.title}
                    </h3>
                </div>

                <p className="mt-5 text-sm leading-7 text-gray-400">
                    {service.description}
                </p>

                <div className="mt-auto pt-8">
                    <div className="h-[2px] w-10 bg-lime-500 transition-all duration-500 group-hover:w-full" />
                </div>
                </div>
            ))}
            </div>
        </div>
    </section>
  )
}

export default SectionOne
