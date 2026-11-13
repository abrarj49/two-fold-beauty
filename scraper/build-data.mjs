// Build the complete structured data.json from all extracted content
import fs from 'fs/promises';

const data = {
  brand: {
    name: "Rora Beauty",
    tagline: "Luxury Home Beauty Services",
    owner: "Rowda Sultan",
    phone: "+971 50 508 8827",
    email: "Rora.beauty.2022@gmail.com",
    whatsapp: "https://wa.me/971505088827",
    whatsappNumber: "971505088827",
    website: "https://rorabeauty.ae",
    workingHours: "7 Days a Week · 9:00 AM - 9:00 PM (Flexible for events)",
    location: "Dubai, UAE",
    serviceType: "Home Beauty Services (mobile, come to your home/hotel/venue)",
    license: "Licensed and certified by Dubai's Department of Economic Development",
    priceRange: "AED 200 - AED 3,000"
  },

  seo: {
    home: {
      title: "Rora Beauty | Luxury Makeup, Hair & Henna, Manicure & Pedicure, Waxing & Threading, Facial, Kids & Packages Home Services in Dubai",
      description: "Luxury home beauty services in Dubai: bridal and party makeup, manicure, pedicure, hair styling, henna, waxing, facials, kids pamper services, and beauty packages.",
    },
    services: {
      title: "Beauty Services | Home Makeup, Hair & Henna in Dubai - Rora Beauty",
      description: "Explore our core home beauty services in Dubai: professional makeup, hair styling, henna artistry, manicure & pedicure, waxing & threading, facials, kids pamper, and curated packages.",
    },
    about: {
      title: "About Rora Beauty | Licensed Home Beauty Services in Dubai",
      description: "Learn about Rora Beauty, Dubai's premier licensed home beauty service provider. We specialize in luxury makeup, manicure, pedicure, hair styling, henna artistry, waxing & threading, facials, kids pamper services, and curated beauty packages.",
    },
    pricing: {
      title: "Beauty Service Pricing | Home Beauty Packages - Rora Beauty Dubai",
      description: "Transparent pricing for luxury home beauty services in Dubai. Browse bridal, party, and everyday beauty service prices.",
    },
    makeup: {
      title: "Professional Makeup Services in Dubai | Bridal & Party Makeup - Rora Beauty",
      description: "Expert makeup artistry in Dubai for weddings, parties, photoshoots, and special occasions. Premium products, professional techniques, stunning results. Book your session today.",
    },
    hair: {
      title: "Professional Hair Styling in Dubai | Bridal & Event Hair - Rora Beauty",
      description: "Expert hair styling services in Dubai for weddings, parties, and special events. Elegant updos, flowing curls, sleek styles. Book your professional hair styling today.",
    },
    henna: {
      title: "Professional Henna Services in Dubai | Bridal & Party Mehndi - Rora Beauty",
      description: "Traditional and contemporary henna artistry in Dubai. Arabic, Indian, and modern designs for weddings, parties, and celebrations. Safe, natural henna application.",
    },
  },

  socials: {
    instagram: "https://instagram.com/rorabeauty",
    facebook: "https://facebook.com/rorabeauty",
  },

  navigation: [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/portfolio", label: "Portfolio" },
    { href: "/about", label: "About" },
    { href: "/pricing", label: "Pricing" },
    { href: "/faq", label: "FAQ" },
    { href: "/contact", label: "Contact" },
  ],

  hero: {
    title: "Luxury Home Beauty Services in Dubai",
    subtitle: "Pedicure & manicure, hair styling, waxing, facials, henna, kids services, and curated beauty packages delivered to your home with a premium, hotel-spa experience.",
    ctaLabel: "Book on WhatsApp",
    ctaLink: "https://wa.me/971505088827?text=Hello%2C%20I%20would%20like%20to%20book%20a%20beauty%20service",
    heroImage: "media/luxury_bridal_makeup_application_hero.webp",
  },

  about: {
    heading: "About Rora Beauty",
    subheading: "Bringing luxury home beauty services to Dubai with passion, expertise, and unwavering commitment to excellence",
    story: [
      "Rora Beauty was founded with a vision to provide exceptional home beauty services that celebrate every woman's unique beauty. Based in Dubai, we specialize in creating unforgettable looks for life's most precious moments.",
      "Our team combines traditional artistry with modern techniques, offering professional makeup, manicure, pedicure, hair styling, henna, waxing & threading, facial treatments, kids pamper services and bespoke beauty packages using premium international products.",
      "Licensed and certified by Dubai's Department of Economic Development, we maintain the highest standards of professionalism, hygiene, and service excellence. Every client receives personalized attention and expert care from our dedicated beauty professionals."
    ],
    values: [
      { name: "Excellence", description: "Uncompromising quality in every service we provide" },
      { name: "Passion", description: "Genuine love for beauty artistry and client satisfaction" },
      // Note: The other 2 values' text was truncated in the bundle; the icons suggest "Trust/Safety" and "Convenience/Home Service"
    ],
    ownerImage: "media/owner_rowda_sultan_portrait.webp",
    interiorImage: "media/salon_ambiance_interior_shot.webp",
  },

  categories: [
    {
      id: 1,
      name: "Makeup Services",
      slug: "makeup",
      tagline: "Professional makeup artistry for every occasion",
      description: "Professional makeup artistry for every occasion. From natural beauty to glamorous transformations, we create stunning looks tailored to your style and event.",
      heroImage: "media/makeup_service_close_up_shot.webp",
      coverImage: "media/luxury_bridal_makeup_application_hero.webp",
      link: "/services/makeup",
      priceRange: "AED 250 - AED 1,500",
      serviceLabels: ["Bridal Makeup", "Party Makeup", "Photoshoot Makeup", "Natural Makeup", "Touch-up Services"],
      order: 1,
      isActive: true,
    },
    {
      id: 2,
      name: "Manicure & Pedicure",
      slug: "manicure-pedicure",
      tagline: "Luxury hand and foot treatments",
      description: "Luxury hand and foot treatments delivered to your home, including classic and gel finishes, spa pedicures, extensions, and detailed nail art.",
      heroImage: "media/nails_manicure_pedicure_hero.webp",
      coverImage: "media/close_up_editorial.webp",
      link: "/services/manicure-pedicure",
      priceRange: "AED 120 - AED 450",
      serviceLabels: ["Classic Manicure", "Gel Manicure", "Spa Pedicure", "Gel Pedicure", "Extensions & Nail Art"],
      order: 2,
      isActive: true,
    },
    {
      id: 3,
      name: "Hair Styling",
      slug: "hair",
      tagline: "Expert hair styling for every occasion",
      description: "Expert hair styling that complements your look perfectly. Whether you prefer elegant updos, romantic curls, or sleek straight styles, we make your vision a reality.",
      heroImage: "media/bridal_hair_styling_updo.webp",
      coverImage: "media/bridal_updo_hairstyle_portfolio.webp",
      link: "/services/hair",
      priceRange: "AED 200 - AED 800",
      serviceLabels: ["Bridal Hair Styling", "Elegant Updos", "Curls & Waves", "Straightening", "Hair Accessories"],
      order: 3,
      isActive: true,
    },
    {
      id: 4,
      name: "Henna Services",
      slug: "henna",
      tagline: "Traditional and contemporary henna artistry",
      description: "Traditional and contemporary henna artistry. Intricate designs for weddings, parties, and celebrations, honoring cultural traditions with modern elegance.",
      heroImage: "media/arabic_bridal_henna_design.webp",
      coverImage: "media/indian_bridal_henna_portfolio.webp",
      link: "/services/henna",
      priceRange: "AED 150 - AED 600",
      serviceLabels: ["Bridal Henna", "Arabic Designs", "Indian Patterns", "Minimal Modern", "Party Henna"],
      order: 4,
      isActive: true,
    },
    {
      id: 5,
      name: "Waxing & Threading",
      slug: "waxing-threading",
      tagline: "Professional hair removal services",
      description: "Professional hair removal services for face and body, including full-body waxing, bikini, Hollywood, face wax, and threading in the comfort of your home.",
      heroImage: "media/waxing_home_service_hero.webp",
      coverImage: "media/waxing_home_service_hero.webp",
      link: "/services/waxing-threading",
      priceRange: "AED 80 - AED 500",
      serviceLabels: ["Full Body Wax", "Bikini / Hollywood", "Face Wax", "Threading", "Maintenance Packages"],
      order: 5,
      isActive: true,
    },
    {
      id: 6,
      name: "Facial Treatments",
      slug: "facial",
      tagline: "Customized facial treatments for radiant skin",
      description: "Customized facial treatments to hydrate, brighten, deeply cleanse, and rejuvenate your skin for a healthy, long-lasting glow.",
      heroImage: "media/facial_treatment_home_spa_hero.webp",
      coverImage: "media/facial_treatment_home_spa_hero.webp",
      link: "/services/facial",
      priceRange: "AED 180 - AED 650",
      serviceLabels: ["Hydrating Facial", "Brightening Facial", "Deep Cleansing", "Anti-Aging", "Event-Ready Glow"],
      order: 6,
      isActive: true,
    },
    {
      id: 7,
      name: "Kids Pamper & Packages",
      slug: "kids-packages",
      tagline: "Gentle pampering for little ones",
      description: "Gentle kids pamper sessions and curated beauty packages designed for special occasions, bridal events, and group bookings.",
      heroImage: "media/kids_beauty_pamper_hero.webp",
      coverImage: "media/kids_beauty_pamper_hero.webp",
      link: "/services/kids-packages",
      priceRange: "AED 100 - AED 2,500",
      serviceLabels: ["Kids Manicure", "Kids Pedicure", "Kids Hairstyles", "Bridal Packages", "Group & Spa Packages"],
      order: 7,
      isActive: true,
    },
  ],

  services: [
    // ── Makeup Services ──
    {
      id: 1, categoryId: 1, categorySlug: "makeup",
      name: "Bridal Makeup",
      slug: "bridal-makeup",
      shortDescription: "Create your dream bridal look with our expert makeup artists.",
      description: "Create your dream bridal look with our expert makeup artists. Long-lasting, photo-ready makeup that makes you look stunning all day.",
      priceFrom: 800, priceTo: 1500, currency: "AED",
      features: ["Luxury makeup products", "Trial session included", "Long-lasting formula", "Photo-finish techniques", "Lash application", "Touch-up kit provided"],
      images: ["media/luxury_bridal_makeup_application_hero.webp", "media/glamorous_bridal_makeup_portfolio.webp"],
      badge: "Popular", order: 1, isActive: true,
    },
    {
      id: 2, categoryId: 1, categorySlug: "makeup",
      name: "Party Makeup",
      slug: "party-makeup",
      shortDescription: "Glamorous makeup for any celebration.",
      description: "Glamorous makeup for any celebration. From subtle elegance to bold drama, we customize your look to match your style and occasion.",
      priceFrom: 400, priceTo: 800, currency: "AED",
      features: ["Evening-appropriate looks", "Shimmer & highlighter", "Bold or natural options", "Lash application", "1-hour service", "Complimentary touch-up advice"],
      images: ["media/dramatic_party_makeup.webp", "media/gold_party_makeup_portfolio.webp"],
      badge: null, order: 2, isActive: true,
    },
    {
      id: 3, categoryId: 1, categorySlug: "makeup",
      name: "Photoshoot Makeup",
      slug: "photoshoot-makeup",
      shortDescription: "Professional makeup designed specifically for cameras.",
      description: "Professional makeup designed specifically for cameras. High-definition finish that looks flawless in every shot.",
      priceFrom: 500, priceTo: 900, currency: "AED",
      features: ["HD makeup products", "Camera-ready finish", "Contouring & highlighting", "Multiple look changes available", "Editorial techniques", "Consultation included"],
      images: ["media/side_profile_glitter_makeup.webp"],
      badge: null, order: 3, isActive: true,
    },
    {
      id: 4, categoryId: 1, categorySlug: "makeup",
      name: "Natural Makeup",
      slug: "natural-makeup",
      shortDescription: "Enhance your natural beauty with a fresh, radiant look.",
      description: "Enhance your natural beauty with a fresh, radiant look. Perfect for everyday elegance or understated special occasions.",
      priceFrom: 250, priceTo: 450, currency: "AED",
      features: ["Fresh, dewy finish", "Subtle enhancement", "Natural color palette", "Lightweight coverage", "30-45 minute service", "Perfect for daytime events"],
      images: ["media/natural_makeup_portfolio_shot.webp", "media/natural_elegant_bridal_makeup.webp"],
      badge: null, order: 4, isActive: true,
    },
    {
      id: 5, categoryId: 1, categorySlug: "makeup",
      name: "Makeup Touch-up",
      slug: "makeup-touch-up",
      shortDescription: "Quick refresh to keep you looking perfect throughout your event.",
      description: "Quick refresh to keep you looking perfect throughout your event. Ideal for long celebrations or photo sessions.",
      priceFrom: 150, priceTo: 300, currency: "AED",
      features: ["Oil control", "Powder refresh", "Lip color reapplication", "Quick fixes", "15-30 minute service", "Available on-site"],
      images: [],
      badge: null, order: 5, isActive: true,
    },
    // ── Hair Styling ──
    {
      id: 6, categoryId: 3, categorySlug: "hair",
      name: "Bridal Hair Styling",
      slug: "bridal-hair-styling",
      shortDescription: "Elegant bridal hairstyles that complete your wedding day look.",
      description: "Elegant bridal hairstyles that complete your wedding day look. From classic updos to flowing styles, we create the perfect complement to your bridal beauty.",
      priceFrom: 500, priceTo: 800, currency: "AED",
      features: ["Trial session included", "Accessories placement", "Long-lasting hold", "Veil integration", "2-3 hours service", "Touch-up kit provided"],
      images: ["media/bridal_hair_styling_updo.webp", "media/elaborate_bridal_hairstyle.webp"],
      badge: "Popular", order: 1, isActive: true,
    },
    {
      id: 7, categoryId: 3, categorySlug: "hair",
      name: "Elegant Updos",
      slug: "elegant-updos",
      shortDescription: "Sophisticated updo hairstyles for any formal occasion.",
      description: "Sophisticated updo hairstyles for any formal occasion. Perfect for parties, galas, and special events that require polished elegance.",
      priceFrom: 300, priceTo: 500, currency: "AED",
      features: ["Custom design", "Braiding techniques", "Pin curl styling", "Hair accessories", "1-2 hours service", "Strong hold products"],
      images: ["media/bridal_updo_hairstyle_portfolio.webp"],
      badge: null, order: 2, isActive: true,
    },
    {
      id: 8, categoryId: 3, categorySlug: "hair",
      name: "Curls & Waves",
      slug: "curls-waves",
      shortDescription: "Luxurious curls and romantic waves that add volume and movement.",
      description: "Luxurious curls and romantic waves that add volume and movement. From bouncy curls to soft beach waves, we create your ideal flowing style.",
      priceFrom: 250, priceTo: 450, currency: "AED",
      features: ["Barrel curls", "Beach waves", "Vintage waves", "Heat protection", "1-1.5 hours service", "Finishing products included"],
      images: ["media/curls_hairstyle_portfolio_shot.webp"],
      badge: null, order: 3, isActive: true,
    },
    {
      id: 9, categoryId: 3, categorySlug: "hair",
      name: "Straightening & Sleek Styles",
      slug: "straightening-sleek-styles",
      shortDescription: "Smooth, glossy straight hair or sleek pulled-back looks.",
      description: "Smooth, glossy straight hair or sleek pulled-back looks. Perfect for modern elegance and contemporary style.",
      priceFrom: 200, priceTo: 400, currency: "AED",
      features: ["Professional straightening", "Sleek ponytails", "Heat protection", "Shine treatment", "45 minutes - 1 hour", "Humidity protection"],
      images: [],
      badge: null, order: 4, isActive: true,
    },
    // ── Henna Services ──
    {
      id: 10, categoryId: 4, categorySlug: "henna",
      name: "Bridal Henna",
      slug: "bridal-henna",
      shortDescription: "Intricate, elaborate henna designs for the bride.",
      description: "Intricate, elaborate henna designs for the bride. Full hands and feet coverage with detailed patterns that honor tradition while celebrating your special day.",
      priceFrom: 400, priceTo: 600, currency: "AED",
      features: ["Full hands & feet", "Intricate detailing", "Traditional patterns", "4-6 hours application", "Premium quality henna", "Deep, rich color"],
      images: ["media/indian_bridal_henna_portfolio.webp"],
      badge: "Popular", order: 1, isActive: true,
    },
    {
      id: 11, categoryId: 4, categorySlug: "henna",
      name: "Arabic Henna Designs",
      slug: "arabic-henna-designs",
      shortDescription: "Bold, flowing Arabic patterns with elegant floral motifs.",
      description: "Bold, flowing Arabic patterns with elegant floral motifs. Perfect for weddings and celebrations with a modern Middle Eastern aesthetic.",
      priceFrom: 200, priceTo: 400, currency: "AED",
      features: ["Flowing patterns", "Floral motifs", "Bold design elements", "Hands or feet", "2-3 hours application", "Traditional elegance"],
      images: ["media/arabic_bridal_henna_design.webp", "media/intricate_arabic_henna_design.webp"],
      badge: null, order: 2, isActive: true,
    },
    {
      id: 12, categoryId: 4, categorySlug: "henna",
      name: "Indian Henna Patterns",
      slug: "indian-henna-patterns",
      shortDescription: "Detailed Indian mehndi with intricate paisley and geometric designs.",
      description: "Detailed Indian mehndi with intricate paisley and geometric designs. Rich in symbolism and breathtakingly beautiful.",
      priceFrom: 250, priceTo: 450, currency: "AED",
      features: ["Paisley patterns", "Geometric designs", "Dense coverage", "Symbolic elements", "3-4 hours application", "Traditional artistry"],
      images: ["media/indian_bridal_henna_portfolio.webp"],
      badge: null, order: 3, isActive: true,
    },
    {
      id: 13, categoryId: 4, categorySlug: "henna",
      name: "Minimal Modern Henna",
      slug: "minimal-modern-henna",
      shortDescription: "Contemporary, minimalist henna designs for the modern aesthetic.",
      description: "Contemporary, minimalist henna designs for the modern aesthetic. Simple, elegant patterns that make a statement with refined beauty.",
      priceFrom: 150, priceTo: 250, currency: "AED",
      features: ["Modern patterns", "Clean lines", "Delicate designs", "Quick application", "1-2 hours service", "Contemporary style"],
      images: ["media/minimal_henna_design_portfolio.webp"],
      badge: null, order: 4, isActive: true,
    },
    // ── Manicure & Pedicure (labels only — no detailed service page found) ──
    {
      id: 14, categoryId: 2, categorySlug: "manicure-pedicure",
      name: "Classic Manicure",
      slug: "classic-manicure",
      shortDescription: "Classic nail care and polish application.",
      description: "TODO_CONTENT — detailed description not found on live site (category page links to /contact, no dedicated service page).",
      priceFrom: 120, priceTo: null, currency: "AED",
      features: [], images: ["media/close_up_editorial.webp"],
      badge: null, order: 1, isActive: true,
    },
    {
      id: 15, categoryId: 2, categorySlug: "manicure-pedicure",
      name: "Gel Manicure",
      slug: "gel-manicure",
      shortDescription: "Long-lasting gel nail finish.",
      description: "TODO_CONTENT",
      priceFrom: null, priceTo: null, currency: "AED",
      features: [], images: [],
      badge: null, order: 2, isActive: true,
    },
    {
      id: 16, categoryId: 2, categorySlug: "manicure-pedicure",
      name: "Spa Pedicure",
      slug: "spa-pedicure",
      shortDescription: "Luxurious spa pedicure treatment.",
      description: "TODO_CONTENT",
      priceFrom: null, priceTo: null, currency: "AED",
      features: [], images: ["media/nails_manicure_pedicure_hero.webp"],
      badge: null, order: 3, isActive: true,
    },
    {
      id: 17, categoryId: 2, categorySlug: "manicure-pedicure",
      name: "Gel Pedicure",
      slug: "gel-pedicure",
      shortDescription: "Gel finish pedicure for lasting colour.",
      description: "TODO_CONTENT",
      priceFrom: null, priceTo: null, currency: "AED",
      features: [], images: [],
      badge: null, order: 4, isActive: true,
    },
    {
      id: 18, categoryId: 2, categorySlug: "manicure-pedicure",
      name: "Extensions & Nail Art",
      slug: "extensions-nail-art",
      shortDescription: "Nail extensions and detailed nail art.",
      description: "TODO_CONTENT",
      priceFrom: null, priceTo: 450, currency: "AED",
      features: [], images: [],
      badge: null, order: 5, isActive: true,
    },
    // ── Waxing & Threading (labels only) ──
    {
      id: 19, categoryId: 5, categorySlug: "waxing-threading",
      name: "Full Body Wax",
      slug: "full-body-wax",
      shortDescription: "Complete body waxing in the comfort of your home.",
      description: "TODO_CONTENT",
      priceFrom: null, priceTo: 500, currency: "AED",
      features: [], images: ["media/waxing_home_service_hero.webp"],
      badge: null, order: 1, isActive: true,
    },
    {
      id: 20, categoryId: 5, categorySlug: "waxing-threading",
      name: "Bikini / Hollywood",
      slug: "bikini-hollywood",
      shortDescription: "Bikini and Hollywood waxing services.",
      description: "TODO_CONTENT",
      priceFrom: null, priceTo: null, currency: "AED",
      features: [], images: [],
      badge: null, order: 2, isActive: true,
    },
    {
      id: 21, categoryId: 5, categorySlug: "waxing-threading",
      name: "Face Wax",
      slug: "face-wax",
      shortDescription: "Gentle facial waxing for smooth skin.",
      description: "TODO_CONTENT",
      priceFrom: 80, priceTo: null, currency: "AED",
      features: [], images: [],
      badge: null, order: 3, isActive: true,
    },
    {
      id: 22, categoryId: 5, categorySlug: "waxing-threading",
      name: "Threading",
      slug: "threading",
      shortDescription: "Precise threading for eyebrows and facial hair.",
      description: "TODO_CONTENT",
      priceFrom: null, priceTo: null, currency: "AED",
      features: [], images: [],
      badge: null, order: 4, isActive: true,
    },
    {
      id: 23, categoryId: 5, categorySlug: "waxing-threading",
      name: "Maintenance Packages",
      slug: "maintenance-packages",
      shortDescription: "Regular waxing packages at value prices.",
      description: "TODO_CONTENT",
      priceFrom: null, priceTo: null, currency: "AED",
      features: [], images: [],
      badge: null, order: 5, isActive: true,
    },
    // ── Facial Treatments (labels only) ──
    {
      id: 24, categoryId: 6, categorySlug: "facial",
      name: "Hydrating Facial",
      slug: "hydrating-facial",
      shortDescription: "Deep hydration facial for dry and tired skin.",
      description: "TODO_CONTENT",
      priceFrom: 180, priceTo: null, currency: "AED",
      features: [], images: ["media/facial_treatment_home_spa_hero.webp"],
      badge: null, order: 1, isActive: true,
    },
    {
      id: 25, categoryId: 6, categorySlug: "facial",
      name: "Brightening Facial",
      slug: "brightening-facial",
      shortDescription: "Brighten dull skin for a radiant glow.",
      description: "TODO_CONTENT",
      priceFrom: null, priceTo: null, currency: "AED",
      features: [], images: [],
      badge: null, order: 2, isActive: true,
    },
    {
      id: 26, categoryId: 6, categorySlug: "facial",
      name: "Deep Cleansing",
      slug: "deep-cleansing",
      shortDescription: "Thorough cleansing facial for clear pores.",
      description: "TODO_CONTENT",
      priceFrom: null, priceTo: null, currency: "AED",
      features: [], images: [],
      badge: null, order: 3, isActive: true,
    },
    {
      id: 27, categoryId: 6, categorySlug: "facial",
      name: "Anti-Aging",
      slug: "anti-aging",
      shortDescription: "Anti-aging facial to reduce fine lines and wrinkles.",
      description: "TODO_CONTENT",
      priceFrom: null, priceTo: null, currency: "AED",
      features: [], images: [],
      badge: null, order: 4, isActive: true,
    },
    {
      id: 28, categoryId: 6, categorySlug: "facial",
      name: "Event-Ready Glow",
      slug: "event-ready-glow",
      shortDescription: "Pre-event facial for a photo-ready complexion.",
      description: "TODO_CONTENT",
      priceFrom: null, priceTo: 650, currency: "AED",
      features: [], images: [],
      badge: null, order: 5, isActive: true,
    },
    // ── Kids & Packages (labels only) ──
    {
      id: 29, categoryId: 7, categorySlug: "kids-packages",
      name: "Kids Manicure",
      slug: "kids-manicure",
      shortDescription: "Mini manicure for little ones.",
      description: "TODO_CONTENT",
      priceFrom: 100, priceTo: null, currency: "AED",
      features: [], images: ["media/kids_beauty_pamper_hero.webp"],
      badge: null, order: 1, isActive: true,
    },
    {
      id: 30, categoryId: 7, categorySlug: "kids-packages",
      name: "Kids Pedicure",
      slug: "kids-pedicure",
      shortDescription: "Mini pedicure for children.",
      description: "TODO_CONTENT",
      priceFrom: null, priceTo: null, currency: "AED",
      features: [], images: [],
      badge: null, order: 2, isActive: true,
    },
    {
      id: 31, categoryId: 7, categorySlug: "kids-packages",
      name: "Kids Hairstyles",
      slug: "kids-hairstyles",
      shortDescription: "Fun hairstyles for little princesses.",
      description: "TODO_CONTENT",
      priceFrom: null, priceTo: null, currency: "AED",
      features: [], images: [],
      badge: null, order: 3, isActive: true,
    },
  ],

  packages: [
    {
      id: 1,
      name: "Bridal Gold",
      slug: "bridal-gold",
      price: 2200,
      currency: "AED",
      features: [
        "Bridal makeup with trial session",
        "Elegant bridal updo hairstyle",
        "Lash application included",
        "Touch-up kit provided",
        "Up to 4 hours service",
        "Premium products used",
        "Hair accessories placement"
      ],
      popular: false,
      order: 1,
      isActive: true,
    },
    {
      id: 2,
      name: "Bridal Platinum",
      slug: "bridal-platinum",
      price: 3000,
      currency: "AED",
      features: [
        "Full bridal makeup with trial",
        "Bridal hairstyling with trial",
        "Full hands & feet henna",
        "Lash & hair accessories",
        "Touch-up kit & photos",
        "All day availability",
        "Priority booking",
        "Complimentary mother's makeup"
      ],
      popular: true,
      order: 2,
      isActive: true,
    },
    {
      id: 3,
      name: "Party Glam",
      slug: "party-glam",
      price: 650,
      currency: "AED",
      features: [
        "Party makeup application",
        "Elegant hairstyle",
        "Lash application",
        "Up to 2 hours service",
        "High-end products",
        "Touch-up advice included"
      ],
      popular: false,
      order: 3,
      isActive: true,
    },
    {
      id: 4,
      name: "Henna Bridal",
      slug: "henna-bridal",
      price: 500,
      currency: "AED",
      features: [
        "Full hands henna design",
        "Full feet henna design",
        "Traditional or modern style",
        "Premium quality henna",
        "4-6 hours application",
        "Aftercare instructions",
        "Custom design consultation"
      ],
      popular: false,
      order: 4,
      isActive: true,
    },
  ],

  testimonials: [
    {
      id: 1,
      name: "Fatima Al-Hashimi",
      service: "Bridal Makeup & Hair",
      text: "Rora Beauty made my wedding day absolutely perfect! The team was professional, and my makeup lasted the entire celebration. I felt like a queen!",
      image: "media/bridal_client_testimonial_portrait.webp",
      rating: 5,
    },
    {
      id: 2,
      name: "Layla Mohammed",
      service: "Henna & Party Makeup",
      text: "The henna design was breathtakingly beautiful, and the makeup was flawless. I received so many compliments! Highly recommended for any special occasion.",
      image: "media/client_testimonial_portrait_one.webp",
      rating: 5,
    },
    {
      id: 3,
      name: "Sara Abdullah",
      service: "Hair Styling",
      text: "I've tried many salons in Dubai, but Rora Beauty truly stands out. The attention to detail and personalized service is unmatched. Will definitely return!",
      image: "media/party_makeup_client_testimonial.webp",
      rating: 5,
    },
  ],

  portfolio: [
    { id: "1", title: "Glamorous Bridal Makeup", category: "Makeup", caption: "Dramatic bridal makeup featuring smokey gold eyes, sculpted contours, and a radiant complexion for a stunning wedding day look.", image: "media/glamorous_bridal_makeup_portfolio.webp" },
    { id: "2", title: "Natural Everyday Elegance", category: "Makeup", caption: "Fresh and natural makeup look emphasizing glowing skin, subtle contouring, and soft neutral tones for effortless daily beauty.", image: "media/natural_makeup_portfolio_shot.webp" },
    { id: "3", title: "Rose Gold Bridal Beauty", category: "Makeup", caption: "Romantic rose gold bridal makeup with soft shimmer, delicate lashes, and a timeless, elegant finish perfect for wedding photography.", image: "media/rose_gold_bridal_portfolio.webp" },
    { id: "4", title: "Party Glam Gold Shimmer", category: "Makeup", caption: "Bold party makeup featuring shimmering gold eyeshadow, dramatic liner, and glossy lips for an unforgettable evening celebration.", image: "media/gold_party_makeup_portfolio.webp" },
    { id: "5", title: "Elegant Bridal Updo", category: "Hair", caption: "Sophisticated bridal updo with intricate braiding, soft curls, and pearl accessories creating a timeless wedding hairstyle.", image: "media/bridal_updo_hairstyle_portfolio.webp" },
    { id: "6", title: "Luxurious Flowing Curls", category: "Hair", caption: "Voluminous, bouncy curls cascading beautifully with shine and movement, perfect for formal events and special occasions.", image: "media/curls_hairstyle_portfolio_shot.webp" },
    { id: "7", title: "Indian Bridal Henna", category: "Henna", caption: "Intricate Indian mehndi design featuring traditional paisley patterns, geometric motifs, and symbolic elements covering hands and wrists.", image: "media/indian_bridal_henna_portfolio.webp" },
    { id: "8", title: "Arabic Floral Henna", category: "Henna", caption: "Elegant Arabic henna with flowing floral patterns and bold design elements creating a sophisticated Middle Eastern aesthetic.", image: "media/arabic_bridal_henna_design.webp" },
    { id: "9", title: "Modern Minimal Henna", category: "Henna", caption: "Contemporary minimalist henna design with clean lines and delicate patterns perfect for modern brides and fashion-forward events.", image: "media/minimal_henna_design_portfolio.webp" },
    { id: "10", title: "Traditional Feet Henna", category: "Henna", caption: "Detailed henna artistry on feet featuring symmetrical geometric patterns and traditional motifs.", image: "media/henna_feet_design_portfolio.webp" },
    { id: "11", title: "Bridal Makeup with Gold Details", category: "Makeup", caption: "Luxurious bridal makeup featuring warm gold tones, precise contouring, and jewel-toned accents.", image: "media/bridal_makeup_with_gold_details.webp" },
    { id: "12", title: "Elaborate Bridal Hairstyle", category: "Hair", caption: "Complex bridal hairstyle combining braids, curls, and floral accessories.", image: "media/elaborate_bridal_hairstyle.webp" },
    { id: "13", title: "Intricate Arabic Henna", category: "Henna", caption: "Highly detailed Arabic henna design covering the full hand with flowing vines and geometric elements.", image: "media/intricate_arabic_henna_design.webp" },
    { id: "14", title: "Natural Elegant Bridal Makeup", category: "Makeup", caption: "Soft, natural bridal makeup focused on flawless skin, subtle shimmer, and timeless elegance for photography-ready results.", image: "media/natural_elegant_bridal_makeup.webp" },
    { id: "15", title: "Owner Portrait", category: "Makeup", caption: "Signature beauty look on owner Rowda Sultan, showcasing refined makeup artistry and brand personality.", image: "media/owner_rowda_sultan_portrait.webp" },
    { id: "16", title: "Party Makeup Transformation", category: "Makeup", caption: "Before-and-after style transformation highlighting the power of professional party makeup and glowing skin.", image: "media/party_makeup_transformation_comparison.webp" },
    { id: "17", title: "Salon Ambiance Interior", category: "Studio", caption: "Warm and inviting salon interior showcasing the relaxing ambiance and attention to detail at Rora Beauty.", image: "media/salon_ambiance_interior_shot.webp" },
    { id: "18", title: "Side Profile Glitter Glam", category: "Makeup", caption: "Side-profile makeup look with sparkling glitter accents and sculpted features for editorial-style beauty.", image: "media/side_profile_glitter_makeup.webp" },
    { id: "19", title: "Luxury Pedicure & Manicure at Home", category: "Pedicure & Manicure", caption: "Perfectly polished hands and feet with a luxury home-service setup.", image: "media/nails_manicure_pedicure_hero.webp" },
    { id: "20", title: "Dramatic Party Makeup", category: "Makeup", caption: "Bold and glamorous party makeup with dramatic eye makeup and sculpted features.", image: "media/dramatic_party_makeup.webp" },
  ],

  faqs: [
    {
      question: "How do I book an appointment?",
      answer: "Booking is easy! You can book directly through WhatsApp by clicking any 'Book on WhatsApp' button on our website, call us at +971 50 508 8827, or email us at Rora.beauty.2022@gmail.com. We recommend booking at least 2-3 weeks in advance for bridal services and 1 week for other services."
    },
    {
      question: "What is your cancellation policy?",
      answer: "We require 48 hours advance notice for cancellations to receive a full refund. Cancellations made less than 48 hours before your appointment may be subject to a cancellation fee. For bridal packages, we require at least 1 week notice due to the extensive preparation involved."
    },
    {
      question: "Do you provide home service?",
      answer: "Yes! We provide mobile beauty services and can come to your home, hotel, or venue anywhere in Dubai. A travel fee may apply based on location. This is especially convenient for bridal parties and group bookings where everyone can get ready together."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept cash, bank transfer, and all major credit/debit cards. For bridal packages, we require a 50% deposit to secure your booking, with the balance due on the day of service. Payment receipts are provided for all transactions."
    },
    {
      question: "Are your products hygienic and safe?",
      answer: "Absolutely! We use only premium, original beauty products from international brands. All tools are sanitized after each use, and we follow strict hygiene protocols. Makeup brushes and sponges are cleaned and disinfected, and we use disposable applicators where appropriate."
    },
    {
      question: "Do you do trial sessions for bridal makeup?",
      answer: "Yes, all our bridal packages include one complimentary trial session. This allows you to test your makeup and hair look before the big day and make any adjustments. The trial typically takes 2-3 hours and should be scheduled 2-4 weeks before your wedding."
    },
    {
      question: "How long does each service take?",
      answer: "Timing varies by service: Bridal makeup 2-3 hours, party makeup 1-1.5 hours, hair styling 1-2 hours, henna 2-6 hours depending on design complexity, manicure/pedicure 45 min - 1.5 hours, waxing varies by area."
    },
    {
      question: "What are your working hours?",
      answer: "We operate 7 days a week with flexible hours to accommodate your schedule. For bridal services, we can start as early as 5 AM if needed. Our typical hours are 9 AM to 9 PM, but we can be flexible for special occasions."
    },
  ],

  quickServiceLabels: [
    { label: "Manicure", description: "Classic, gel & nail art", image: "media/close_up_editorial.webp", alt: "Manicure services at home" },
    { label: "Pedicure", description: "Spa pedicures & foot treatments", image: "media/nails_manicure_pedicure_hero.webp", alt: "Pedicure services at home" },
    { label: "Henna", description: "Bridal & party designs", image: "media/indian_bridal_henna_portfolio.webp", alt: "Henna designs at home" },
    { label: "Hair Styling", description: "Bridal hair & occasion styles", image: "media/bridal_updo_hairstyle_portfolio.webp", alt: "Bridal updo hairstyle at home" },
    { label: "Waxing & Threading", description: "Face & body hair removal", image: "media/waxing_home_service_hero.webp", alt: "Waxing and threading services" },
    { label: "Facials", description: "Skin treatments & glow", image: "media/facial_treatment_home_spa_hero.webp", alt: "Facial treatment at home" },
    { label: "Kids", description: "Mini pampering for kids", image: "media/kids_beauty_pamper_hero.webp", alt: "Kids beauty pamper" },
    { label: "Packages", description: "Bridal & group offers", image: "media/luxury_bridal_makeup_application_hero.webp", alt: "Bridal and group beauty packages" },
  ],

  jsonLd: {
    type: "BeautySalon",
    name: "Rora Beauty",
    description: "Luxury home beauty services in Dubai including bridal and party makeup, manicure, pedicure, hair styling, henna, waxing, facials, kids services, and curated beauty packages.",
    telephone: "+971505088827",
    email: "Rora.beauty.2022@gmail.com",
    priceRange: "AED 200 - AED 3000",
    url: "https://rorabeauty.ae",
  },

  sitemapUrls: [
    "https://rorabeauty.ae/",
    "https://rorabeauty.ae/services",
    "https://rorabeauty.ae/services/makeup",
    "https://rorabeauty.ae/services/hair",
    "https://rorabeauty.ae/services/henna",
    "https://rorabeauty.ae/portfolio",
    "https://rorabeauty.ae/about",
    "https://rorabeauty.ae/pricing",
    "https://rorabeauty.ae/faq",
    "https://rorabeauty.ae/contact",
    "https://rorabeauty.ae/terms",
    "https://rorabeauty.ae/privacy",
  ],
};

// Save data.json
await fs.writeFile('output/data.json', JSON.stringify(data, null, 2));
console.log('✅ Saved output/data.json');

// Create Two Fold branded version
const twoFoldJson = JSON.stringify(data)
  .replace(/Rora Beauty Salon/g, 'Two Fold Beauty Salon')
  .replace(/Rora Beauty/g, 'Two Fold Beauty Salon')
  .replace(/RoraBeauty/g, 'TwoFoldBeauty')
  .replace(/Rora\.beauty\.2022@gmail\.com/g, 'TODO_CONTENT_NEW_EMAIL')
  .replace(/\bRora\b/g, 'Two Fold')
  .replace(/rorabeauty\.ae/g, 'TODO_CONTENT_NEW_DOMAIN')
  .replace(/rorabeauty/g, 'twofoldbeauty')
  .replace(/971505088827/g, 'TODO_CONTENT_NEW_PHONE');

await fs.writeFile('output/data.twofold.json', JSON.stringify(JSON.parse(twoFoldJson), null, 2));
console.log('✅ Saved output/data.twofold.json');

// Summary
console.log(`\n📊 Data Summary:`);
console.log(`   Categories: ${data.categories.length}`);
console.log(`   Services: ${data.services.length}`);
console.log(`   Packages: ${data.packages.length}`);
console.log(`   Testimonials: ${data.testimonials.length}`);
console.log(`   Portfolio items: ${data.portfolio.length}`);
console.log(`   FAQs: ${data.faqs.length}`);
console.log(`   Media files: 32`);

