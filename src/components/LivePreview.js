import React from 'react';

// LivePreview component showing the active poll mockup
export default function LivePreview() {
  return (
    <div className="hidden lg:flex w-1/2 bg-lightBg items-center justify-center p-12 border-l border-gray-200">
      <div className="max-w-md w-full animate-fade-in">
        <p className="text-sm font-mono text-muted mb-4">{"// live preview"}</p>
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
          
          {/* Active Poll Status Badge */}
          <div className="flex items-center justify-between mb-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-white bg-emerald-600">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
              ACTIVE
            </span>
            <span className="text-sm text-muted">1000 votes</span>
          </div>

          {/* Poll Question */}
          <h3 className="text-xl font-bold text-charcoal mb-6 leading-snug">
            What is your favorite programming language in 2026?
          </h3>

          {/* Options with Progress Bars */}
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
  );
}
