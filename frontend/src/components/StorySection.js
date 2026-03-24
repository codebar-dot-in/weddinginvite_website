import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { CalendarPlus } from 'lucide-react';
import { weddingConfig } from '../config/weddingData';

export const StorySection = () => {
  const { couple, weddingDate: weddingDateStr, events } = weddingConfig;

  const weddingDate = new Date(weddingDateStr);
  const formattedDate = weddingDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

  const addToCalendar = () => {
    const ceremony = events.find(e => e.title === 'Wedding Ceremony') || events[0];
    const start = new Date(weddingDateStr);
    const end = new Date(start.getTime() + 4 * 60 * 60 * 1000);
    const fmt = (d) => d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    const url = `https://calendar.google.com/calendar/render?action=TEMPLATE` +
      `&text=${encodeURIComponent(`${couple.bride.name} & ${couple.groom.name} Wedding`)}` +
      `&dates=${fmt(start)}/${fmt(end)}` +
      `&location=${encodeURIComponent(ceremony.venueAddress)}` +
      `&details=${encodeURIComponent(ceremony.description)}`;
    if (window.innerWidth >= 1024) {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      window.location.href = url;
    }
  };

  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  // Bride floats down→up, groom up→down as section crosses viewport
  const brideY = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const groomY = useTransform(scrollYProgress, [0, 1], [-60, 60]);
  // Background jaali pattern drifts up slowly
  const bgPatternY = useTransform(scrollYProgress, [0, 1], [0, -50]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  };

  return (
    <section
      ref={sectionRef}
      id="our-story"
      data-testid="story-section"
      className="relative bg-[#F3F0E6] pt-14 pb-8 md:pt-20 md:pb-10 px-6 overflow-hidden"
    >
      {/* Background Pattern — slow parallax layer */}
      <motion.div className="absolute inset-0 jaali-pattern opacity-30" style={{ y: bgPatternY }} />

      <div className="relative max-w-5xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-10 md:mb-14"
        >
          <p className="font-body text-xs uppercase tracking-[0.3em] text-[#999] mb-4">
            Save the Date
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-[#064E3B] tracking-tight mb-4">
            Wedding on {formattedDate}
          </h2>
          <motion.button
            onClick={addToCalendar}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 mt-2 px-6 py-2.5 border border-[#D4AF37] text-[#064E3B] font-body text-sm rounded-full hover:bg-[#D4AF37]/10 transition-colors"
          >
            <CalendarPlus className="w-4 h-4 text-[#D4AF37]" />
            Add to Calendar
          </motion.button>
        </motion.div>

        {/* Side-by-side Photo Layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 mb-20 md:mb-0"
        >
          {/* Bride */}
          <motion.div style={{ y: brideY }}>
          <motion.div variants={itemVariants} className="flex flex-col items-center gap-4">
            <div className="bg-white p-3 md:p-4 shadow-[0_15px_50px_rgba(0,0,0,0.12)] rounded-sm">
              <div className="w-[240px] h-[320px] md:w-[260px] md:h-[340px] overflow-hidden">
                <img
                  data-testid="bride-photo"
                  src={couple.bride.photo}
                  alt={couple.bride.fullName}
                  className="w-full h-full object-cover object-top wedding-image-filter"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="text-center">
              <h3 className="font-display text-4xl md:text-5xl text-[#064E3B] mb-1">
                {couple.bride.name}
              </h3>
              <p className="font-body text-xs uppercase tracking-[0.25em] text-[#374151]">
                The Bride
              </p>
            </div>
          </motion.div>
          </motion.div>

          {/* Ampersand */}
          <motion.div variants={itemVariants}>
            <span
              className="font-script text-6xl md:text-7xl text-[#D4AF37] float-animation"
              style={{ textShadow: '2px 2px 8px rgba(6, 78, 59, 0.1)' }}
            >
              &
            </span>
          </motion.div>

          {/* Groom */}
          <motion.div style={{ y: groomY }}>
          <motion.div variants={itemVariants} className="flex flex-col items-center gap-4">
            <div className="bg-white p-3 md:p-4 shadow-[0_15px_50px_rgba(0,0,0,0.12)] rounded-sm">
              <div className="w-[240px] h-[320px] md:w-[260px] md:h-[340px] overflow-hidden">
                <img
                  data-testid="groom-photo"
                  src={couple.groom.photo}
                  alt={couple.groom.fullName}
                  className="w-full h-full object-cover object-top wedding-image-filter"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="text-center">
              <h3 className="font-display text-4xl md:text-5xl text-[#064E3B] mb-1">
                {couple.groom.name}
              </h3>
              <p className="font-body text-xs uppercase tracking-[0.25em] text-[#374151]">
                The Groom
              </p>
            </div>
          </motion.div>
          </motion.div>
        </motion.div>

        {/* Decorative Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="section-divider max-w-md mx-auto mt-8 md:mt-10"
        />
      </div>
    </section>
  );
};

export default StorySection;
