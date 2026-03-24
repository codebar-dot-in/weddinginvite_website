import { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

const galleryImages = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1767790693955-bb886f16dce9?w=800&q=80",
    size: "normal"
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1770387688486-397ff1afdb2c?w=800&q=80",
    size: "normal"
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1767790692733-09c9610a9411?w=800&q=80",
    size: "normal"
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1767333586238-5fe2e8e62b0e?w=800&q=80",
    size: "tall"
  },
  {
    id: 5,
    url: "https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?w=800",
    size: "large"
  },
  {
    id: 6,
    url: "https://images.unsplash.com/photo-1610173826014-d131b02d69ca?w=800&q=80",
    size: "normal"
  },
  {
    id: 7,
    url: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&q=80",
    size: "tall"
  },
  {
    id: 8,
    url: "https://assets.vogue.in/photos/69a1aad07858d87cceea9c5a/3:4/w_2240,c_limit/IMG_4918.JPG.jpeg",
    size: "normal"
  },
  {
    id: 9,
    url: "https://images.pexels.com/photos/3014856/pexels-photo-3014856.jpeg?w=800",
    size: "normal"
  }
];

export const GallerySection = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  // Left column drifts down→up, right column drifts up→down, center stays
  const col1Y = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const col2Y = useTransform(scrollYProgress, [0, 1], [0, 0]);
  const col3Y = useTransform(scrollYProgress, [0, 1], [-80, 80]);

  // Split images into 3 columns
  const col1 = galleryImages.filter((_, i) => i % 3 === 0);
  const col2 = galleryImages.filter((_, i) => i % 3 === 1);
  const col3 = galleryImages.filter((_, i) => i % 3 === 2);

  const openLightbox = (image, index) => {
    setSelectedImage(image);
    setCurrentIndex(index);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const goToPrevious = (e) => {
    e.stopPropagation();
    const newIndex = currentIndex === 0 ? galleryImages.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
    setSelectedImage(galleryImages[newIndex]);
  };

  const goToNext = (e) => {
    e.stopPropagation();
    const newIndex = currentIndex === galleryImages.length - 1 ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
    setSelectedImage(galleryImages[newIndex]);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  };

  return (
    <section
      ref={sectionRef}
      id="gallery"
      data-testid="gallery-section"
      className="relative bg-[#F8F7F4] py-14 md:py-20 px-6 overflow-hidden"
    >
      <div className="relative max-w-5xl mx-auto">
        {/* Section Title with Lines */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8 md:mb-10"
        >
          <p className="font-body text-xs uppercase tracking-[0.3em] text-[#999] mb-4">
            Gallery
          </p>
          <div className="flex items-center justify-center gap-4 md:gap-6">
            <div className="flex-1 max-w-[120px] h-px bg-[#D4AF37]/40" />
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-[#064E3B] tracking-tight whitespace-nowrap">
              Our Moments
            </h2>
            <div className="flex-1 max-w-[120px] h-px bg-[#D4AF37]/40" />
          </div>
        </motion.div>

        {/* Photo Grid — 3 parallax columns at different speeds */}
        <div className="grid grid-cols-3 gap-2 md:gap-3 items-start">
          {[
            { images: col1, yVal: col1Y, colIndex: 0 },
            { images: col2, yVal: col2Y, colIndex: 1 },
            { images: col3, yVal: col3Y, colIndex: 2 },
          ].map(({ images, yVal, colIndex }) => (
            <motion.div
              key={colIndex}
              style={{ y: yVal }}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              variants={containerVariants}
              className="flex flex-col gap-2 md:gap-3"
            >
              {images.map((image) => {
                const globalIndex = galleryImages.indexOf(image);
                return (
                  <motion.div
                    key={image.id}
                    variants={itemVariants}
                    className="aspect-square cursor-pointer overflow-hidden rounded-sm"
                    onClick={() => openLightbox(image, globalIndex)}
                    data-testid={`gallery-image-${image.id}`}
                  >
                    <img
                      src={image.url}
                      alt="Gallery photo"
                      className="w-full h-full object-cover object-top wedding-image-filter hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </motion.div>
                );
              })}
            </motion.div>
          ))}
        </div>

        {/* Quote Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-10 md:mt-12 bg-white py-8 px-8 md:px-16 text-center rounded-sm shadow-[0_4px_20px_rgba(0,0,0,0.05)]"
        >
          <p className="font-display text-xl md:text-2xl lg:text-3xl text-[#064E3B] italic leading-relaxed mb-4">
            "A happy marriage is a long conversation which always seems too short".
          </p>
          <p className="font-body text-xs uppercase tracking-[0.25em] text-[#999]">
            André Maurois
          </p>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[10000] bg-[#022C22]/95 flex items-center justify-center p-4"
            onClick={closeLightbox}
            data-testid="gallery-lightbox"
          >
            {/* Close Button */}
            <button
              data-testid="lightbox-close"
              onClick={closeLightbox}
              className="absolute top-4 right-4 md:top-8 md:right-8 w-12 h-12 rounded-full bg-[#FAF9F6]/10 hover:bg-[#FAF9F6]/20 flex items-center justify-center transition-colors touch-target"
              aria-label="Close gallery"
            >
              <X className="w-6 h-6 text-[#FAF9F6]" />
            </button>

            {/* Previous Button */}
            <button
              data-testid="lightbox-prev"
              onClick={goToPrevious}
              className="absolute left-2 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#FAF9F6]/10 hover:bg-[#FAF9F6]/20 flex items-center justify-center transition-colors touch-target"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6 text-[#FAF9F6]" />
            </button>

            {/* Image Container */}
            <motion.div
              key={selectedImage.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-4xl max-h-[80vh] mx-12"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage.url}
                alt="Gallery photo"
                className="max-w-full max-h-[75vh] object-contain rounded-lg wedding-image-filter"
              />
              <p className="text-center mt-4 font-body text-sm text-[#D4AF37]">
                {currentIndex + 1} / {galleryImages.length}
              </p>
            </motion.div>

            {/* Next Button */}
            <button
              data-testid="lightbox-next"
              onClick={goToNext}
              className="absolute right-2 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#FAF9F6]/10 hover:bg-[#FAF9F6]/20 flex items-center justify-center transition-colors touch-target"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6 text-[#FAF9F6]" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default GallerySection;
