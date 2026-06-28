import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useAuth } from '../context/AuthContext';
import { toast } from 'sonner';

// Registration Validation Schema using Zod
const registerSchema = z.object({
  fullName: z.string().min(5, { message: 'Full Name must be at least 5 characters' }),
  email: z.string().min(15, { message: 'Email is required' }).email({ message: 'Invalid email address' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters' }),
  confirmPassword: z.string().min(6, { message: 'Confirm password is required' }),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match.",
  path: ['confirmPassword'], // targets confirmPassword field for this error
});

export default function Register({ setView }) {
  const { register: registerUser } = useAuth();
  
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data) => {
    const res = await registerUser(data.fullName, data.email, data.password);
    if (res.success) {
      toast.success('Account created successfully!');
      setView('login');
    } else {
      toast.error(res.message || 'Registration failed');
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col justify-center py-12 px-6 lg:px-8 animate-fade-in">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold text-lg">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2" />
            </svg>
          </div>
          <span className="text-xl font-bold text-charcoal">Pollify</span>
        </div>

        <h2 className="text-center text-3xl font-bold text-charcoal tracking-tight">
          Create your account
        </h2>
        <p className="mt-2 text-center text-sm text-muted">
          Start polling your community in seconds.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 border border-gray-200 rounded-xl sm:px-10 shadow-sm">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-charcoal mb-2" htmlFor="fullName">
                Full Name
              </label>
              <input
                id="fullName"
                type="text"
                placeholder="Enter your name"
                {...register('fullName')}
                className={`w-full px-4 py-3 rounded-lg border bg-lightBg text-charcoal focus:outline-none transition duration-150 ${
                  errors.fullName ? 'border-danger focus:ring-1 focus:ring-danger' : 'border-gray-200 focus:border-primary focus:bg-white'
                }`}
              />
              {errors.fullName && (
                <p className="mt-1 text-sm text-danger">{errors.fullName.message}</p>
              )}
            </div>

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
                placeholder="enter your password"
                {...register('password')}
                className={`w-full px-4 py-3 rounded-lg border bg-lightBg text-charcoal focus:outline-none transition duration-150 ${
                  errors.password ? 'border-danger focus:ring-1 focus:ring-danger' : 'border-gray-200 focus:border-primary focus:bg-white'
                }`}
              />
              {errors.password && (
                <p className="mt-1 text-sm text-danger">{errors.password.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold text-charcoal mb-2" htmlFor="confirmPassword">
                Confirm Password
              </label>
              <input
                id="confirmPassword"
                type="password"
                placeholder="Re-enter your password"
                {...register('confirmPassword')}
                className={`w-full px-4 py-3 rounded-lg border bg-lightBg text-charcoal focus:outline-none transition duration-150 ${
                  errors.confirmPassword ? 'border-danger focus:ring-1 focus:ring-danger' : 'border-gray-200 focus:border-primary focus:bg-white'
                }`}
              />
              {errors.confirmPassword && (
                <p className="mt-1 text-sm text-danger flex items-center gap-1">
                  <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <span>{errors.confirmPassword.message}</span>
                </p>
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
                  <span>Creating Account...</span>
                </>
              ) : (
                'Create Account'
              )}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-muted">
            Already have an account?{' '}
            <button
              onClick={() => setView('login')}
              className="text-primary hover:underline font-semibold"
            >
              Sign In
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
