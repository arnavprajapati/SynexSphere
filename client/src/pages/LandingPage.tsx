import React from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import HeroSection from '../components/sections/HeroSection';
import StatsBar from '../components/sections/StatsBar';
import RoleCards from '../components/sections/RoleCards';
import HowItWorks from '../components/sections/HowItWorks';
import { ChallengeSection } from '../components/sections/ChallengeSection';
import { NoticeBoard } from '../components/sections/NoticeBoard';
import SDGStrip from '../components/sections/SDGStrip';
import UniversityPartners from '../components/sections/UniversityPartners';

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-bg-light overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <StatsBar />
      <RoleCards />
      <HowItWorks />
      <ChallengeSection />
      <NoticeBoard />
      <SDGStrip />
      <UniversityPartners />
      <Footer />
    </div>
  );
};

export default LandingPage;
