import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Calendar, Clock, MapPin, Shirt } from 'lucide-react';
import { weddingConfig } from '../config/weddingData';

export const EventsTimeline = () => {
  const { events } = weddingConfig;

  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  // Mandala bg drifts up slowly as section passes viewport
  const bgPatternY = useTransform(scrollYProgress, [0, 1], [0, -80]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const openGoogleMaps = (maplocation) => {
    if (window.innerWidth >= 1024) {
      window.open(maplocation, '_blank', 'noopener,noreferrer');
    } else {
      window.location.href = maplocation;
    }
  };

  return (
    <section
      ref={sectionRef}
      id="events"
      data-testid="events-section"
      className="relative bg-[#F3F0E6] pt-8 pb-14 md:pt-10 md:pb-20 px-6 overflow-hidden"
    >
      {/* Background Pattern — slow parallax layer */}
      <motion.div className="absolute inset-0 mandala-pattern opacity-30" style={{ y: bgPatternY }} />

      <div className="relative max-w-3xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-10 md:mb-12"
        >
          <p className="font-body text-xs uppercase tracking-[0.3em] text-[#999] mb-4">
            Wedding Events
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-[#064E3B] tracking-tight">
            Celebration Itinerary
          </h2>
        </motion.div>

        {/* Timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="timeline-line"
        >
          {events.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94], delay: index * 0.1 }}
              className="event-card ml-16 mb-12 last:mb-0"
            >
              <div 
                data-testid={`event-card-${event.id}`}
                className="bg-[#FAF9F6] border border-[#D4AF37]/30 p-6 md:p-8 rounded-2xl shadow-[0_8px_30px_rgb(6,78,59,0.06)] hover:shadow-[0_12px_40px_rgb(6,78,59,0.1)] transition-shadow duration-300"
              >
                {/* Event Header */}
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="font-display text-2xl md:text-3xl text-[#064E3B] mb-1">
                      {event.title}
                    </h3>
                    <p className="font-script text-xl text-[#D4AF37]">
                      {event.subtitle}
                    </p>
                  </div>
                  {/* Dress Code Badge */}
                  <div 
                    data-testid={`dress-code-${event.id}`}
                    className="flex items-center gap-2 bg-[#064E3B]/5 px-4 py-2 rounded-full"
                  >
                    <Shirt className="w-4 h-4 text-[#D4AF37]" />
                    <span className="font-body text-sm text-[#064E3B]">
                      {event.dressCode}
                    </span>
                  </div>
                </div>

                {/* Event Description */}
                <p className="font-body text-base text-[#374151] mb-6 leading-relaxed">
                  {event.description}
                </p>

                {/* Event Details */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-[#D4AF37] flex-shrink-0" />
                    <span className="font-body text-[#064E3B]">{event.date}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-[#D4AF37] flex-shrink-0" />
                    <span className="font-body text-[#064E3B]">{event.time}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-body font-medium text-[#064E3B] block">
                        {event.venue}
                      </span>
                      <span className="font-body text-sm text-[#374151]">
                        {event.venueAddress}
                      </span>
                    </div>
                  </div>
                </div>

                {/* View Location Button */}
                <button
                  data-testid={`view-location-${event.id}`}
                  onClick={() => openGoogleMaps(event.maplocation)}
                  className="wedding-btn flex items-center gap-2 bg-[#064E3B] text-[#FAF9F6] px-6 py-3 rounded-full font-body text-sm font-medium touch-target hover:bg-[#022C22]"
                >
                  <MapPin className="w-5 h-5" />
                  View Location
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default EventsTimeline;
