import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'sonner';

// Login Validation Schema using Zod
const loginSchema = z.object({
  email: z.string().min(1, { message: 'Email is required' }).email({ message: 'Invalid email address' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters' }),
});

export default function LoginForm() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data) => {
    const res = await login(data.email, data.password);
    if (res.success) {
      toast.success('Logged in successfully!');
      reset();
      navigate('/');
    } else {
      toast.error(res.message || 'Login failed');
    }
  };

  return (
    <>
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
          onClick={() => navigate('/signup')}
          className="text-primary hover:underline font-semibold"
        >
          Create one
        </button>
      </p>
    </>
  );
}
