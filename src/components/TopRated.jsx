import React from 'react'
import Container from './Container';
import PlantsCard from '../Pages/PlantsCard';
import { FaArrowRightLong } from "react-icons/fa6";
import { Link } from 'react-router-dom';

const TopRated = ({ allData }) => {

    const topRated = [...allData].sort((a, b) => b.rating - a.rating).slice(0, 8);



    return (
        <div className='pb-5 px-3'>
            <Container>
                <div className="md:flex items-center justify-between">
                      <h2 className='text-2xl font-bold font-marcel mt-10 py-5'>Top Rated Indoor Plants:</h2>
                      <Link to={'/plants'} className='text-[16px] font-medium rounded-[10px] py-3 px-5 bg-gradient-to-r from-[#004700] to-[#3CB371] text-white font-sora flex items-center gap-2 mb-5 md:mb-0'>View All Plants <FaArrowRightLong /></Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                    {
                        topRated.map(data => <PlantsCard key={data.plantId} data={data} />)
                    }
                </div>
            </Container>
        </div>
    )
}

export default TopRated
