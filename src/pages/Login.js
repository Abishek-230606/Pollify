import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useAuth } from '../context/AuthContext';
import { toast } from 'sonner';

// Login Validation Schema using Zod
const loginSchema = z.object({
  email: z.string().min(1, { message: 'Email is required' }).email({ message: 'Invalid email address' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters' }),
});

export default function Login({ setView }) {
  const { login } = useAuth();
  
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema)
  });

  const onSubmit = async (data) => {
    const res = await login(data.email, data.password);
    if (res.success) {
      toast.success('Logged in successfully!');
      setView('dashboard');
    } else {
      toast.error(res.message || 'Login failed');
    }
  };

  return (
    <div className="flex min-h-screen bg-white animate-fade-in">
      {/* Left side: Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 sm:px-16 lg:px-24 py-12">
        <div className="max-w-md w-full mx-auto">
          {/* Logo */}
          <div className="flex items-center gap-2 mb-12">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold text-lg">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2" />
              </svg>
            </div>
            <span className="text-xl font-bold text-charcoal">Pollify</span>
          </div>

          <h2 className="text-3xl font-bold text-charcoal mb-2 tracking-tight">Welcome back</h2>
          <p className="text-muted mb-8">Sign in to create polls and cast your vote.</p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-charcoal mb-2" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                type="email"
                placeholder="example@gmail.com"
                {...register('email')}
                className={`w-full px-4 py-3 rounded-lg border bg-lightBg text-charcoal focus:outline-none transition duration-150 ${
                  errors.email ? 'border-danger focus:ring-1 focus:ring-danger' : 'border-gray-200 focus:border-primary focus:bg-white'
                }`}
              />
              {errors.email && (
                <p className="mt-1 text-sm text-danger">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold text-charcoal mb-2" htmlFor="password">
                Password
              </label>
              <input
                id="password"
                type="password"
                placeholder="*************"
                {...register('password')}
                className={`w-full px-4 py-3 rounded-lg border bg-lightBg text-charcoal focus:outline-none transition duration-150 ${
                  errors.password ? 'border-danger focus:ring-1 focus:ring-danger' : 'border-gray-200 focus:border-primary focus:bg-white'
                }`}
              />
              {errors.password && (
                <p className="mt-1 text-sm text-danger">{errors.password.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-primary hover:bg-opacity-90 text-white font-medium py-3 rounded-lg transition duration-200 shadow-sm disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Signing In...</span>
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-muted">
            Don't have an account?{' '}
            <button
              onClick={() => setView('register')}
              className="text-primary hover:underline font-semibold"
            >
              Create one
            </button>
          </p>
        </div>
      </div>

      {/* Right side: Live Preview panel */}
      <div className="hidden lg:flex w-1/2 bg-lightBg items-center justify-center p-12 border-l border-gray-200">
        <div className="max-w-md w-full animate-fade-in">
          <p className="text-sm font-mono text-muted mb-4">{"// Showdown of Pollify"}</p>
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
            {/* Active Poll Card */}
            <div className="flex items-center justify-between mb-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-white bg-emerald-600">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                ACTIVE
              </span>
              <span className="text-sm text-muted">1000 votes</span>
            </div>

            {/* Question */}
            <h3 className="text-xl font-bold text-charcoal mb-6 leading-snug">
              What is your favorite programming language in 2026?
            </h3>

            {/* Live Progress Bars */}
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm font-semibold mb-2">
                  <span className="text-charcoal">JavaScript</span>
                  <span className="text-primary">46%</span>
                </div>
                <div className="w-full bg-lightBg h-3.5 rounded-full overflow-hidden">
                  <div className="bg-primary h-full rounded-full transition-all duration-500" style={{ width: '46%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm font-semibold mb-2">
                  <span className="text-charcoal">Python</span>
                  <span className="text-muted">33%</span>
                </div>
                <div className="w-full bg-lightBg h-3.5 rounded-full overflow-hidden">
                  <div className="bg-primary bg-opacity-40 h-full rounded-full transition-all duration-500" style={{ width: '33%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm font-semibold mb-2">
                  <span className="text-charcoal">C/C++</span>
                  <span className="text-muted">21%</span>
                </div>
                <div className="w-full bg-lightBg h-3.5 rounded-full overflow-hidden">
                  <div className="bg-primary bg-opacity-20 h-full rounded-full transition-all duration-500" style={{ width: '21%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
