import React from 'react';

export const Loader: React.FC = () => {
  return (
    <div className="bg-gradient-to-r from-blue-50 via-purple-50 to-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
      <div className="flex items-center justify-center space-x-3 mb-4">
        <div className="relative">
          {/* Animated gradient background */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 rounded-full animate-pulse opacity-20"></div>
          
          {/* Main container for dots */}
          <div className="relative flex items-center space-x-1 px-4 py-2">
            {/* Animated dots with physics */}
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0ms', animationDuration: '1.4s' }}></div>
              <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-bounce" style={{ animationDelay: '200ms', animationDuration: '1.4s' }}></div>
              <div className="w-2 h-2 bg-gradient-to-r from-pink-500 to-blue-500 rounded-full animate-bounce" style={{ animationDelay: '400ms', animationDuration: '1.4s' }}></div>
            </div>
          </div>
        </div>
        
        {/* AI text with gradient */}
        <div className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 font-semibold text-lg animate-pulse">
          AI Generating
        </div>
      </div>
      
      {/* Progress bar with gradient */}
      <div className="w-full bg-gray-200 rounded-full h-2 mb-3 overflow-hidden">
        <div className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full animate-pulse relative">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30 animate-ping"></div>
        </div>
      </div>
      
      {/* Status text */}
      <p className="text-center text-gray-600 text-sm">
        <span className="inline-flex items-center">
          <span className="animate-pulse">Analyzing content and generating intelligent summary</span>
          <span className="ml-2 flex space-x-1">
            <span className="w-1 h-1 bg-gray-400 rounded-full animate-ping" style={{ animationDelay: '0ms' }}></span>
            <span className="w-1 h-1 bg-gray-400 rounded-full animate-ping" style={{ animationDelay: '200ms' }}></span>
            <span className="w-1 h-1 bg-gray-400 rounded-full animate-ping" style={{ animationDelay: '400ms' }}></span>
          </span>
        </span>
      </p>
    </div>
  );
};