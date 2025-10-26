import React from 'react'

const PlantTipsCard = ({ tip }) => {

    const { image, title, description } = tip

    return (
        <div className='p-5 bg-[#f5f5f5] text-center md:text-left rounded-[5px] shadow-md md:flex items-center gap-3'>
            <img src={image} alt="" className='w-20 md:w-30 mx-auto md:mx-0' />
            <div className="">
                <h2 className='text-[20px] font-semibold pb-3'>Tips For: <span className='text-[#004700] text-[24px]'>{title}</span></h2>
                <p>{description}</p>
            </div>
        </div>
    )
}

export default PlantTipsCard

