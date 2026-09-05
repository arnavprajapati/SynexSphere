import React, { useRef, useState, useEffect } from 'react';

interface OptimizedVideoProps {
  src: string;
  poster?: string;
  playbackRate?: number;
  className?: string;
  containerClassName?: string;
}

const getCloudinaryPoster = (videoUrl: string): string | undefined => {
  if (!videoUrl || !videoUrl.includes('res.cloudinary.com')) return undefined;
  return videoUrl
    .replace('/video/upload/', '/video/upload/so_0,f_auto,q_auto/')
    .replace(/\.[^/.]+$/, '.jpg');
};

export const OptimizedVideo: React.FC<OptimizedVideoProps> = ({
  src,
  poster,
  playbackRate = 0.75,
  className = '',
  containerClassName = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isReady, setIsReady] = useState(false);

  const effectivePoster = poster || getCloudinaryPoster(src);

  const applySettingsAndPlay = () => {
    const video = videoRef.current;
    if (video) {
      video.muted = true;
      video.defaultMuted = true;
      video.playbackRate = playbackRate;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Autoplay fallback
        });
      }
    }
  };

  useEffect(() => {
    applySettingsAndPlay();
  }, [playbackRate, src]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        const video = videoRef.current;
        if (video) {
          if (entry.isIntersecting) {
            applySettingsAndPlay();
          } else {
            video.pause();
          }
        }
      },
      {
        root: null,
        rootMargin: '100px',
        threshold: 0.05,
      }
    );

    const currentContainer = containerRef.current;
    if (currentContainer) {
      observer.observe(currentContainer);
    }

    return () => {
      if (currentContainer) {
        observer.unobserve(currentContainer);
      }
    };
  }, [playbackRate]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${containerClassName}`}>
      {!isReady && (
        <div 
          className="absolute inset-0 w-full h-full animate-shimmer rounded-[inherit] z-0" 
          aria-hidden="true"
        />
      )}

      <video
        ref={videoRef}
        src={src}
        onLoadedMetadata={() => {
          setIsReady(true);
          applySettingsAndPlay();
        }}
        onCanPlay={() => {
          setIsReady(true);
          applySettingsAndPlay();
        }}
        onPlay={() => {
          setIsReady(true);
          if (videoRef.current) {
            videoRef.current.playbackRate = playbackRate;
          }
        }}
        onLoadedData={() => setIsReady(true)}
        className={`w-full h-full object-cover transition-opacity duration-300 relative z-10 ${
          isReady ? 'opacity-100' : 'opacity-0'
        } ${className}`}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster={effectivePoster}
      />
    </div>
  );
};

export default OptimizedVideo;
