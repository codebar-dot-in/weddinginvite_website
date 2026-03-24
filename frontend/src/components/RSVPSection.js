import { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Send, CheckCircle, User, Users, Utensils } from 'lucide-react';
import { weddingConfig } from '../config/weddingData';

export const RSVPSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    guestCount: '1',
    dietaryPreference: 'veg',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const { rsvpEndpoint } = weddingConfig;
    if (rsvpEndpoint) {
      const params = new URLSearchParams({
        timestamp: new Date().toISOString(),
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        guestCount: formData.guestCount,
        dietaryPreference: formData.dietaryPreference,
        message: formData.message
      });
      await fetch(rsvpEndpoint, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: params.toString()
      });
    }

    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const dietaryOptions = [
    { value: 'jain', label: 'Jain' },
    { value: 'veg', label: 'Vegetarian' },
    { value: 'nonveg', label: 'Non-Vegetarian' }
  ];

  const { couple } = weddingConfig;

  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const bgPatternY = useTransform(scrollYProgress, [0, 1], [0, -80]);

  return (
    <section
      ref={sectionRef}
      id="rsvp"
      data-testid="rsvp-section"
      className="relative bg-[#022C22] py-14 md:py-20 px-6 overflow-hidden"
    >
      {/* Background Pattern — slow parallax layer */}
      <motion.div className="absolute inset-0 mandala-pattern opacity-20" style={{ y: bgPatternY }} />

      <div className="relative max-w-2xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8 md:mb-10"
        >
          <p className="font-body text-xs uppercase tracking-[0.3em] text-[#D4AF37] mb-4">
            Your Presence Matters
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-[#FAF9F6] tracking-tight mb-4">
            RSVP
          </h2>
          <p className="font-body text-lg text-[#FAF9F6]/70 max-w-md mx-auto">
            Please let us know if you'll be joining us in celebrating the union of {couple.bride.name} & {couple.groom.name}
          </p>
        </motion.div>

        {/* RSVP Form */}
        {!isSubmitted ? (
          <motion.form
            data-testid="rsvp-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-[#FAF9F6] rounded-3xl p-8 md:p-10 shadow-[0_20px_60px_rgba(0,0,0,0.3)]"
          >
            {/* Name Field */}
            <div className="mb-6">
              <label className="font-body text-sm font-medium text-[#064E3B] block mb-2">
                Your Name *
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#064E3B]/40" />
                <input
                  data-testid="rsvp-name-input"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter your full name"
                  className="w-full h-14 pl-12 pr-4 bg-transparent border-b-2 border-[#064E3B]/20 focus:border-[#D4AF37] outline-none font-body text-lg text-[#064E3B] placeholder:text-[#064E3B]/40 transition-colors"
                />
              </div>
            </div>

            {/* Email & Phone Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="font-body text-sm font-medium text-[#064E3B] block mb-2">
                  Email
                </label>
                <input
                  data-testid="rsvp-email-input"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="your@email.com"
                  className="w-full h-14 px-4 bg-transparent border-b-2 border-[#064E3B]/20 focus:border-[#D4AF37] outline-none font-body text-lg text-[#064E3B] placeholder:text-[#064E3B]/40 transition-colors"
                />
              </div>
              <div>
                <label className="font-body text-sm font-medium text-[#064E3B] block mb-2">
                  Phone
                </label>
                <input
                  data-testid="rsvp-phone-input"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="+91 98765 43210"
                  className="w-full h-14 px-4 bg-transparent border-b-2 border-[#064E3B]/20 focus:border-[#D4AF37] outline-none font-body text-lg text-[#064E3B] placeholder:text-[#064E3B]/40 transition-colors"
                />
              </div>
            </div>

            {/* Guest Count */}
            <div className="mb-8">
              <label className="font-body text-sm font-medium text-[#064E3B] block mb-3">
                Number of Guests *
              </label>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-[#D4AF37]" />
                <div className="flex gap-2 flex-wrap">
                  {['1', '2', '3', '4', '5+'].map((count) => (
                    <button
                      key={count}
                      type="button"
                      data-testid={`guest-count-${count}`}
                      onClick={() => setFormData(prev => ({ ...prev, guestCount: count }))}
                      className={`min-w-[48px] h-12 px-4 rounded-full font-body font-medium transition-all touch-target
                        ${formData.guestCount === count
                          ? 'bg-[#064E3B] text-[#FAF9F6]'
                          : 'bg-[#064E3B]/10 text-[#064E3B] hover:bg-[#064E3B]/20'
                        }`}
                    >
                      {count}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Dietary Preferences */}
            <div className="mb-8">
              <label className="font-body text-sm font-medium text-[#064E3B] block mb-3">
                <Utensils className="w-4 h-4 inline mr-2 text-[#D4AF37]" />
                Dietary Preference *
              </label>
              <div className="flex flex-wrap gap-3">
                {dietaryOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    data-testid={`dietary-${option.value}`}
                    onClick={() => setFormData(prev => ({ ...prev, dietaryPreference: option.value }))}
                    className={`h-12 px-6 rounded-full font-body font-medium transition-all touch-target
                      ${formData.dietaryPreference === option.value
                        ? 'bg-[#D4AF37] text-[#022C22]'
                        : 'bg-[#064E3B]/10 text-[#064E3B] hover:bg-[#064E3B]/20'
                      }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Message */}
            <div className="mb-8">
              <label className="font-body text-sm font-medium text-[#064E3B] block mb-2">
                Special Message (Optional)
              </label>
              <textarea
                data-testid="rsvp-message-input"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Share your blessings or any special requests..."
                rows={3}
                className="w-full px-4 py-3 bg-transparent border-2 border-[#064E3B]/20 focus:border-[#D4AF37] rounded-xl outline-none font-body text-base text-[#064E3B] placeholder:text-[#064E3B]/40 transition-colors resize-none"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              data-testid="rsvp-submit"
              disabled={isSubmitting}
              className="wedding-btn w-full h-14 bg-[#064E3B] hover:bg-[#022C22] text-[#FAF9F6] rounded-full font-body font-medium text-lg flex items-center justify-center gap-3 touch-target disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-[#FAF9F6]/30 border-t-[#FAF9F6] rounded-full animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  With Love, I'll Attend
                </>
              )}
            </button>
          </motion.form>
        ) : (
          /* Success Message */
          <motion.div
            data-testid="rsvp-success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-[#FAF9F6] rounded-3xl p-10 md:p-12 text-center shadow-[0_20px_60px_rgba(0,0,0,0.3)]"
          >
            <div className="w-20 h-20 bg-[#064E3B] rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-[#D4AF37]" />
            </div>
            <h3 className="font-display text-3xl text-[#064E3B] mb-3">
              Thank You!
            </h3>
            <p className="font-body text-lg text-[#374151] mb-2">
              Your RSVP has been received.
            </p>
            <p className="font-body text-[#374151]/70">
              We can't wait to celebrate with you!
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default RSVPSection;
