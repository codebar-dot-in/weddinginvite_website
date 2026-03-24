import { useEffect } from "react";
import "@/App.css";
import { HeroSection } from "./components/HeroSection";
import { StorySection } from "./components/StorySection";
import { EventsTimeline } from "./components/EventsTimeline";
import { GallerySection } from "./components/GallerySection";
import { RSVPSection } from "./components/RSVPSection";
import { Footer } from "./components/Footer";
import { weddingConfig } from "./config/weddingData";

function App() {
  // Set Open Graph meta tags for WhatsApp sharing
  useEffect(() => {
    const { meta } = weddingConfig;
    
    // Update document title
    document.title = meta.title;

    // Update or create meta tags
    const updateMetaTag = (property, content, isOg = true) => {
      const selector = isOg ? `meta[property="${property}"]` : `meta[name="${property}"]`;
      let metaTag = document.querySelector(selector);
      
      if (!metaTag) {
        metaTag = document.createElement('meta');
        if (isOg) {
          metaTag.setAttribute('property', property);
        } else {
          metaTag.setAttribute('name', property);
        }
        document.head.appendChild(metaTag);
      }
      metaTag.setAttribute('content', content);
    };

    // Open Graph tags for social sharing
    updateMetaTag('og:title', meta.title);
    updateMetaTag('og:description', meta.description);
    updateMetaTag('og:image', meta.image);
    updateMetaTag('og:type', 'website');
    
    // Twitter Card tags
    updateMetaTag('twitter:card', 'summary_large_image', false);
    updateMetaTag('twitter:title', meta.title, false);
    updateMetaTag('twitter:description', meta.description, false);
    updateMetaTag('twitter:image', meta.image, false);

    // Standard meta description
    updateMetaTag('description', meta.description, false);
  }, []);

  return (
    <div data-testid="wedding-app" className="min-h-screen bg-[#FAF9F6]">
      <HeroSection />
      <StorySection />
      <EventsTimeline />
      <GallerySection />
      <RSVPSection />
      <Footer />
    </div>
  );
}

export default App;
