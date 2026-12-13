
'use client';
import React from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';

const RegisterPage = () => {
    const {register,handleSubmit, formState: {errors}} = useForm();
    const handleRegister = (data) => {
        console.log(data, "data");
    }
    return (
        <div className='container mx-auto min-h-[80vh] flex justify-center items-center bg-slate-100 px-4 py-10'>

            <div className='w-full max-w-md rounded-xl bg-white p-6 shadow-md sm:p-8'>
                <h2 className='font-bold text-3xl text-center mb-6'>Register Your Account</h2>
                {/* //form field */}
                <form onSubmit={handleSubmit(handleRegister)} className='space-y-4' noValidate>
                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">Name</legend>
                        <input type="text" {...register("name", { required: true })} className="input" placeholder="Type your name" />
                        {errors.name && <p className="text-sm text-red-600" role="alert">Name is required.</p>}
                    </fieldset>

                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">Photo URL</legend>
                        <input
                            type="url"
                            {...register("photoURL", {
                                required: "Photo URL is required.",
                                pattern: {
                                    value: /^https?:\/\/.+/i,
                                    message: "Enter a valid photo URL starting with http:// or https://.",
                                },
                            })}
                            className="input"
                            placeholder="Paste your photo URL"
                        />
                        {errors.photoURL && <p className="text-sm text-red-600" role="alert">{errors.photoURL.message}</p>}
                    </fieldset>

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
                    <button type="submit" className="btn w-full bg-slate-800 text-white">Register</button>
                </form>
                <div>
                    <p className='mt-4'>Already have an account? <Link href='/login' className='text-blue-500'>Login</Link></p>
                </div>
            </div>

        </div>
    );
};

export default RegisterPage;
