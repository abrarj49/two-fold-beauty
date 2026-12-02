export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  tag: string;
  category: "Bridal" | "Henna" | "Hair" | "Skincare" | "Nails";
  readTime: string;
  publishDate: string;
  author: {
    name: string;
    role: string;
    image: string;
  };
  image: string;
  content: {
    heading: string;
    paragraphs: string[];
    quote?: string;
  }[];
  relatedService: {
    name: string;
    href: string;
  };
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "bridal-makeup-trends-2026",
    title: "The 2026 Bridal Makeup Blueprint: Parisian Radiance & Middle Eastern Glamour",
    excerpt: "Discover the emerging bridal aesthetics in Dubai, blending whisper-light skin prep with bold, defined eye artistry that withstands desert humidity and midnight celebrations.",
    tag: "BRIDAL TRENDS",
    category: "Bridal",
    readTime: "05 Min Read",
    publishDate: "November 14, 2026",
    author: {
      name: "Farzana Waheed",
      role: "Founder & Master Artist",
      image: "/media/twofold_founder_portrait.webp",
    },
    image: "/media/luxury_bridal_makeup_application_hero.webp",
    content: [
      {
        heading: "The Shift Toward Second-Skin Velvet Glow",
        paragraphs: [
          "For years, Middle Eastern bridal artistry was defined by full-coverage matte canvas. While structure and definition remain quintessential, 2026 is seeing an unprecedented pivot toward skin that breathes. Brides across Emirates Hills and Palm Jumeirah are requesting glass-like hydration veiled with micronized translucent powders.",
          "Our artists start with botanical hyaluronic infusions and 15-minute ice lymphatic drainage before touching any pigment. This creates a cushion of natural plumpness that allows foundation to fuse seamlessly rather than sit as a mask.",
        ],
        quote: "True royal glam isn't about hiding your features—it is sculpting light so you look ethereal in every candela of ballroom illumination.",
      },
      {
        heading: "Heat-Proof & Cry-Proof Setting Protocols",
        paragraphs: [
          "Dubai's climate and lengthy wedding banquets demand hospital-grade formulation discipline. We employ multi-tier micro-misting between each cream contour layer, locking each step into place with hydrophobic polymer polymers.",
          "From tears during vows to 4-hour dance receptions, the result remains untouched: no creases around the smile lines, zero separation on the T-zone, and pure radiance captured in 4K photography.",
        ],
      },
    ],
    relatedService: {
      name: "Royal Bridal Glamour Suite",
      href: "/packages",
    },
  },
  {
    slug: "henna-stain-care-guide",
    title: "How to Achieve Maximum Henna Stain Depth for Wedding Ceremonies",
    excerpt: "Expert secrets from our certified artists on preparation, essential oil infusions, and heat seal techniques for rich, burgundy-black stain longevity.",
    tag: "HENNA CARE",
    category: "Henna",
    readTime: "04 Min Read",
    publishDate: "November 10, 2026",
    author: {
      name: "Farzana Waheed",
      role: "Founder & Master Artist",
      image: "/media/twofold_founder_portrait.webp",
    },
    image: "/media/intricate_arabic_henna_design.webp",
    content: [
      {
        heading: "Preparation: Why Waxing Must Precede Henna by 48 Hours",
        paragraphs: [
          "The greatest inhibitor to deep henna absorption is post-application exfoliation. Any waxing, laser treatments, or aggressive scrubs should take place at least 48 hours prior to your bridal henna appointment.",
          "This ensures hair follicles are fully closed and skin pores are receptive to our organic Rajasthani triple-filtered henna paste infused with pure cajeput and eucalyptus oils.",
        ],
      },
      {
        heading: "The Sugar-Lemon Seal & Overnight Steam Ritual",
        paragraphs: [
          "Once the paste begins to dry, our artists gently dab a warm lemon syrup glaze across the skin. This keeps the paste moist and actively releasing juglone dye molecules deep into the stratum corneum.",
          "Never wash with water during the first 24 hours. Scrape off the dried crust with a blunt card or almond oil, and apply a light layer of vicks or organic balm to induce micro-circulation.",
        ],
        quote: "Warmth is the true secret of mahogany henna stain. Keep your hands wrapped and cozy overnight.",
      },
    ],
    relatedService: {
      name: "Bespoke Bridal Henna Mandala",
      href: "/services/henna",
    },
  },
  {
    slug: "hollywood-waves-vs-updos",
    title: "Hollywood Waves vs. Textured Updos: Choosing Your Signature Evening Hair",
    excerpt: "Unpacking the architectural differences between cascading red-carpet waves and sculptured chignons based on dress neckline, veil weight, and venue ventilation.",
    tag: "HAIR ARCHITECTURE",
    category: "Hair",
    readTime: "06 Min Read",
    publishDate: "November 05, 2026",
    author: {
      name: "Farzana Waheed",
      role: "Founder & Master Artist",
      image: "/media/twofold_founder_portrait.webp",
    },
    image: "/media/bridal_hair_styling_updo.webp",
    content: [
      {
        heading: "Decoding Necklines & Weight Distribution",
        paragraphs: [
          "If your gown features an intricate high collar, heavy crystal embroidery, or dramatic illusion tulle on the back, a high or mid-height textured chignon is non-negotiable. It elongates the neck and keeps expensive stones from catching on hair strands.",
          "Conversely, sweetheart and strapless gowns find their natural soulmate in cascading Hollywood waves that frame the collarbones with sculpted, rhythmic high-gloss ridges.",
        ],
      },
      {
        heading: "Veil Anchoring and Late-Night Transformation",
        paragraphs: [
          "Many Dubai brides choose a multi-phase hair plan: an immaculate pinned updo supporting an 8-pound cathedral lace veil for the zaffe entrance, which our on-site artist gently releases into soft evening waves once the veil is removed.",
          "With Two Fold's private mobile team, an artist remains discreetly on standby in your bridal suite to restyle between segments.",
        ],
      },
    ],
    relatedService: {
      name: "Couture Hair Architecture",
      href: "/services/hair",
    },
  },
  {
    slug: "russian-manicure-difference",
    title: "Why The Russian E-File Manicure Has Become Dubai's Luxury Gold Standard",
    excerpt: "Precision dry cuticle polishing, apex balancing, and 4-week zero-lift retention—how clean medical manicure craft elevates your everyday look.",
    tag: "NAIL ATELIER",
    category: "Nails",
    readTime: "04 Min Read",
    publishDate: "October 28, 2026",
    author: {
      name: "Farzana Waheed",
      role: "Founder & Master Artist",
      image: "/media/twofold_founder_portrait.webp",
    },
    image: "/media/nails_manicure_pedicure_hero.webp",
    content: [
      {
        heading: "Waterless Precision vs. Traditional Soaking",
        paragraphs: [
          "Traditional manicures soak nail plates in warm water, causing keratin to swell. When lacquer is painted over swollen nails, it shrinks upon drying—leading to chips within 48 hours.",
          "The Russian dry manicure utilizes surgical diamond drill bits to gently clear the pterygium and polish cuticle edges with microscope-level accuracy, providing clean canvas right down to the root.",
        ],
      },
      {
        heading: "Apex Architecture for Natural Nail Reinforcement",
        paragraphs: [
          "By applying dense builder gel with a controlled apex curvature, the nail gains architectural resistance against breaks. Whether you prefer milk bath nude or high-gloss burgundy, the surface reflects light like polished marble.",
        ],
      },
    ],
    relatedService: {
      name: "Russian Gel Manicure & Pedicure",
      href: "/services/nails",
    },
  },
  {
    slug: "pre-wedding-skincare-timeline",
    title: "The 30-Day Pre-Wedding Skincare Protocol: Avoid Breakouts & Dullness",
    excerpt: "A calm, dermatologist-aligned countdown of which treatments to indulge in—and which aggressive peels to strictly avoid 14 days before your celebration.",
    tag: "SKIN SANCTUARY",
    category: "Skincare",
    readTime: "05 Min Read",
    publishDate: "October 20, 2026",
    author: {
      name: "Farzana Waheed",
      role: "Founder & Master Artist",
      image: "/media/twofold_founder_portrait.webp",
    },
    image: "/media/facial_treatment_home_spa_hero.webp",
    content: [
      {
        heading: "Day -30 to Day -14: Deep Infusions & Lymphatic Drainage",
        paragraphs: [
          "Four weeks before your event is the prime window for non-invasive hydra-dermabrasion and oxygen infusions. This lifts dead cell build-up, balances sebum production, and resets dullness caused by air conditioning.",
          "Never undergo deep TCA peels or new active retinol formulas within two weeks of your wedding day to prevent barrier flare-ups.",
        ],
      },
      {
        heading: "Day -7 to Day 0: Calm, Barrier Repair & Cryo Sculpting",
        paragraphs: [
          "The final week is exclusively about barrier hydration: centella asiatica, ceramides, pure rosewater mists, and cold-stone gua sha sculpting. When your skin barrier is calm and plump, foundation floats effortlessly.",
        ],
      },
    ],
    relatedService: {
      name: "Hydra-Radiance Mobile Facial",
      href: "/services/facials",
    },
  },
  {
    slug: "home-salon-etiquette-dubai",
    title: "The Private Villa Experience: How We Transform Your Room Into A Royal Salon",
    excerpt: "From professional daylight mirrors to hospital-grade sterilized single-use packs, here is what to expect during your first at-home appointment.",
    tag: "ATELIER SANCTUARY",
    category: "Bridal",
    readTime: "03 Min Read",
    publishDate: "October 12, 2026",
    author: {
      name: "Farzana Waheed",
      role: "Founder & Master Artist",
      image: "/media/twofold_founder_portrait.webp",
    },
    image: "/media/salon_ambiance_interior_shot.webp",
    content: [
      {
        heading: "Complete Independence & Quiet Elegance",
        paragraphs: [
          "Our artists arrive with their own portable vanity lighting stations, padded ergonomic styling chairs, sanitized protective linen rolls, and extension cords. You don't need to arrange or prepare anything.",
          "We set up quietly in your designated dressing room, master bathroom, or guest suite within 10 minutes, leaving zero mess or disruption behind.",
        ],
      },
      {
        heading: "100% Sealed Single-Use Hygiene Standards",
        paragraphs: [
          "Every applicator, file, buffer, mascara wand, and lip brush is unsealed directly in front of you. Tools undergo hospital-grade autoclave sterilization. We take pride in being licensed by the Dubai DET with an impeccable hygiene record.",
        ],
      },
    ],
    relatedService: {
      name: "Full At-Home Pamper Package",
      href: "/packages",
    },
  },
];
