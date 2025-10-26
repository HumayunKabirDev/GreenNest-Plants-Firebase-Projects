import React, { useContext, useState } from 'react'
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa6";
import { AuthContext } from '../Provider/AuthProvider'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'

const Register = () => {
    const [showPassword, setShowPassword] = useState(false);

    const { createUser, setUser, updateUser } = useContext(AuthContext)

    const handleRegister = (e) => {
        e.preventDefault();
        // console.log(e.target);
        const form = e.target;
        const name = form.name.value;
        const photo = form.photo.value;
        const email = form.email.value;
        const password = form.password.value;
        console.log(name, photo, email, password);
        createUser(email, password)
            .then(result => {
                const user = result.user
                updateUser({ displayName: name, photoURL: photo })
                    .then(() => {
                        setUser({ ...user, displayName: name, photoURL: photo });
                        toast.success('🎉 Registration successful!');
                        form.reset();
                    })
                    .catch((error) => {
                        console.log(error)
                        toast.error('❌ Error update Registration')
                        setUser(user);
                    })
            })
            .catch((error) => {
                const errorCode = error.code;
                const errorMessage = error.message;
                toast.error(`❌ ${errorCode} - ${errorMessage}`);
            });

    }

    return (
        <div className='flex justify-center mt-15 items-center'>
            <div className="card bg-[#f5f5f5] w-full max-w-md font-sora shrink-0 shadow-2xl">
                <form onSubmit={handleRegister} className="card-body ">
                    <h2 className='text-2xl font-marcel font-semibold text-center'>Register Your Account</h2>
                    <fieldset className="fieldset">
                        <label className="label">Name</label>
                        <input name='name' type="text" className="input bg-[#eef0e5] w-full" placeholder="Enter Your Name" />
                        <label className="label">Photo URL</label>
                        <input name='photo' type="text" className="input bg-[#eef0e5] w-full" placeholder="Enter Your photo URL" />
                        <label className="label">Email</label>
                        <input name='email' type="email" className="input bg-[#eef0e5] w-full" placeholder="Email" />
                        <label className="label">Password</label>
                        <div className="relative">
                            <input name='password' type={showPassword ? "text" : "password"} className="input bg-[#eef0e5] w-full" placeholder="Password" required />
                            <span onClick={() => setShowPassword(!showPassword)} className='absolute top-[10px] right-3 text-[#004600]'>
                                {
                                    showPassword ?
                                        <FaRegEye size={24} />
                                        :
                                        <FaRegEyeSlash size={24} />
                                }
                            </span>
                        </div>
                        <div><a className="link link-hover">Forgot password?</a></div>
                        <button type='submit' className="btn bg-gradient-to-r from-[#004700] to-[#3CB371] text-white font-semibold mt-4">Resister</button>
                    </fieldset>
                    <h2 className='text-center font-semibold'>Already Have An Account ? <Link className="text-red-500" to={`/auth/login`}>login</Link></h2>
                </form>
            </div>
        </div>
    )
}

export default Register
