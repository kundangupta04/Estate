import React from 'react'
import {assets} from '../assets/assets'

const Footer = () => {
  return (
    <div className='pt-10 px-4 md:px-20 lg:px-32 bg-gray-900 w-full overflow-hidden' id='Footer'>
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center">
        <div className="w-full md:w-1/3 mb-8 md:mb-0">
            <img src={assets.logo_dark} alt="" />
            <p className='text-gray-400 mt-4'>Find your dream home with us. Trusted Estate experts helping you buy, sell, or rent properties with confidence.</p>
        </div>
        <div className="w-full md:w-1/5 mb-8 md:mb-0">
            <h3 className='text-white text-lg font-bold mb-4'>Company</h3>
            <ul className='flex flex-col gap-2 text-gray-400'>
                <a href="#Header" className='hover:text-white'>Home</a>
                <a href="#About" className='hover:text-white'>About us</a>
                <a href="#Contact" className='hover:text-white'>Contact us</a>
                <a href="#" className='hover:text-white'>Privacy policy</a>
            </ul>
        </div>
        <div className="w-full md:w-1/3">
            <h3 className='text-white text-lg font-bold mb-4'>Subscribe to our newsletter</h3>
            <p className='text-gray-400 mb-4 max-w-80'>The latest news, articles, and resources, sent to your inbox weekly.</p>
            <div className="flex gap-2">
                <input type="email" placeholder='Enter your email' className='p-2 rounded bg-gray-800 text-gray-400 border border-gray-700 focus:outline-none md:w-auto' />
                <button className='py-2 px-4 rounded bg-blue-500 text-white'>Subscribe</button>
            </div>
        </div>
      </div>
      <div className="border-t border-gray-700 py-4 mt-10 text-center text-gray-500">
        Copyright 2025 © Greatstack. All Right Reserved.
      </div>
    </div>
  )
}

export default Footer


// a real state developer website using react js and tailwind css after building this we have deployed it on vercel. header part - beautiful navigation bar one logo some menu items and on sign up button, after that we have these welcome text and two bottons if i scroll this webpage these text are animated , you can see smooth animation,for animation we are using framer motion another section is about section this is also animated , we have added small title description on the left side we have one featured image, and some other information in the right side.lets scroll down we have projects section in this, we have added these projects details as a slider,so in the right side you can see we have a previous and next icon. after that there is customer testimonial section, and then we have this contact us section wher user can enter the name, email address and message , if they click on send message button then admin will receive the user query on the admin mail id, we will also see beautiful notification for this we are using react tostify , and for contact form we are usin web3form. after that here we have this footer, where you can see logo, some text, items and one email subscription form and at the bottom we have copyright message.This webpage is completely responsive
 
