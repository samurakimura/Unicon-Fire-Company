// ─── Site ────────────────────────────────────────────────────────────────────

export interface SiteConfig {
  title: string;
  description: string;
  language: string;
}

export const siteConfig: SiteConfig = {
  title: "Unicon Fire Company - Fire Safety Equipment & Training Kenya",
  description: "Leading supplier of fire extinguishers, safety equipment, and fire safety training in Kenya. Serving Kahawa Sukari, Githurai, and beyond with professional fire protection solutions.",
  language: "en",
};

// ─── Navigation ──────────────────────────────────────────────────────────────

export interface MenuLink {
  label: string;
  href: string;
}

export interface SocialLink {
  icon: string;
  label: string;
  href: string;
}

export interface NavigationConfig {
  brandName: string;
  menuLinks: MenuLink[];
  socialLinks: SocialLink[];
  searchPlaceholder: string;
  cartEmptyText: string;
  cartCheckoutText: string;
  continueShoppingText: string;
  menuBackgroundImage: string;
}

export const navigationConfig: NavigationConfig = {
  brandName: "Unicon Fire Company",
  menuLinks: [
    { label: "Home", href: "#hero" },
    { label: "Products", href: "#products" },
    { label: "Training", href: "#training" },
    { label: "Installation", href: "#installation" },
    { label: "About Us", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],
  socialLinks: [
    { icon: "Facebook", label: "Facebook", href: "https://facebook.com/uniconfire" },
    { icon: "Instagram", label: "Instagram", href: "https://instagram.com/uniconfire" },
    { icon: "Twitter", label: "Twitter", href: "https://twitter.com/uniconfire" },
  ],
  searchPlaceholder: "Search products...",
  cartEmptyText: "Your quote request is empty",
  cartCheckoutText: "Request Quote via WhatsApp",
  continueShoppingText: "Continue Shopping",
  menuBackgroundImage: "/images/menu-bg.jpg",
};

// ─── Hero ────────────────────────────────────────────────────────────────────

export interface HeroConfig {
  tagline: string;
  title: string;
  ctaPrimaryText: string;
  ctaPrimaryTarget: string;
  ctaSecondaryText: string;
  ctaSecondaryTarget: string;
  backgroundImage: string;
}

export const heroConfig: HeroConfig = {
  tagline: "PROTECTING LIVES & PROPERTY SINCE 2015",
  title: "Your Trusted Partner\nfor Fire Safety\nin Kenya",
  ctaPrimaryText: "Request a Quote",
  ctaPrimaryTarget: "#products",
  ctaSecondaryText: "Our Services",
  ctaSecondaryTarget: "#training",
  backgroundImage: "/images/hero-bg-new.png",
};

// ─── SubHero ─────────────────────────────────────────────────────────────────

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export interface SubHeroConfig {
  tag: string;
  heading: string;
  bodyParagraphs: string[];
  linkText: string;
  linkTarget: string;
  image1: string;
  image2: string;
  stats: Stat[];
}

export const subHeroConfig: SubHeroConfig = {
  tag: "OUR COMMITMENT",
  heading: "Excellence in Fire Safety",
  bodyParagraphs: [
    "At Unicon Fire Company, we are dedicated to providing top-quality fire safety equipment and comprehensive training services to businesses, schools, and homes across Kenya. Our mission is to protect lives and property through reliable fire protection solutions.",
    "With offices in Kahawa Sukari and Githurai, we serve the entire Nairobi region and beyond. Our team of certified professionals ensures that every product meets international safety standards and every training session empowers you with life-saving skills."
  ],
  linkText: "Learn More About Us",
  linkTarget: "#about",
  image1: "/images/installation-kenya.jpeg",
  image2: "/images/supply.png",
  stats: [
    { value: 9, suffix: "+", label: "Years Experience" },
    { value: 5000, suffix: "+", label: "Clients Served" },
    { value: 100, suffix: "%", label: "Safety Compliance" },
    { value: 24, suffix: "h", label: "Emergency Support" },
  ],
};

// ─── Video Section ───────────────────────────────────────────────────────────

export interface VideoSectionConfig {
  tag: string;
  heading: string;
  bodyParagraphs: string[];
  ctaText: string;
  ctaTarget: string;
  backgroundImage: string;
}

export const videoSectionConfig: VideoSectionConfig = {
  tag: "FIRE SAFETY TRAINING",
  heading: "Empowering Communities\nThrough Education",
  bodyParagraphs: [
    "We believe that knowledge saves lives. Our comprehensive fire safety training programs are designed for everyone - from children in schools to professionals in corporate settings. Our certified instructors use hands-on demonstrations and real-world scenarios to ensure participants are prepared for emergencies.",
    "Whether you need basic fire awareness training or advanced fire warden certification, we have programs tailored to your specific needs. Join thousands of Kenyans who have gained confidence in handling fire emergencies through our training."
  ],
  ctaText: "Explore Training Programs",
  ctaTarget: "#training",
  backgroundImage: "/images/training-1.jpeg",
};

// ─── Products ────────────────────────────────────────────────────────────────

export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
}

export interface ProductsConfig {
  tag: string;
  heading: string;
  description: string;
  viewAllText: string;
  addToCartText: string;
  addedToCartText: string;
  categories: string[];
  products: Product[];
}

export const productsConfig: ProductsConfig = {
  tag: "OUR PRODUCTS",
  heading: "Fire Safety Equipment",
  description: "Browse our comprehensive range of fire safety equipment. All products meet international safety standards and come with full certification. Click 'Request Quote' to get pricing via WhatsApp.",
  viewAllText: "View All Products",
  addToCartText: "Request Quote",
  addedToCartText: "Added to Quote",
  categories: ["All", "Fire Extinguishers", "PPE", "Safety Signs", "Accessories"],
  products: [
    { id: 1, name: "CO2 Fire Extinguisher (5kg)", price: 0, category: "Fire Extinguishers", image: "/images/extinguisher-co2.jpg" },
    { id: 2, name: "ABC Dry Powder Extinguisher (6kg)", price: 0, category: "Fire Extinguishers", image: "/images/extinguisher-powder.jpg" },
    { id: 3, name: "Foam Fire Extinguisher (9L)", price: 0, category: "Fire Extinguishers", image: "/images/extinguisher-foam.jpg" },
    { id: 4, name: "Water Fire Extinguisher (9L)", price: 0, category: "Fire Extinguishers", image: "/images/extinguisher-water.jpg" },
    { id: 5, name: "Personal Protective Equipment Set", price: 0, category: "PPE", image: "/images/ppe-equipment.jpg" },
    { id: 6, name: "Fire Safety Signs Collection", price: 0, category: "Safety Signs", image: "/images/safety-signs.jpg" },
    { id: 7, name: "Fire Blanket & First Aid Kit", price: 0, category: "Accessories", image: "/images/fire-blanket.jpg" },
    { id: 8, name: "Fire Hose Reel System", price: 0, category: "Accessories", image: "/images/hose-reel.jpg" },
    { id: 9, name: "Smoke Detectors & Alarms", price: 0, category: "Accessories", image: "/images/smoke-detector.jpg" },
  ],
};

// ─── Features ────────────────────────────────────────────────────────────────

export interface Feature {
  icon: "Truck" | "ShieldCheck" | "Leaf" | "Heart";
  title: string;
  description: string;
}

export interface FeaturesConfig {
  features: Feature[];
}

export const featuresConfig: FeaturesConfig = {
  features: [
    {
      icon: "Truck",
      title: "Fast Delivery",
      description: "Quick delivery across Nairobi and major towns in Kenya. Same-day delivery available for urgent orders."
    },
    {
      icon: "ShieldCheck",
      title: "Certified Products",
      description: "All our fire safety equipment meets KEBS and international safety standards with full certification."
    },
    {
      icon: "Leaf",
      title: "Eco-Friendly Options",
      description: "We offer environmentally friendly fire suppression solutions that protect both people and the planet."
    },
    {
      icon: "Heart",
      title: "Expert Support",
      description: "Our team of certified fire safety professionals provides ongoing support and maintenance services."
    },
  ],
};

// ─── Blog ────────────────────────────────────────────────────────────────────

export interface BlogPost {
  id: number;
  title: string;
  date: string;
  image: string;
  excerpt: string;
}

export interface BlogConfig {
  tag: string;
  heading: string;
  viewAllText: string;
  readMoreText: string;
  posts: BlogPost[];
}

export const blogConfig: BlogConfig = {
  tag: "LATEST NEWS",
  heading: "Fire Safety Insights",
  viewAllText: "View All Articles",
  readMoreText: "Read More",
  posts: [
    {
      id: 1,
      title: "Fire Safety Training for Schools: Why It Matters",
      date: "March 15, 2026",
      image: "/images/training-kids.jpeg",
      excerpt: "Discover why fire safety education is crucial for schools and how our kid-friendly training programs are making a difference in Kenyan schools."
    },
    {
      id: 2,
      title: "Choosing the Right Fire Extinguisher for Your Business",
      date: "March 10, 2026",
      image: "/images/installation1.jpeg",
      excerpt: "Learn about the different types of fire extinguishers and how to select the most appropriate one for your specific business needs."
    },
    {
      id: 3,
      title: "New Fire Safety Regulations in Kenya 2026",
      date: "March 5, 2026",
      image: "/images/training.jpeg",
      excerpt: "Stay informed about the latest fire safety regulations and compliance requirements for businesses operating in Kenya."
    },
  ],
};

// ─── FAQ ─────────────────────────────────────────────────────────────────────

export interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

export interface FaqConfig {
  tag: string;
  heading: string;
  ctaText: string;
  ctaTarget: string;
  faqs: FaqItem[];
}

export const faqConfig: FaqConfig = {
  tag: "FAQ",
  heading: "Common Questions",
  ctaText: "Still have questions? Contact us",
  ctaTarget: "#contact",
  faqs: [
    {
      id: 1,
      question: "How often should fire extinguishers be serviced?",
      answer: "Fire extinguishers should be professionally inspected and serviced at least once a year. However, monthly visual checks are recommended to ensure the pressure gauge is in the green zone and there are no visible signs of damage or corrosion."
    },
    {
      id: 2,
      question: "Do you provide fire safety training for schools?",
      answer: "Yes! We offer specialized fire safety training programs for schools, designed to be engaging and educational for children of all ages. Our trainers use interactive methods to teach kids about fire prevention, evacuation procedures, and basic fire response."
    },
    {
      id: 3,
      question: "What areas in Kenya do you serve?",
      answer: "We are based in Kahawa Sukari and Githurai, Nairobi, and we serve the entire Nairobi metropolitan area and beyond. We also provide services to major towns across Kenya including Mombasa, Kisumu, Nakuru, and Eldoret."
    },
    {
      id: 4,
      question: "How do I request a quote for fire safety equipment?",
      answer: "Simply click the 'Request Quote' button on any product, and your selection will be added to your quote list. When ready, click 'Request Quote via WhatsApp' to send your inquiry directly to us on WhatsApp for a quick response."
    },
    {
      id: 5,
      question: "Are your products KEBS certified?",
      answer: "Absolutely! All our fire safety equipment meets Kenya Bureau of Standards (KEBS) requirements and international safety standards. We provide certification documents with every purchase for your compliance records."
    },
  ],
};

// ─── About ───────────────────────────────────────────────────────────────────

export interface AboutSection {
  tag: string;
  heading: string;
  paragraphs: string[];
  quote: string;
  attribution: string;
  image: string;
  backgroundColor: string;
  textColor: string;
}

export interface AboutConfig {
  sections: AboutSection[];
}

export const aboutConfig: AboutConfig = {
  sections: [
    {
      tag: "ABOUT US",
      heading: "Dedicated to Your Safety",
      paragraphs: [
        "Unicon Fire Company was founded with a simple mission: to make fire safety accessible and affordable for every Kenyan home and business. Over the years, we have grown to become one of the most trusted names in fire safety equipment and training in Kenya.",
        "Our team consists of certified fire safety professionals who bring years of experience and expertise to every project. From small residential installations to large commercial fire safety systems, we approach every job with the same level of dedication and attention to detail."
      ],
      quote: "",
      attribution: "",
      image: "/images/about-training.jpg",
      backgroundColor: "#1e3a5f",
      textColor: "#ffffff",
    },
    {
      tag: "OUR MISSION",
      heading: "Saving Lives Through Prevention",
      paragraphs: [],
      quote: "Our goal is not just to sell fire safety equipment, but to build a culture of fire safety awareness across Kenya. Every life saved is a testament to our commitment.",
      attribution: "-- Unicon Fire Company Team",
      image: "/images/training-1.jpeg",
      backgroundColor: "#8b1538",
      textColor: "#ffffff",
    },
  ],
};

// ─── Contact ─────────────────────────────────────────────────────────────────

export interface FormFields {
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  messageLabel: string;
  messagePlaceholder: string;
}

export interface ContactConfig {
  heading: string;
  description: string;
  locationLabel: string;
  location: string;
  emailLabel: string;
  email: string;
  phoneLabel: string;
  phone: string;
  formFields: FormFields;
  submitText: string;
  submittingText: string;
  submittedText: string;
  successMessage: string;
  backgroundImage: string;
}

export const contactConfig: ContactConfig = {
  heading: "Get in Touch",
  description: "Ready to protect your home or business? Contact us today for a free consultation or to request a quote. Our team is available 24/7 for emergency support.",
  locationLabel: "Our Offices",
  location: "Kahawa Sukari & Githurai, Nairobi, Kenya",
  emailLabel: "Email",
  email: "uniconfiresafety@gmail.com",
  phoneLabel: "Phone",
  phone: "0720587235",
  formFields: {
    nameLabel: "Your Name",
    namePlaceholder: "Enter your full name",
    emailLabel: "Email Address",
    emailPlaceholder: "Enter your email",
    messageLabel: "Message",
    messagePlaceholder: "How can we help you?",
  },
  submitText: "Send Message",
  submittingText: "Sending...",
  submittedText: "Message Sent",
  successMessage: "Thank you for reaching out! We'll get back to you within 24 hours.",
  backgroundImage: "/images/contact-bg.jpg",
};

// ─── Footer ──────────────────────────────────────────────────────────────────

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterLinkGroup {
  title: string;
  links: FooterLink[];
}

export interface FooterSocialLink {
  icon: string;
  label: string;
  href: string;
}

export interface FooterConfig {
  brandName: string;
  brandDescription: string;
  newsletterHeading: string;
  newsletterDescription: string;
  newsletterPlaceholder: string;
  newsletterButtonText: string;
  newsletterSuccessText: string;
  linkGroups: FooterLinkGroup[];
  legalLinks: FooterLink[];
  copyrightText: string;
  socialLinks: FooterSocialLink[];
}

export const footerConfig: FooterConfig = {
  brandName: "Unicon Fire Company",
  brandDescription: "Your trusted partner for fire safety equipment and training in Kenya. Protecting lives and property since 2015.",
  newsletterHeading: "Stay Updated",
  newsletterDescription: "Subscribe to receive fire safety tips, product updates, and special offers.",
  newsletterPlaceholder: "Enter your email",
  newsletterButtonText: "Subscribe",
  newsletterSuccessText: "Thank you for subscribing!",
  linkGroups: [
    {
      title: "Products",
      links: [
        { label: "Fire Extinguishers", href: "#products" },
        { label: "PPE Equipment", href: "#products" },
        { label: "Safety Signs", href: "#products" },
        { label: "Fire Accessories", href: "#products" },
      ],
    },
    {
      title: "Services",
      links: [
        { label: "Fire Safety Training", href: "#training" },
        { label: "Installation Services", href: "#installation" },
        { label: "Maintenance", href: "#contact" },
        { label: "Consultation", href: "#contact" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About Us", href: "#about" },
        { label: "Contact", href: "#contact" },
        { label: "Blog", href: "#blog" },
        { label: "FAQ", href: "#faq" },
      ],
    },
  ],
  legalLinks: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
  ],
  copyrightText: "© 2026 Unicon Fire Company. All rights reserved.",
  socialLinks: [
    { icon: "Facebook", label: "Facebook", href: "https://facebook.com/uniconfire" },
    { icon: "Instagram", label: "Instagram", href: "https://instagram.com/uniconfire" },
    { icon: "Twitter", label: "Twitter", href: "https://twitter.com/uniconfire" },
  ],
};
