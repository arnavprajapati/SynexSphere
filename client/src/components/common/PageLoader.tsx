import React from 'react';

export const PageLoader: React.FC = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <div className="h-16 w-full border-b border-gray-100 px-4 md:px-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg animate-shimmer" />
          <div className="w-28 h-6 rounded-md animate-shimmer" />
        </div>
        <div className="hidden md:flex items-center gap-6">
          <div className="w-16 h-4 rounded-md animate-shimmer" />
          <div className="w-16 h-4 rounded-md animate-shimmer" />
          <div className="w-16 h-4 rounded-md animate-shimmer" />
        </div>
        <div className="w-24 h-9 rounded-lg animate-shimmer" />
      </div>

      <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 py-12 flex flex-col items-center gap-6">
        <div className="w-48 h-5 rounded-full animate-shimmer" />
        <div className="w-3/4 max-w-xl h-10 rounded-xl animate-shimmer" />
        <div className="w-1/2 max-w-md h-5 rounded-md animate-shimmer" />

        <div className="flex gap-4 mt-2">
          <div className="w-36 h-11 rounded-xl animate-shimmer" />
          <div className="w-36 h-11 rounded-xl animate-shimmer" />
        </div>

        <div className="w-full max-w-5xl h-72 sm:h-96 rounded-2xl md:rounded-3xl animate-shimmer mt-6" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-5xl mt-8">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex flex-col items-center gap-3 p-4">
              <div className="w-24 h-24 rounded-2xl animate-shimmer" />
              <div className="w-3/4 h-4 rounded-md animate-shimmer" />
              <div className="w-full h-3 rounded-md animate-shimmer" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PageLoader;

