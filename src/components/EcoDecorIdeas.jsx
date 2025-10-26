import React from 'react'
import Container from './Container';

const EcoDecorIdeas = () => {

  const decorIdeas = [
    {
      id: 1,
      title: 'Plant Shelf Display',
      image: 'https://i.ibb.co.com/5XyZGZsw/81-KKSM64-TQL-AC-UF894-1000-QL80.jpg',
      description: "Arrange small potted plants on wooden or floating shelves to create a lush vertical display. Mix different heights and pot styles for a cozy, natural look."
    },
    {
      id: 2,
      title: 'Hanging Plants Corner',
      image: 'https://i.ibb.co.com/DPkDKP2f/58558e6c-1cdd-4640-84b5-142fb3e8e710.webp',
      description: "Hang trailing plants like pothos or string of pearls near windows or in corners to add a vibrant green accent without taking up floor space."
    },
    {
      id: 3,
      title: 'Terrarium Table Centerpiece',
      image: 'https://i.ibb.co.com/HTRsJ2Fn/gold-geometric-terrarium-5.webp',
      description: "Use glass terrariums filled with moss, pebbles, and mini succulents as a beautiful and low-maintenance table centerpiece."
    },
    {
      id: 4,
      title: "Windowsill Herb Garden",
      image: "https://i.ibb.co.com/hxQ6Wrkr/PP-Start-Your-Own-Kitchen-Herb-Garden-Indoors-herb-windowsill.jpg",
      description: "Line up small pots of basil, mint, or rosemary along your kitchen windowsill — both decorative and useful for cooking!"
    },
  ];

  return (
    <div className='px-3 py-10'>
      <Container>
        <h2 className="text-2xl font-bold font-marcel pb-5">Eco Decor Ideas</h2>

        <div className="">
          {
            decorIdeas.map((idea, index) => (
              <div key={idea.id} className={`flex flex-col md:flex-row items-center  ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>

                <div className="w-full">
                  <img src={idea.image} alt="" className='h-80 w-full object-cover' />
                </div>
                <div className="w-full">
                  <div className="p-10">
                    <h2 className='text-[30px] font-marcel font-semibold text-[#004700]'>Title: {idea.title}</h2>
                    <p className='text-[18px] py-5 text-gray-500'>{idea.description}</p>
                  </div>
                </div>
              </div>
            ))
          }
        </div>

      </Container>
    </div>
  )
}

export default EcoDecorIdeas

