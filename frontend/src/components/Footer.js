import { motion } from 'framer-motion';
import { Heart, Phone } from 'lucide-react';
import { weddingConfig } from '../config/weddingData';

export const Footer = () => {
  const { couple, contact, hero } = weddingConfig;

  return (
    <footer
      data-testid="footer-section"
      className="relative bg-[#FAF9F6] py-10 md:py-14 px-6 overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 jaali-pattern opacity-30" />

      <div className="relative max-w-3xl mx-auto text-center">
        {/* Decorative Element */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <span className="font-script text-5xl md:text-6xl text-[#D4AF37]">
            {couple.bride.name} & {couple.groom.name}
          </span>
        </motion.div>

        {/* Hashtag */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-body text-lg text-[#064E3B]/70 mb-8"
        >
          {hero.hashtag}
        </motion.p>

        {/* Contact Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 mb-10"
        >
          <a
            href={`tel:${contact.bride_family}`}
            data-testid="contact-bride-family"
            className="flex items-center gap-3 text-[#064E3B] hover:text-[#D4AF37] transition-colors touch-target"
          >
            <Phone className="w-5 h-5" />
            <span className="font-body">Bride's Family: {contact.bride_family}</span>
          </a>
          <a
            href={`tel:${contact.groom_family}`}
            data-testid="contact-groom-family"
            className="flex items-center gap-3 text-[#064E3B] hover:text-[#D4AF37] transition-colors touch-target"
          >
            <Phone className="w-5 h-5" />
            <span className="font-body">Groom's Family: {contact.groom_family}</span>
          </a>
        </motion.div>

        {/* Divider */}
        <div className="section-divider max-w-xs mx-auto mb-8" />

        {/* Made with Love */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-body text-sm text-[#064E3B]/50 flex items-center justify-center gap-2"
        >
          Made with
          <Heart className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" />
          for our special day by{' '}
          <a
            href="https://www.codebar.in"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#D4AF37] hover:text-[#064E3B] transition-colors underline underline-offset-2"
          >
            codebar
          </a>
        </motion.p>
      </div>
    </footer>
  );
};

export default Footer;
