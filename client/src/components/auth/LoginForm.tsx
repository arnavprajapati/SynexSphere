import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export const LoginForm: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    identifier: '',
    password: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Login submitted:', formData);
  };

  return (
    <div className="w-full flex flex-col items-start">
      <div className="mb-7 self-start">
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

      <h1 className="text-[18px] font-bold text-[#1A3A6B] mb-4">
        Log in
      </h1>

      <button
        type="button"
        className="w-full bg-[#f0f0f2] hover:bg-[#e6e6e8] text-[#1A1A2E] text-[12px] font-medium py-2.5 px-3.5 rounded-lg flex items-center justify-between transition-colors cursor-pointer select-none"
      >
        <span>Continue with Google</span>
        <svg className="w-4 h-4 text-gray-600 shrink-0" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032 s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2 C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.761H12.545z"/>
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
            type="text"
            required
            placeholder="email or username"
            value={formData.identifier}
            onChange={(e) => setFormData({ ...formData, identifier: e.target.value })}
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
          Log in
        </button>
      </form>

      <div className="w-full mt-4 flex flex-col items-center space-y-2 select-none">
        <button
          type="button"
          className="text-[11px] text-[#666666] hover:text-[#1A3A6B] cursor-pointer transition-colors"
        >
          Use single sign-on
        </button>
        <Link
          to="/forgot-password"
          className="text-[11px] text-[#666666] hover:text-[#FF6B00] cursor-pointer transition-colors"
        >
          Forgot password?
        </Link>
      </div>

      <div className="w-full mt-8 text-center text-[11.5px] text-[#777777] select-none">
        New here?{' '}
        <Link to="/signup" className="text-[#1A3A6B] font-bold hover:text-[#FF6B00] hover:underline transition-colors">
          Create account
        </Link>
      </div>
    </div>
  );
};

export default LoginForm;
