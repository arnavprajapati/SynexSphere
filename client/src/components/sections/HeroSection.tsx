import { useRef, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';

const HeroSection = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.75;
    }
  }, []);

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.75;
    }
  };

  return (
    <section className="relative w-full bg-white bg-gradient-to-b from-white to-bg-light pt-6 pb-12 md:pt-10 md:pb-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12">
        <div className="w-full md:w-[55%] flex flex-col items-start z-10">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-gov-blue text-white text-xs font-semibold uppercase tracking-wide mb-3">
            Government of Jharkhand Initiative
          </div>

          <h1 className="text-[36px] md:text-[46px] font-bold text-text-dark leading-tight tracking-tight">
            समाज की समस्याएं, विज्ञान का समाधान
          </h1>

          <h2 className="text-lg md:text-xl text-gov-blue font-semibold mt-2">
            Societal Challenges. Academic Solutions.
          </h2>
          <p className="text-sm md:text-base text-gray-600 mt-4 max-w-lg leading-relaxed">
            AI-powered platform connecting citizens of Jharkhand with universities, researchers, and industry partners to solve real-world problems.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-3 mt-6 w-full sm:w-auto">
            <button className="w-full sm:w-auto flex items-center justify-center gap-2 bg-saffron text-white rounded-[6px] px-6 py-3 font-semibold hover:opacity-90 transition-opacity cursor-pointer">
              Submit a Challenge
              <ArrowRight className="w-4 h-4" />
            </button>
            <button className="w-full sm:w-auto flex items-center justify-center border-2 border-gov-blue text-gov-blue rounded-[6px] px-6 py-3 font-semibold hover:bg-gov-blue hover:text-white transition-colors cursor-pointer">
              Explore Open Challenges
            </button>
          </div>
        </div>

        <div className="w-full md:w-[45%] flex justify-center items-center relative z-10">
          <div className="w-full max-w-[400px] md:max-w-[430px] h-[340px] md:h-[420px] rounded-2xl overflow-hidden shadow-2xl bg-white border border-gray-100 flex items-center justify-center">
            <video
              ref={videoRef}
              onLoadedMetadata={handleLoadedMetadata}
              className="w-full h-full object-cover"
              autoPlay
              loop
              muted
              playsInline
              poster=""
            >
              <source
                src="https://res.cloudinary.com/dzz1wmydl/video/upload/v1788599941/SYNEXSPHERE_g8djaw.mp4"
                type="video/mp4"
              />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </div>

      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-gov-blue/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-saffron/5 rounded-full blur-3xl pointer-events-none"></div>
    </section>
  );
};

export default HeroSection;
