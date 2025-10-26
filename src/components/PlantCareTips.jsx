import React from 'react'
import Container from './Container';
import PlantTipsCard from './PlantTipsCard';

const PlantCareTips = () => {

    const careTips = [
        {
            id: 1,
            title: 'Watering',
            description: 'Water your plants 2-3 times a week depending on the season.',
            image: 'https://i.ibb.co.com/pj7dK7Kh/lovepik-watering-the-tree-png-image-401679756-wh1200-removebg-preview.png'
        },
        {
            id: 2,
            title: 'Sunlight',
            description: 'Most indoor plants prefer indirect sunlight for 4-6 hours daily.',
            image: 'https://i.ibb.co.com/sp3tkNV2/pngtree-sunlight-and-plant-growth-nature-illustration-vector-png-image-20969868.png'
        },
        {
            id: 3,
            title: 'Fertilizing',
            description: 'Use liquid fertilizer once a month to keep plants healthy.',
            image: 'https://i.ibb.co.com/BHnmT5Hd/growing-plant-pot-using-fertilizer-agriculture-gardening-sprout-soil-137207073-removebg-preview.png'
        },
    ];

    return (
        <div className='py-10 mt-10  bg-[#eef0e5] px-3 shadow-sm'>
            
            <Container className="">
                <h2 className="text-2xl font-bold font-marcel pb-5">Plant Care Tips:</h2>
                
                    <div className=" grid grid-cols-1 md:grid-cols-3 gap-5">
                        {
                            careTips.map(tip => <PlantTipsCard key={tip.id} tip={tip} />)
                        }
                    </div>
            </Container>
        </div>
    )
}

export default PlantCareTips
