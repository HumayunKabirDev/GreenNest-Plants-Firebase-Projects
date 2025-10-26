import React from 'react'
import { Link, useLoaderData, useParams } from 'react-router-dom';
import Container from '../components/Container';
import { FcRating } from "react-icons/fc";


const PlantDetails = () => {

  const { id } = useParams();
  const allPlants = useLoaderData();

  const plant = allPlants.find(plan => plan.plantId === Number(id))

  return (
    <div className='bg-[#eef0e5] py-5 '>
      <Container>
        <div className="flex flex-col md:flex-row justify-between items-center font-sora">
          <h2 className='text-2xl text-[#004700] font-marcel font-semibold'> ProviderName : {plant.providerName} </h2>
          <Link to={'/plants'} className="btn py-3 px-6 w-40 font-semibold flex justify-center rounded-[5px] mt-3 text-white bg-gradient-to-r from-[#004700] to-[#3CB371]">Back To Plants</Link>
        </div>
        <div className="flex flex-col md:flex-row gap-10 py-5 px-3 md:px-0">
          <div className="md:w-1/2">
            <img src={plant.image} alt="" className='w-full h-[250px] md:h-[480px] rounded-[10px]' />
          </div>
          <div className="md:w-1/2">
          <h2 className='text-[24px] font-semibold text-[#004600] '>Name: {plant.plantName}</h2>
          <h3 className='text-[20px] font-semibold'>Category : {plant.category}</h3>
          <h4 className='text-[18px] font-medium'>CareLevel : {plant.careLevel}</h4>
            <h3 className='text-[18px] font-semibold font-sora py-3 text-gray-600'>Descriptions: <span className='text-[16px] font-normal'>{plant.description}</span></h3>
            <div className="">
              <p className='font-semibold font-sora text-gray-500'>Price : {plant.price}</p>
              <span className='font-semibold font-sora flex items-center gap-1 text-gray-500 py-3'>Rating: <FcRating/>  {plant.rating}</span>
              <h5 className='font-semibold font-sora text-gray-500'>Stocks : {plant.availableStock}</h5>
            </div>
            <Link to={'/bookNow'} className="btn py-3 px-6 w-40 font-semibold flex justify-center rounded-[5px] mt-3 text-white bg-gradient-to-r from-[#004700] to-[#3CB371]">Book Now</Link>
          </div>
        </div>
      </Container>
    </div>
  )
}

export default PlantDetails
