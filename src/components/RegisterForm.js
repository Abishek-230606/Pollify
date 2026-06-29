import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'sonner';
import { AlertCircle } from 'lucide-react';

// Registration Validation Schema using Zod
const registerSchema = z.object({
  fullName: z.string().min(5, { message: 'Full Name must be at least 5 characters' }),
  email: z.string().min(1, { message: 'Email is required' }).email({ message: 'Invalid email address' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters' }),
  confirmPassword: z.string().min(6, { message: 'Confirm password is required' }),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match.",
  path: ['confirmPassword'],
});

export default function RegisterForm() {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data) => {
    const res = await registerUser(data.fullName, data.email, data.password);
    if (res.success) {
      toast.success('Account created successfully!');
      reset();
      navigate('/');
    } else {
      toast.error(res.message || 'Registration failed');
    }
  };

  return (
    <>
      <h2 className="text-3xl font-bold text-charcoal mb-2 tracking-tight">Create your account</h2>
      <p className="text-muted mb-8">Start polling your community in seconds.</p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <label className="block text-sm font-semibold text-charcoal mb-2" htmlFor="fullName">
            Full Name
          </label>
          <input
            id="fullName"
            type="text"
            placeholder="Your Name"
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
              <AlertCircle className="w-4 h-4 shrink-0" />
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
          onClick={() => navigate('/login')}
          className="text-primary hover:underline font-semibold"
        >
          Sign In
        </button>
      </p>
    </>
  );
}
