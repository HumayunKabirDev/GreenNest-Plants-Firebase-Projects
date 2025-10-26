import React, { use } from 'react'

import logo from '../assets/logo.png'
import Container from './Container'
import { FaUserLarge } from "react-icons/fa6";
import { AuthContext } from '../Provider/AuthProvider';
import { Link, NavLink } from 'react-router-dom';
import { IoHomeOutline } from "react-icons/io5";
import { RiTreeLine } from "react-icons/ri";
import { CgProfile } from "react-icons/cg";
import { toast } from 'react-toastify';

const Header = () => {

    const { user, logOut } = use(AuthContext);

    const handleLogout = () => {
        logOut()
            .then(() => {
                toast.success('✅ Logged out successfully!');
            })
            .catch((error) => {
                toast.error('❌ Logout failed: ' + error.message);
            });
    };

    return (
        <div>
            <Container>
                <div className="navbar font-sora flex flex-col md:flex-row">
                    <div className="navbar-start">
                        <div className="dropdown">
                            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                            </div>
                            <ul
                                tabIndex="-1"
                                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-10 mt-3  py-3 w-35 px-5 shadow">
                                <li><NavLink to="/" className={({ isActive }) => isActive ? " text-[#3CB371] border-b-2 border-b-[#004700] font-bold " : "font-semibold "}><IoHomeOutline />Home</NavLink></li>
                                <li><NavLink to="/plants" className={({ isActive }) => isActive ? " text-[#3CB371] border-b-2 border-b-[#004700] font-bold " : "font-semibold "}><RiTreeLine size={18} />Plants</NavLink></li>
                                <li><NavLink to="/myProfilePage" className={({ isActive }) => isActive ? " text-[#3CB371] border-b-2 border-b-[#004700] font-bold " : "font-semibold "}><CgProfile size={18} /> My Profile</NavLink></li>
                            </ul>
                        </div>
                        <div className="flex items-center">
                            <NavLink to={'/'}><img src={logo} alt="" className='w-10' /></NavLink>
                            <h3 className='text-[20px] font-bold bg-gradient-to-r from-[#004700] to-[#3CB371] bg-clip-text text-transparent'>GreenNest</h3>
                        </div>
                    </div>
                    <div className="navbar-center hidden lg:flex">
                        <ul className="menu menu-horizontal px-1">
                            <li><NavLink to="/" className={({ isActive }) => isActive ? " text-[#3CB371] border-b-2 border-b-[#004700] font-bold" : "font-semibold "}><IoHomeOutline />Home</NavLink></li>
                            <li><NavLink to="/plants" className={({ isActive }) => isActive ? " text-[#3CB371] border-b-2 border-b-[#004700] font-bold" : "font-semibold "}><RiTreeLine size={18} />Plants</NavLink></li>
                            <li><NavLink to="/myProfilePage" className={({ isActive }) => isActive ? " text-[#3CB371] border-b-2 border-b-[#004700] font-bold" : "font-semibold "}><CgProfile size={18} /> My Profile</NavLink></li>
                        </ul>
                    </div>
                    <div className="navbar-end gap-5 flex mt-5 md:mt-0 flex-col md:flex-row w-full">
                        <div className="flex flex-col items-center">
                            <FaUserLarge className='border-3 text-[30px]  p-[2px] text-[#004700] border-[#004700] rounded-full' />
                            <div className=""><small>{user && (
                                <div className="flex items-center gap-2">
                                    <img src={user.photoURL} alt={user.displayName} className="w-8 h-8 rounded-full" />
                                    <span>{user.displayName}</span>
                                </div>
                            )}</small></div>
                        </div>
                        <div className="">
                            {
                                user ? (
                                    <button onClick={handleLogout} className='btn bg-gradient-to-r from-[#004700] to-[#3CB371] text-white px-8 border-0 shadow-md'>Logout</button>
                                ) : (
                                    <Link to={'/auth/login'} className="btn bg-gradient-to-r from-[#004700] to-[#3CB371] text-white px-8 border-0 shadow-md">Login</Link>)
                            }

                        </div>

                    </div>
                </div>
            </Container>
        </div>
    )
}

export default Header
