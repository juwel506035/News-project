
'use client';
import React from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';

const LoginPage = () => {
    // professional way
    const {register,handleSubmit, formState: {errors}} = useForm();
    const handleLoginfun= (data) => {
        console.log(data, "data");
        

    }
    console.log(errors,"errors")
    return (
        <div className='container mx-auto  min-h-[80vh] flex justify-center items-center bg-slate-100'>

            <div className='p-4 rounded-xl bg-white'>
                <h2 className='font-bold text-3xl text-center mb-6'>Login Your Account</h2>
                {/* //form field */}
                <form onSubmit={handleSubmit(handleLoginfun)} className='space-y-4'>
                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">Email Address</legend>
                        <input type="email" {...register("email", { required: true })} className="input" placeholder="Type here email" />
                        {errors.email && <p className="text-sm text-red-600" role="alert">Email is required.</p>}
                    </fieldset>

                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">Password</legend>
                        <input type="password" {...register("password", { required: true })} className="input" placeholder="Type here password" />
                        {errors.password && <p className="text-sm text-red-600" role="alert">Password is required.</p>}
                    </fieldset>
                    <button className="btn w-full bg-slate-800 text-white">Login</button>
                </form>
                <div>
                    <p className='mt-4'>Don't have an account? <Link href='/register' className='text-blue-500'>Register</Link></p>
                </div>
            </div>

        </div>
    );
};

export default LoginPage;
