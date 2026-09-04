import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link, Outlet } from 'react-router-dom';

export const AuthLayout: React.FC = () => {
  return (
    <div className="h-screen max-h-screen w-full flex flex-col lg:flex-row bg-white overflow-hidden">
      <div className="hidden lg:block w-full lg:w-[58%] xl:w-[60%] h-screen bg-[#0d1b2e] relative overflow-hidden flex-shrink-0">
        <Link
          to="/"
          className="absolute top-6 left-6 z-20 flex items-center gap-1.5 text-white/90 hover:text-white bg-black/40 hover:bg-black/60 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-medium transition-all border border-white/20 shadow-lg"
        >
          <ArrowLeft size={13} />
          <span>Home</span>
        </Link>

        <video
          src="https://res.cloudinary.com/dzz1wmydl/video/upload/v1788550215/SYNEXSPHERE_t3r6az.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover object-center"
        />

        <div className="absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-black/15 to-transparent pointer-events-none" />
      </div>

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
