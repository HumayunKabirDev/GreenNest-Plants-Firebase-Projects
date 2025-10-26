import React from 'react'
import Container from './Container'
import logo from '../assets/logo-footer.png'

import { FaInstagram, FaFacebookF, FaPinterestP } from "react-icons/fa6";
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
     
    <div className='bg-[#006400] text-white py-12 font-sora px-5'>
      <Container className="flex flex-col md:flex-row justify-between gap-5">
        <div className="">
          <div className="flex items-center gap-2">
            <img src={logo} alt="" className='w-12 h-12 rounded-full' />
            <h3 className='text-[24px] font-semibold'>GreenNest</h3>
          </div>
          <p className='py-4'>Email: www.green@plants.com</p>
          <span>Phone: 978734263</span>
        </div>

        <div className="">
          <h2 className='text-[18px] font-medium pb-5'>Quick Links </h2>
          <ul className='space-y-3'>
            <li>About</li>
            <li>Contact</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        <div className="">
          <h3 className='text-[18px] font-medium pb-5'>Social Media Icons </h3>
          <div className="flex items-center gap-3 ">
            <Link><FaInstagram size={24} /></Link>
            <Link><FaFacebookF size={24} /></Link>
            <Link><FaPinterestP size={24} /></Link>
          </div>
        </div>
      </Container>

     
        <div className="border-t-2 border-gray-500 mt-10">
           <small className='flex justify-center mt-10'>“© 2025 GreenNest. All rights reserved.”</small>
        </div>

    </div>
    

  )
}

export default Footer
