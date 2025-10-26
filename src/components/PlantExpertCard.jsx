import React from 'react'

const PlantExpertCard = ({ expert }) => {

    const { image, name, specialization } = expert
    return (
        <div className='p-5 bg-[#eef0e5] text-center  rounded-[5px] shadow-lg '>
            <img src={image} alt="" className='w-30 h-30 object-cover rounded-full border-3 border-[#006400] mx-auto'/>

            <div className="">
                <h2 className='text-[24px] font-semibold font-marcel text-[#004700]'>Name: {name}</h2>
                <p className='text-gray-500'>Specialization: {specialization}</p>
            </div>
        </div>
    )
}

export default PlantExpertCard
