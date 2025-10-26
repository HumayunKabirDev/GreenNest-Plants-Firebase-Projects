import React from 'react'
import Container from './Container'
import PlantExpertCard from './PlantExpertCard';

const experts = [
  { id: 1, name: 'Alice Green', specialization: 'Indoor Plants', image: 'https://i.ibb.co.com/KT0DHqd/KS-Interview-with-Alice-Vincent.jpg' },
  { id: 2, name: 'Bob Fern', specialization: 'Succulents', image: 'https://i.ibb.co.com/DHwChh5x/hq720.jpg' },
  { id: 3, name: 'Cathy Leaf', specialization: 'Orchids', image: 'https://i.ibb.co.com/LDs1wZJC/images.jpg' },
  { id: 4, name: 'David Moss', specialization: 'Herbs', image: 'https://i.ibb.co.com/8LXytfBM/DSC6113.jpg' },
];

const PlantExpert = () => {
  return (
    <div className='bg-[#006400] py-5 pb-5 mt-10 px-3'>
        <Container>
             <h2 className='text-2xl text-white font-bold font-marcel pb-5'>Meet Our Green Experts:</h2>

             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 ">
                {
                  experts.map(expert => <PlantExpertCard key={expert.id} expert={expert}/>)
                }
             </div>
        </Container>
    </div>
  )
}

export default PlantExpert
