import Banner from '@/components/home/Banner'
import ContactUs from '@/components/home/ContactUs'
import SectionFive from '@/components/home/SectionFive'
import SectionFour from '@/components/home/SectionFour'
import SectionOne from '@/components/home/SectionOne'
import SectionThree from '@/components/home/SectionThree'
import SectionThreeMobile from '@/components/home/SectionThreeMobile'
import React from 'react'

const page = () => {
  return (
    <div>
      <Banner/>
      <SectionOne/>
      <SectionThree/>
      <SectionThreeMobile/>
      <SectionFour/>
      <SectionFive/>
      <ContactUs/>
    </div>
  )
}

export default page