import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export const ForgotPasswordForm: React.FC = () => {
  const [identifier, setIdentifier] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Forgot password requested for:', identifier);
    setSubmitted(true);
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

      <p className="text-[12px] text-[#4a4a55] leading-[1.6] mb-5 select-none">
        Forgot your password? Type in the email or username associated with your account and we&apos;ll send you an email to reset it.{' '}
        <Link to="/login" className="text-[#1A3A6B] font-semibold underline underline-offset-2 hover:text-[#FF6B00] transition-colors">
          Back to sign in
        </Link>
      </p>

      {submitted ? (
        <div className="w-full bg-[#f0f0f2] p-4 rounded-lg text-center select-none border border-gray-200">
          <p className="text-[12px] font-bold text-[#1A3A6B] mb-1">Reset link sent!</p>
          <p className="text-[11px] text-gray-600 mb-3">Please check your inbox for instructions.</p>
          <Link
            to="/login"
            className="inline-block text-[11px] font-semibold text-[#FF6B00] hover:underline"
          >
            ← Return to Log in
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="w-full flex flex-col">
          <div className="w-full">
            <input
              type="text"
              required
              placeholder="email or username"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              className="w-full bg-[#f0f0f2] text-[12px] text-gray-900 placeholder:text-gray-400 px-3.5 py-2.5 rounded-t-lg focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#1A3A6B] hover:bg-[#0F2A4F] active:bg-[#0A1F3A] text-white text-[12.5px] font-semibold py-2.5 rounded-b-lg transition-colors cursor-pointer select-none shadow-sm"
          >
            Send Email
          </button>
        </form>
      )}
    </div>
  );
};

export default ForgotPasswordForm;
