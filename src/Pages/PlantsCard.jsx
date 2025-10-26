import React from 'react'
import { FaStar } from "react-icons/fa6";
import { Link } from 'react-router-dom';





const PlantsCard = ({ data }) => {

  const {plantId, image, plantName, price, rating } = data
  return (
    <div className='p-4 font-sora bg-[#eef0e5] rounded-[5px] shadow-md hover:-translate-y-1 transition-all duration-200'>
      <div className="overflow-hidden rounded-[10px] border-1 border-[#3CB371]">
        <img src={image} alt="" className='w-full transition-transform hover:scale-125 h-50 object-cover ' />
      </div>
      <div className="py-3">
        <h2 className='text-[24px] font-bold text-[#004700]'>{plantName}</h2>
        <div className="flex items-center justify-between">
            <p className='text-[18px] font-semibold text-red-800'>${price}</p>
            <span className='text-[18px] font-semibold text-[#004700] flex items-center gap-1'><FaStar className='text-yellow-500'/> {rating}</span>
        </div>
        <Link to={`/plantDetails/${plantId}`} className="btn py-3 px-8 font-semibold flex justify-center rounded-[5px] mt-3 text-white bg-gradient-to-r from-[#004700] to-[#3CB371]">View Details</Link>
      </div>
    </div>
  )
}

export default PlantsCard
