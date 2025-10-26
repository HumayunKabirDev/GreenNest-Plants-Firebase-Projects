import React from 'react'
import Header from '../components/Header'
import Container from '../components/Container'
import { Outlet } from 'react-router-dom'


const AuthLayout = () => {
    return (
        <div className='bg-[#eef0e5] min-h-screen '>
            <Container>
                <header>
                    <Header />
                </header>
                <main>
                    <Outlet />
                </main>
            </Container>
        </div>
    )
}

export default AuthLayout
