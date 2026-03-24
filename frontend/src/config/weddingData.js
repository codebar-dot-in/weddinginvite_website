// Wedding Configuration Data
// Edit this file to customize the wedding invitation

export const weddingConfig = {
  // Couple Information
  couple: {
    bride: {
      name: "Priya",
      fullName: "Priya Sharma",
      bio: "A dreamer with a heart full of love, Priya brings warmth and grace to everything she touches. Her infectious laughter and kind spirit have captured hearts since day one.",
      photo: "/bride.jpg"
    },
    groom: {
      name: "Arjun",
      fullName: "Arjun Mehta",
      bio: "An adventurer at heart with an unwavering commitment to those he loves, Arjun's presence lights up every room. His gentle soul and bright smile make the world a better place.",
      photo: "/groom.jpg"
    }
  },

  // Hero Section
  hero: {
    backgroundImage: "https://assets.vogue.in/photos/69a1aaeb0ae23a15bb32827e/master/w_1280,c_limit/IMG_4933.JPG.jpeg",
    tagline: "Together Forever",
    hashtag: "#PriyaWedsArjun"
  },

  // Wedding Date for Countdown
  weddingDate: "2026-12-15T11:00:00",

  // Events
  events: [
    {
      id: 1,
      title: "Mehendi",
      subtitle: "The Art of Love",
      date: "December 13, 2026",
      time: "4:00 PM onwards",
      venue: "Sharma Family Residence",
      venueAddress: "42 Rose Garden Lane, Chennai",
      dressCode: "Bright Colors",
      description: "Join us for an evening of intricate henna designs, music, and celebration.",
      maplocation: "https://www.google.com/maps/place/ITC+Grand+Chola,+a+Luxury+Collection+Hotel,+Chennai/@13.0106182,80.2180266,17z/data=!4m20!1m10!3m9!1s0x3a52676d5bb54be1:0xf2c9c9c91db16643!2sITC+Grand+Chola,+a+Luxury+Collection+Hotel,+Chennai!5m2!4m1!1i2!8m2!3d13.010613!4d80.2206015!16s%2Fg%2F11_snf43_!3m8!1s0x3a52676d5bb54be1:0xf2c9c9c91db16643!5m2!4m1!1i2!8m2!3d13.010613!4d80.2206015!16s%2Fg%2F11_snf43_?entry=ttu&g_ep=EgoyMDI2MDMxOC4xIKXMDSoASAFQAw%3D%3D"
    },
    {
      id: 2,
      title: "Sangeet",
      subtitle: "Dance & Celebration",
      date: "December 14, 2026",
      time: "7:00 PM onwards",
      venue: "Grand Ballroom, Taj Lands End",
      venueAddress: "Bandstand, Bandra West, Chennai",
      dressCode: "Indo-Western",
      description: "An evening of dance performances, music, and joy as we celebrate the union of two families.",
      maplocation: "https://www.google.com/maps/place/ITC+Grand+Chola,+a+Luxury+Collection+Hotel,+Chennai/@13.0106182,80.2180266,17z/data=!4m20!1m10!3m9!1s0x3a52676d5bb54be1:0xf2c9c9c91db16643!2sITC+Grand+Chola,+a+Luxury+Collection+Hotel,+Chennai!5m2!4m1!1i2!8m2!3d13.010613!4d80.2206015!16s%2Fg%2F11_snf43_!3m8!1s0x3a52676d5bb54be1:0xf2c9c9c91db16643!5m2!4m1!1i2!8m2!3d13.010613!4d80.2206015!16s%2Fg%2F11_snf43_?entry=ttu&g_ep=EgoyMDI2MDMxOC4xIKXMDSoASAFQAw%3D%3D"
    },
    {
      id: 3,
      title: "Wedding Ceremony",
      subtitle: "The Sacred Union",
      date: "December 15, 2026",
      time: "11:00 AM - 3:00 PM",
      venue: "Mahalakshmi Temple Gardens",
      venueAddress: "Mahalakshmi, Chennai",
      dressCode: "Traditional",
      description: "Witness the sacred union of Priya & Arjun in a traditional ceremony blessed by our elders.",
      maplocation: "https://www.google.com/maps/place/ITC+Grand+Chola,+a+Luxury+Collection+Hotel,+Chennai/@13.0106182,80.2180266,17z/data=!4m20!1m10!3m9!1s0x3a52676d5bb54be1:0xf2c9c9c91db16643!2sITC+Grand+Chola,+a+Luxury+Collection+Hotel,+Chennai!5m2!4m1!1i2!8m2!3d13.010613!4d80.2206015!16s%2Fg%2F11_snf43_!3m8!1s0x3a52676d5bb54be1:0xf2c9c9c91db16643!5m2!4m1!1i2!8m2!3d13.010613!4d80.2206015!16s%2Fg%2F11_snf43_?entry=ttu&g_ep=EgoyMDI2MDMxOC4xIKXMDSoASAFQAw%3D%3D"
    },
    {
      id: 4,
      title: "Reception",
      subtitle: "An Evening of Joy",
      date: "December 15, 2026",
      time: "7:00 PM onwards",
      venue: "The Grand Hyatt",
      venueAddress: "Santacruz East, Chennai",
      dressCode: "Formal / Black Tie",
      description: "Join us for dinner, dancing, and celebrations as we begin our journey as Mr. & Mrs. Mehta.",
      maplocation: "https://www.google.com/maps/place/ITC+Grand+Chola,+a+Luxury+Collection+Hotel,+Chennai/@13.0106182,80.2180266,17z/data=!4m20!1m10!3m9!1s0x3a52676d5bb54be1:0xf2c9c9c91db16643!2sITC+Grand+Chola,+a+Luxury+Collection+Hotel,+Chennai!5m2!4m1!1i2!8m2!3d13.010613!4d80.2206015!16s%2Fg%2F11_snf43_!3m8!1s0x3a52676d5bb54be1:0xf2c9c9c91db16643!5m2!4m1!1i2!8m2!3d13.010613!4d80.2206015!16s%2Fg%2F11_snf43_?entry=ttu&g_ep=EgoyMDI2MDMxOC4xIKXMDSoASAFQAw%3D%3D"
    }
  ],

  // Google Sheets RSVP Endpoint
  // Paste your deployed Google Apps Script URL here
  rsvpEndpoint: "https://script.google.com/macros/s/AKfycbxDNCpFDzvcDSiiehQv_e28XnlI9PekO5Dae1pN7SDj5b9eMV7ztbWX5BRkwOnD2El3/exec",

  // Contact Information
  contact: {
    bride_family: "+91 90000 12345",
    groom_family: "+91 90000 43211"
  },

  // Open Graph / Social Sharing
  meta: {
    title: "Priya & Arjun's Wedding",
    description: "You are cordially invited to celebrate the wedding of Priya Sharma & Arjun Mehta. December 15, 2026 | Chennai",
    image: "https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg"
  }
};

export default weddingConfig;
