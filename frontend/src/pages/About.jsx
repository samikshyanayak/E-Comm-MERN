import React from 'react'
import { assets } from '../assets/assets'
import Title from '../components/Title'
import NewsletterBox from '../components/NewsletterBox'

const About = () => {
  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={'ABOUT'} text2={'US'} />


      </div>
      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img className='w-full md:max-w-[450px]' src={assets.about_img} alt="" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
        <p>Welcome to Forever!

At Forever, we believe in delivering quality, value, and innovation in everything we do. Founded in [Year], our journey began with a simple idea — to make a difference by offering products and services that truly matter to our customers.</p>
           <p>We are a team of passionate professionals committed to excellence, creativity, and customer satisfaction. Whether it's through our products, services, or support, we strive to exceed expectations and build lasting relationships.</p>
           <b className='text-gray-800ay'>Our Missions</b>
           <p>To provide reliable solutions that enhance everyday life through quality, simplicity, and purpose.</p>
        </div>

      </div>
      <div className='text-xl py-4'>
        <Title text1={'WHY'} text2={'CHOOSE US'} />

      </div>
      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Quality Assurance:</b>
          <p className='text-gray-600'>At Forever, quality is not just a goal—it’s a promise.

We are committed to delivering products and services that meet the highest standards of excellence. Our Quality Assurance (QA) practices are designed to ensure consistency, reliability, and complete customer satisfaction at every stage of our process.</p>

        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Convenience:</b>
          <p className='text-gray-600'>From intuitive services to hassle-free support, everything we offer is designed to make your experience as smooth and stress-free as possible. Whether you’re shopping, booking, or getting support, we’re here to simplify every step.</p>

        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Exceptional Customer Service:</b>
          <p className='text-gray-600'>Our commitment to exceptional customer service means going beyond solving problems. We listen, understand, and respond with empathy, professionalism, and a genuine desire to help.</p>
        </div>
        

      </div>
      <NewsletterBox />
    </div>
  )
}

export default About
