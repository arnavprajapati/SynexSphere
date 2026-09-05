import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link, Outlet } from 'react-router-dom';
import OptimizedVideo from '../common/OptimizedVideo';

export const AuthLayout: React.FC = () => {
  return (
    <div className="h-screen max-h-screen w-full flex flex-col lg:flex-row bg-white overflow-hidden">
      {/* Left Panel: Clean Centered Showcase Card */}
      <div className="hidden lg:flex items-center justify-center w-full lg:w-[58%] xl:w-[60%] h-screen bg-gradient-to-br from-[#f8fafc] via-[#f1f5f9] to-[#edf2f7] relative overflow-hidden flex-shrink-0 p-8 xl:p-14">
        <Link
          to="/"
          className="absolute top-6 left-6 z-20 flex items-center gap-1.5 text-gray-700 hover:text-gov-blue bg-white/90 hover:bg-white backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all border border-gray-200/80 shadow-md"
        >
          <ArrowLeft size={13} />
          <span>Home</span>
        </Link>

        <div className="w-full max-w-[560px] aspect-[16/10] bg-white rounded-2xl md:rounded-3xl shadow-xl border border-gray-200/85 overflow-hidden flex items-center justify-center p-3 sm:p-3">
          <OptimizedVideo
            src="https://res.cloudinary.com/dzz1wmydl/video/upload/v1788694601/synexsphere-meaning-english_gubv7s.mp4"
            playbackRate={0.2}
            containerClassName="w-full h-full flex items-center justify-center rounded-xl overflow-hidden"
            className="w-full h-full object-contain object-center"
          />
        </div>

        <div className="absolute inset-y-0 right-0 w-px bg-gray-200/80 pointer-events-none" />
      </div>

      {/* Right Panel: Auth Form */}
      <div className="w-full lg:w-[42%] xl:w-[40%] h-screen overflow-hidden flex flex-col justify-center items-center px-6 py-6 bg-white relative">
        <Link
          to="/"
          className="lg:hidden absolute top-4 left-4 z-20 flex items-center gap-1 text-[#1A3A6B] hover:text-[#FF6B00] text-xs font-semibold"
        >
          <ArrowLeft size={14} />
          <span>Home</span>
        </Link>

        <div className="w-full max-w-[310px] flex flex-col items-center">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
