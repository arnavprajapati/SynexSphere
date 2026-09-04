import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export const SignupForm: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [sendUpdates, setSendUpdates] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Signup submitted:', { ...formData, sendUpdates });
  };

  return (
    <div className="w-full flex flex-col items-start">
      <div className="mb-6 self-start">
        <Link to="/" className="flex items-center gap-1 select-none">
          <img
            src="https://res.cloudinary.com/dzz1wmydl/image/upload/v1788554334/synexsphere_nzhky9.png"
            alt="SYNEXSPHERE"
            className="h-10 w-auto object-contain"
          />
          <div className="flex flex-col justify-center">
            <span className="font-extrabold tracking-tight leading-tight text-[15px]">
              <span className="text-[#1A3A6B]">SYNEX</span>
              <span className="text-[#FF6B00]">SPHERE</span>
            </span>
            <div className="flex items-center gap-1">
              <span className="block h-px w-2.5 bg-[#1A3A6B] shrink-0"></span>
              <span className="text-[6px] text-[#1A3A6B] font-medium tracking-[0.03em] whitespace-nowrap">
                Societal Innovation Platform
              </span>
              <span className="block h-px w-2.5 bg-[#1A3A6B] shrink-0"></span>
            </div>
          </div>
        </Link>
      </div>

      <h1 className="text-[18px] font-bold text-[#1A3A6B] mb-3.5">
        Create account
      </h1>

      <button
        type="button"
        className="w-full bg-[#f0f0f2] hover:bg-[#e6e6e8] text-[#1A1A2E] text-[12px] font-medium py-2.5 px-3.5 rounded-lg flex items-center justify-between transition-colors cursor-pointer select-none"
      >
        <span>Continue with Google</span>
        <svg className="w-4 h-4 text-gray-600 shrink-0" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032 s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2 C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.761H12.545z" />
        </svg>
      </button>

      <div className="w-full relative my-3.5 text-center select-none">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-200"></div>
        </div>
        <div className="relative flex justify-center">
          <span className="bg-white px-2.5 text-[10.5px] text-gray-400 font-normal">or</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="w-full flex flex-col">
        <div className="w-full">
          <input
            type="email"
            required
            placeholder="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full bg-[#f0f0f2] text-[12px] text-gray-900 placeholder:text-gray-400 px-3.5 py-2.5 rounded-t-lg focus:outline-none border-b border-white/80"
          />
        </div>

        <div className="w-full relative flex items-center bg-[#f0f0f2]">
          <input
            type={showPassword ? 'text' : 'password'}
            required
            placeholder="password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            className="w-full bg-[#f0f0f2] text-[12px] text-gray-900 placeholder:text-gray-400 pl-3.5 pr-12 py-2.5 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 text-[11px] text-[#1A3A6B] hover:text-[#FF6B00] font-medium cursor-pointer select-none transition-colors"
          >
            {showPassword ? 'Hide' : 'Show'}
          </button>
        </div>

        <button
          type="submit"
          className="w-full bg-[#1A3A6B] hover:bg-[#0F2A4F] active:bg-[#0A1F3A] text-white text-[12.5px] font-semibold py-2.5 rounded-b-lg transition-colors cursor-pointer select-none shadow-sm"
        >
          Sign up
        </button>

        <div className="mt-4 w-full">
          <label className="flex items-center gap-2.5 text-[10.5px] text-[#555555] cursor-pointer select-none w-full">
            <button
              type="button"
              onClick={() => setSendUpdates(!sendUpdates)}
              className={`w-3.5 h-3.5 rounded-[3px] flex items-center justify-center transition-colors cursor-pointer shrink-0 ${sendUpdates ? 'bg-[#EEEEEE] text-[#1A3A6B]' : 'bg-[#EEEEEE] text-transparent border border-gray-300'
                }`}
            >
              <svg className="w-2.5 h-2.5" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="2.5 6 5 8.5 9.5 3.5"></polyline>
              </svg>
            </button>
            <span className="flex-1 text-[#555555] text-[10.5px] leading-tight">
              Send me emails with the latest updates from SYNEXSPHERE
            </span>
          </label>
        </div>

        {/* <p className="w-full text-[10.5px] text-[#777777] leading-[1.35] pt-2 select-none">
          By signing up you agree to our{' '}
          <a href="#" className="font-semibold text-[#1A3A6B] hover:text-[#FF6B00] transition-colors">
            Terms of Service
          </a>{' '}
          and{' '}
          <a href="#" className="font-semibold text-[#1A3A6B] hover:text-[#FF6B00] transition-colors">
            Privacy Policy
          </a>
        </p> */}
      </form>

      <div className="w-full mt-6 text-center text-[11.5px] text-[#777777] select-none">
        Already have an account?{' '}
        <Link to="/login" className="text-[#1A3A6B] font-bold hover:text-[#FF6B00] hover:underline transition-colors">
          Log in
        </Link>
      </div>
    </div>
  );
};

export default SignupForm;
