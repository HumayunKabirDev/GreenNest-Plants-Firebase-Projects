import React from 'react'
import Container from '../components/Container'
import PlantsCard from './PlantsCard'
import { IoHome } from "react-icons/io5";
import { Link, useLoaderData } from 'react-router-dom';

const Plants = () => {

  const dataPromise = useLoaderData()


  return (
    <div className='px-3'>
      <Container>
        <div className="flex justify-between items-center">
          <h2 className='text-[30px]  font-bold font-marcel mt-5'>All Plants Trees    <span className='text-[#004700] font-sora'>({dataPromise.length})</span></h2>

          <Link to={'/'} className='flex items-center gap-2 text-white btn bg-gradient-to-r from-[#004700] to-[#3CB371]'><IoHome/> Back To Home</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2  lg:grid-cols-4 gap-5 py-5">
          {
            dataPromise.map(data => <PlantsCard key={data.id} data={data}></PlantsCard>)
          }
        </div>
      </Container>
    </div>
  )
}

export default Plants
