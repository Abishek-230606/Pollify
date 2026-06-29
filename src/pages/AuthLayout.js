import React from 'react';
import { Outlet } from 'react-router-dom';
import LivePreview from '../components/LivePreview';

// Auth Layout wrapper
export default function AuthLayout() {
  return (
    <div className="flex min-h-screen bg-white animate-fade-in">
      
      {/* Left side: Form content wrapper */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 sm:px-16 lg:px-24 py-12">
        <div className="max-w-md w-full mx-auto">
          
          {/* Brand Logo */}
          <div className="flex items-center gap-2 mb-12">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold text-lg">
              <svg width="14" height="13" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5">
                <g opacity="0.95">
                  <rect y="5" width="3" height="8" rx="1.5" fill="currentColor"/>
                </g>
                <rect x="5.5" width="3" height="13" rx="1.5" fill="currentColor"/>
                <g opacity="0.85">
                  <rect x="11" y="7" width="3" height="6" rx="1.5" fill="currentColor"/>
                </g>
              </svg>
            </div>
            <span className="text-xl font-bold text-charcoal">Pollify</span>
          </div>

          {/* Child route forms (LoginForm or RegisterForm) will render here */}
          <Outlet />

        </div>
      </div>

      {/* Right side: Shared Live Preview Panel (imported as a component) */}
      <LivePreview />

    </div>
  );
}
