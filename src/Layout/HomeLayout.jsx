import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { Outlet } from 'react-router-dom'

const HomeLayout = () => {
    return (
        <div className=' bg-[#f5f5f5] min-h-screen flex flex-col'>

            <header >
                <Header></Header>
            </header>
            <main className='flex-grow '>
                <Outlet />
            </main>
            <footer >
                <Footer></Footer>
            </footer>

        </div>
    )
}

export default HomeLayout
