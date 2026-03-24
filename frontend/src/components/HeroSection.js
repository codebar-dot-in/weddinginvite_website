import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Music, VolumeX, ChevronDown } from 'lucide-react';
import { weddingConfig } from '../config/weddingData';

export const HeroSection = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  // Calculate initial countdown value
  const getCountdown = () => {
    const weddingDate = new Date(weddingConfig.weddingDate).getTime();
    const now = new Date().getTime();
    const distance = weddingDate - now;

    if (distance > 0) {
      return {
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      };
    }
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  };

  const [countdown, setCountdown] = useState(getCountdown);

  // Update countdown every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(getCountdown());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const scrollToStory = () => {
    document.getElementById('our-story')?.scrollIntoView({ behavior: 'smooth' });
  };

  const { couple, hero } = weddingConfig;

  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 1024);
  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth < 1024);
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);

  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 800], [0, 160]);
  const contentY = useTransform(scrollY, [0, 800], [0, -60]);

  return (
    <section
      data-testid="hero-section"
      className="relative h-[100svh] w-full overflow-hidden flex flex-col justify-end"
    >
      {/* Background Image — parallax on desktop only */}
      <motion.div
        className="absolute left-0 right-0"
        style={{ top: isMobile ? 0 : '-20%', bottom: isMobile ? 0 : '-20%', y: isMobile ? 0 : bgY }}
      >
        <img
          src={hero.backgroundImage}
          alt="Wedding couple"
          className="w-full h-full object-cover wedding-image-filter md:object-[center_20%]"
          loading="eager"
        />
      </motion.div>

      {/* Gold Vignette — stays fixed to section */}
      <div className="absolute inset-0 gold-vignette" />
      {/* Dark Gradient Overlay — stays fixed to section */}
      <div className="absolute inset-0 hero-gradient" />


      {/* Music Toggle Button */}
      <motion.button
        data-testid="music-toggle"
        onClick={toggleMusic}
        className={`fixed bottom-6 right-6 z-[9999] w-14 h-14 rounded-full flex items-center justify-center touch-target
          ${isPlaying ? 'bg-[#D4AF37] text-[#022C22]' : 'bg-[#022C22]/80 text-[#D4AF37] border border-[#D4AF37]/50'}
          ${isPlaying ? 'music-pulse' : ''} backdrop-blur-sm`}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label={isPlaying ? 'Pause music' : 'Play music'}
      >
        {isPlaying ? <Music className="w-6 h-6" /> : <VolumeX className="w-6 h-6" />}
      </motion.button>

      {/* Audio Element - Using royalty-free wedding music from a public source */}
      <audio
        ref={audioRef}
        src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
        loop
        preload="none"
      />

      {/* Hero Content — parallax on desktop only */}
      <motion.div className="relative z-10 px-6 pb-8 md:pb-16 text-center" style={{ y: isMobile ? 0 : contentY }}>
        {/* We're Getting Married */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-body text-xs md:text-sm uppercase tracking-[0.3em] text-[#F3E5AB] mb-4"
        >
          We're Getting Married
        </motion.p>

        {/* Couple Names */}
        <motion.h1
          data-testid="couple-names"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="font-display fluid-title text-[#FAF9F6] mb-2 drop-shadow-lg"
        >
          {couple.bride.name}
          <span className="font-script text-[#D4AF37] mx-2 md:mx-4 inline-block" style={{ fontSize: '0.7em' }}>
            &
          </span>
          {couple.groom.name}
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="font-script text-2xl md:text-3xl text-[#D4AF37] mb-8"
        >
          {hero.tagline}
        </motion.p>

        {/* Countdown Timer */}
        <motion.div
          data-testid="countdown-timer"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex justify-center gap-3 md:gap-6 mb-8"
        >
          {[
            { value: countdown.days, label: 'Days' },
            { value: countdown.hours, label: 'Hours' },
            { value: countdown.minutes, label: 'Mins' },
            { value: countdown.seconds, label: 'Secs' }
          ].map((item, index) => (
            <div
              key={item.label}
              className="countdown-box rounded-xl px-3 py-2 md:px-5 md:py-3 min-w-[60px] md:min-w-[80px]"
            >
              <span className="font-display text-2xl md:text-4xl text-[#FAF9F6] block">
                {String(item.value).padStart(2, '0')}
              </span>
              <span className="font-body text-[10px] md:text-xs uppercase tracking-wider text-[#D4AF37]">
                {item.label}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Hashtag */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="font-body text-sm text-[#F3E5AB]/80 tracking-wider"
        >
          {hero.hashtag}
        </motion.p>

        {/* Scroll Indicator */}
        <motion.button
          onClick={scrollToStory}
          data-testid="scroll-down-btn"
          className="mt-8 mx-auto block touch-target"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 8, 0] }}
          transition={{ 
            opacity: { duration: 0.8, delay: 1.5 },
            y: { duration: 1.5, repeat: Infinity, ease: "easeInOut" }
          }}
          aria-label="Scroll to Our Story"
        >
          <ChevronDown className="w-8 h-8 text-[#D4AF37]" />
        </motion.button>
      </motion.div>
    </section>
  );
};

export default HeroSection;
