import React, { useContext, useState } from 'react'
import { FaRegEye, FaRegEyeSlash  } from "react-icons/fa6";
import { AuthContext } from '../Provider/AuthProvider'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { toast} from 'react-toastify';

const Login = () => {
    const [showPassword, setShowPassword] = useState(false);

    const { signIn } = useContext(AuthContext)
    const location = useLocation();
    console.log(location);
    const navigate = useNavigate()

    const handleLogin = (e) => {
        e.preventDefault();
        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;
        // console.log({ email, password });

        signIn(email, password)
            .then(result => {
                const user = result.user
                console.log(user);
                  toast.success('✅ Login successful!');
                navigate(`${location.state ? location.state : "/"}`)
            })
            .catch((error) => {
                const errorMessage = error.message;
                toast.error(errorMessage)
            })
    }
    return (
        <div className='flex justify-center mt-25 items-center'>
            <div className="card bg-[#f5f5f5] w-full max-w-md font-sora shrink-0 shadow-2xl">
                <form onSubmit={handleLogin} className="card-body ">
                    <h2 className='text-2xl font-marcel font-semibold text-center'>Login Your Account</h2>
                    <fieldset className="fieldset">
                        <label className="label">Email</label>
                        <input name='email' type="email" className="input bg-[#eef0e5] w-full" placeholder="Email" required />
                        <label className="label">Password</label>
                        <div className="relative">
                            <input name='password' type={showPassword ? "text" : "password"} className="input bg-[#eef0e5] w-full" placeholder="Password" required />
                            <span onClick={() => setShowPassword(!showPassword)} className='absolute top-[10px] right-3 text-[#004600]'>
                                {
                                    showPassword ?
                                        <FaRegEye size={24}/>
                                        :
                                        <FaRegEyeSlash size={24} />
                                }
                            </span>
                        </div>
                        <div><button className="link link-hover">Forgot password?</button></div>
                        <button className="btn bg-gradient-to-r from-[#004700] to-[#3CB371] text-white font-semibold mt-4">Login</button>
                    </fieldset>
                    <h2 className='text-center font-semibold'>Dont’t Have An Account ? {" "} <Link className="text-red-500" to={`/auth/register`}>Register</Link></h2>
                </form>
            </div>
        </div>
    )
}

export default Login
