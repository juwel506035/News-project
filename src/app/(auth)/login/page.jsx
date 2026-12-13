
'use client';
import React from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { authClient } from '@/lib/auth-client';

const LoginPage = () => {
    const {register,handleSubmit, formState: {errors}} = useForm({
        defaultValues: { rememberMe: false },
    });
    const [submitError, setSubmitError] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const handleLogin = async (data) => {
        setSubmitError('');
        try {
            const { error } = await authClient.signIn.email({
                email: data.email,
                password: data.password,
                rememberMe: data.rememberMe,
                callbackURL: '/',
            });

            if (error) {
                setSubmitError(error.message || 'Login failed. Check your email and password.');
                return;
            }

            window.location.assign('/');
        } catch {
            setSubmitError('Could not connect to the server. Please try again.');
        }
    }
    return (
        <div className='container mx-auto min-h-[80vh] flex justify-center items-center bg-slate-100 px-4 py-10'>

            <div className='w-full max-w-md rounded-xl bg-white p-6 shadow-md sm:p-8'>
                <h2 className='font-bold text-3xl text-center mb-6'>Login Your Account</h2>
                {/* //form field */}
                <form onSubmit={handleSubmit(handleLogin)} className='space-y-4' noValidate>
                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">Email Address</legend>
                        <input type="email" {...register("email", { required: true })} className="input w-full" placeholder="Type here email" />
                        {errors.email && <p className="text-sm text-red-600" role="alert">Email is required.</p>}
                    </fieldset>

                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">Password</legend>
                        <div className="relative">
                            <input type={showPassword ? 'text' : 'password'} {...register("password", { required: true })} className="input w-full pr-12" placeholder="Type here password" />
                            <button
                                type="button"
                                onClick={() => setShowPassword((visible) => !visible)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-800"
                                aria-label={showPassword ? 'Hide password' : 'Show password'}
                            >
                                {showPassword ? (
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5"><path strokeLinecap="round" strokeLinejoin="round" d="M3 3l18 18M10.6 10.6a2 2 0 002.8 2.8M9.9 5.2A10.8 10.8 0 0112 5c5 0 8.5 4.2 9.5 6-.4.8-1.4 2.2-3.2 3.5M6.2 6.2C3.9 7.6 2.7 9.5 2.5 11c.4.8 3.9 6 9.5 6 1 0 2-.2 2.9-.5" /></svg>
                                ) : (
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5"><path strokeLinecap="round" strokeLinejoin="round" d="M2.5 12S6 6 12 6s9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z" /><circle cx="12" cy="12" r="2.5" /></svg>
                                )}
                            </button>
                        </div>
                        {errors.password && <p className="text-sm text-red-600" role="alert">Password is required.</p>}
                    </fieldset>
                    <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-700">
                        <input type="checkbox" {...register("rememberMe")} className="checkbox checkbox-sm" />
                        Remember me
                    </label>
                    {submitError && <p className="text-sm text-red-600" role="alert">{submitError}</p>}
                    <button type="submit" className="btn w-full bg-slate-800 text-white">Login</button>
                </form>
                <div>
                    <p className='mt-4'>Don't have an account? <Link href='/register' className='text-blue-500'>Register</Link></p>
                </div>
            </div>

        </div>
    );
};

export default LoginPage;
