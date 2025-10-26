import React from 'react'
import Banner from '../components/banner'

import TopRated from '../components/TopRated';
import PlantCareTips from '../components/PlantCareTips';
import PlantExpert from '../components/PlantExpert';
import EcoDecorIdeas from '../components/EcoDecorIdeas';
import { useLoaderData } from 'react-router-dom';

const Home = () => {
  const allData = useLoaderData();

  return (
    <div>
      <Banner />
      <TopRated allData={allData} />
      <PlantCareTips />
      <PlantExpert />
      <EcoDecorIdeas/>
    </div>
  )
}

export default Home
