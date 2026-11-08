export interface ProjectItem {
  slug: string;
  title: string;
  categoryUpper: string;
  categoryLabel: string;
  role: string;
  description: string;
  cardImage: string; // Used on / and /projects-2 (600x440)
  gridImage: string; // Used on /projects, /home-2, /home-3, and hero of /projects/:slug
  galleryImages: [string, string, string];
  relatedSlugs: [string, string];
}

export interface BlogItem {
  slug: string;
  encodedSlug?: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  coverImage: string;
  authorName: string;
  authorRole: string;
  authorAvatar: string;
  quote: string;
  secondaryImage: string;
  otherSlugs: [string, string];
}

export const HERO_AVATARS = [
  "/assets/images/YgVvRjIwa5t5l7ct3d1mQK8hI.jpg",
  "/assets/images/AiE9b6zrpiEkWgHSmZP2VmZdieM.jpg",
  "/assets/images/IiY2BZcj8MbLQsU9JeYogAqRwjw.jpg",
];

export const FEATURE_CARDS = [
  {
    title: "Our Work",
    description: "Explore selected projects and\nmy approach to design.",
    iconId: "1442230229",
    btnBg: "#e3f2ff",
    to: "/projects",
  },
  {
    title: "Meet the Circle",
    description:
      "A closer look at my background,\nskills, and creative journey.",
    iconId: "3906487789",
    btnBg: "#ffe7a9",
    to: "#about",
  },
  {
    title: "Let's Collaborate",
    description: "Let’s work together to bring\nyour ideas and vision to life.",
    iconId: "1583505971",
    btnBg: "#dbf5f0",
    to: "/contact",
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    slug: "the-big-shake",
    title: "The Big Shake",
    categoryUpper: "BRAND DESIGN, FRAMER",
    categoryLabel: "Brand Design, Framer",
    role: "Content Strategy",
    description:
      "Built around clarity and consistency, this work defines a refined visual identity shaped by modern aesthetics and cohesive brand expression throughout.",
    cardImage: "/assets/images/trsXJBZFYnylZe9mq4MZuw7Hl1k.jpg",
    gridImage: "/assets/images/BJVofHYnABVbV4V49xHOAhJBGE.jpg",
    galleryImages: [
      "/assets/project-images/ZSUXqFuB4q2pAxQFbZjqkXtHM.jpg",
      "/assets/project-images/LqJmjkxWdhzAAsuCQq8dAZZd4.jpg",
      "/assets/project-images/K3I9c8wuSXWimJaHl368UfNSg.jpg",
    ],
    relatedSlugs: ["transparent-things", "phantom-limb"],
  },
  {
    slug: "transparent-things",
    title: "Transparent Things",
    categoryUpper: "WEB DESIGN, TYPOGRAPHY",
    categoryLabel: "Web Design, Typography",
    role: "UX & UI Design",
    description:
      "With an emphasis on precision and structure, this work brings clarity and modern aesthetics together within a consistent visual system framework.",
    cardImage: "/assets/images/C294xloIIol0AEUqONIkBJSQdo.jpg",
    gridImage: "/assets/images/Cl24M59U7xyg8r6I0chhT4KQ3M.jpg",
    galleryImages: [
      "/assets/project-images/jXV7OS1aTHoY53AfGWkP39AE.jpg",
      "/assets/project-images/PWk99T8LfsFsLXDW7CpvypKkBdw.jpg",
      "/assets/project-images/9sqM9b6wo2BUeXBaQaXTkpKjEcE.jpg",
    ],
    relatedSlugs: ["the-big-shake", "phantom-limb"],
  },
  {
    slug: "phantom-limb",
    title: "Phantom Limb",
    categoryUpper: "LOGO DESIGN, WORDPRESS",
    categoryLabel: "Logo Design, Wordpress",
    role: "Consulting",
    description:
      "By combining clarity with contemporary design thinking, the project delivers a considered visual identity with strong and consistent brand alignment.",
    cardImage: "/assets/images/71Y2D4TN9lwdioEm0OdjvmqGyM.jpg",
    gridImage: "/assets/images/y1VlG6Wre1TcKILhLn3arl5JOk.jpg",
    galleryImages: [
      "/assets/project-images/H10O2hwbXvcpfaumV55VeKHqoQ.jpg",
      "/assets/project-images/Q7ES6pDltCq8Qf8MUFKvgJI9X94.jpg",
      "/assets/project-images/ZHymJ4LyRlGwUqRRb81w1r1aOM.jpg",
    ],
    relatedSlugs: ["the-big-shake", "transparent-things"],
  },
  {
    slug: "heat-lightning",
    title: "Heat Lightning",
    categoryUpper: "WEBFLOW, UX DESIGN",
    categoryLabel: "Webflow, UX Design",
    role: "Web Development",
    description:
      "This project is driven by a refined design approach that balances clarity and intention with contemporary visuals and overall cohesive brand harmony.",
    cardImage: "/assets/images/6s9xilQTkcAOAiPCjmRX1Kzx8.jpg",
    gridImage: "/assets/images/MTzyQALK3SNyXrt0TlUOVL3sCc.jpg",
    galleryImages: [
      "/assets/project-images/DnsU8jA4WRyevGj1g3HLKxN6I6U.jpg",
      "/assets/project-images/vDPUrMEgSS29jIe5dac7Q2RRB3A.jpg",
      "/assets/project-images/MRcokAjes9Fj7fjVcz5nXFirQ.jpg",
    ],
    relatedSlugs: ["the-big-shake", "transparent-things"],
  },
  {
    slug: "koolbloom",
    title: "Koolbloom",
    categoryUpper: "FRAMER, ILLUSTRATION",
    categoryLabel: "Framer, Illustration",
    role: "Brand Design",
    description:
      "Driven by intention and refinement, the design balances clarity with contemporary visuals to create a harmonious and confident brand presence.",
    cardImage: "/assets/images/QQdbYfiupzJuMIWJWPk7Tcq3uSc.jpg",
    gridImage: "/assets/images/QQdbYfiupzJuMIWJWPk7Tcq3uSc.jpg",
    galleryImages: [
      "/assets/project-images/01GGmn4j2reVSs5HmbnIK8SAZIs.jpg",
      "/assets/project-images/4AOn7NHowN706gNOuueMo7TXSs.jpg",
      "/assets/project-images/xH1jnZbmqGHV6qSwVZbCTcRE7o.jpg",
    ],
    relatedSlugs: ["the-big-shake", "transparent-things"],
  },
  {
    slug: "mindflower",
    title: "Mindflower",
    categoryUpper: "IDENTITY, HTML/CSS",
    categoryLabel: "Identity, HTML/CSS",
    role: "Creative Direction",
    description:
      "At its core, the project develops a strong visual language that blends clarity and purpose with contemporary design and brand coherence.",
    cardImage: "/assets/images/RT6sfLb0Pq6tqWKqNRR4VCqb4.jpg",
    gridImage: "/assets/images/RT6sfLb0Pq6tqWKqNRR4VCqb4.jpg",
    galleryImages: [
      "/assets/project-images/qtDbv9PaySVPx25PPjKIBAds7xM.jpg",
      "/assets/project-images/cRB0F3ahqbKpW84MKsUmGlNJiKU.jpg",
      "/assets/project-images/xcR31rBIoMtubVqwbClsUUkcpE0.jpg",
    ],
    relatedSlugs: ["the-big-shake", "transparent-things"],
  },
];

export const HOME_TESTIMONIALS = [
  {
    id: "daniel",
    name: "Daniel Foster",
    role: "Startup Founder",
    avatar: "/assets/images/04FYHwhKJ7oey0DkWQ2ce3uttCU.jpg",
    quote:
      "“I’ve worked with many designers before, but this experience was on another level. The attention to detail and thoughtful approach made the process smooth and enjoyable.”",
  },
  {
    id: "natalie",
    name: "Natalie Brooks",
    role: "Marketing Manager",
    avatar: "/assets/blog-images/6lFzpUPJ2cPz2ba3EGHWArC8cdU.jpg",
    quote:
      "“From the very beginning the collaboration felt effortless. Every idea was carefully refined into something meaningful, and the final result was exactly what we hoped for.”",
  },
  {
    id: "ethan",
    name: "Ethan Caldwell",
    role: "Product Director",
    avatar: "/assets/images/JODxbi9dGWWY9i4OgjtQ0SEGw4.jpg",
    quote:
      "“I wasn’t sure what to expect at first, but everything turned out better than expected. Communication was clear, timelines were respected, and the final result felt modern.”",
  },
];

export const HOME3_TESTIMONIALS = [
  {
    name: "Cory Zamora",
    role: "Product Manager",
    quote:
      "“I’ve worked with many designers before, but this experience was on another level. The attention to detail and thoughtful approach made the process smooth.”",
  },
  {
    name: "Laura Widerski",
    role: "Financial Analyst",
    quote:
      "“From the very beginning the collaboration felt effortless. Every idea was refined into something meaningful, and the final result was exactly what we hoped for.”",
  },
  {
    name: "Jackie Sanders",
    role: "Sales Specialist",
    quote:
      "“I wasn’t sure what to expect at first, but everything turned out better than expected. Communication was clear, timelines respected, and the final result felt modern.”",
  },
  {
    name: "Ethan Collins",
    role: "Product Lead",
    quote:
      "“The balance between aesthetics and usability was exactly what we needed. Every decision felt intentional, and the end product reflects our vision perfectly.”",
  },
];

export const PROCESS_STEPS_HOME1 = [
  {
    num: "01",
    title: "Problem Framing",
    description:
      "I explore insights, and market context to clearly define the problem. Research findings are translated into ideas that shape direction, inform decisions, and establish a strong foundation for the project.",
    bg: "#fbebea",
    iconId: "810259053",
  },
  {
    num: "02",
    title: "Shaping the Idea",
    description:
      "Here, I refine initial ideas into clear concepts by aligning strategy and creativity. I develop structural directions that balance innovation with feasibility, while supporting both brand goals and user expectations.",
    bg: "#dbf5f0",
    iconId: "1537280569",
  },
  {
    num: "03",
    title: "Testing the Experience",
    description:
      "In this phase, I bring concepts to life through prototyping and real-world testing. I validate functionality, usability, and clarity by iterating on feedback, refining details, and resolving issues before final delivery.",
    bg: "#ffe3fb",
    iconId: "3256500994",
  },
  {
    num: "04",
    title: "Polishing the Outcome",
    description:
      "In the final stage of design, thorough attention is given to refine the product, ensuring it meets high standards of quality and functionality through testing, tweaking, and iteration to address any remaining issues.",
    bg: "#e3f2ff",
    iconId: "4100062102",
  },
];

export const PROCESS_STEPS_HOME3 = [
  {
    num: "01",
    title: "Problem Framing",
    description:
      "I explore insights, and market context to clearly define the problem. Research findings are translated into ideas that shape direction, inform decisions, and establish a strong foundation for the project.",
    bg: "#fbebea",
    iconId: "810259053",
  },
  {
    num: "02",
    title: "Concept Development",
    description:
      "Here, I refine initial ideas into clear concepts by aligning strategy and creativity. I develop structural directions that balance innovation with feasibility, while supporting both brand goals and user expectations.",
    bg: "#dbf5f0",
    iconId: "1537280569",
  },
  {
    num: "03",
    title: "Prototyping & Testing",
    description:
      "In this phase, I bring concepts to life through prototyping and real-world testing. I validate functionality, usability, and clarity by iterating on feedback, refining details, and resolving issues before final delivery.",
    bg: "#ffe3fb",
    iconId: "3256500994",
  },
  {
    num: "04",
    title: "Finalize Product",
    description:
      "In the final stage of design, thorough attention is given to refine the product, ensuring it meets high standards of quality and functionality through testing, tweaking, and iteration to address any remaining issues.",
    bg: "#e3f2ff",
    iconId: "4100062102",
  },
];

export const STATS_ITEMS = [
  {
    value: "98%",
    label: "Satisfied happy\ncustomers",
    fillColor: "#fbebea",
    width: 317,
  },
  {
    value: "15",
    label: "Years of work\nexperience",
    fillColor: "#e3e3ff",
    width: 255,
  },
  {
    value: "80+",
    label: "Successful\nprojects done",
    fillColor: "#e3f2ff",
    width: 305,
  },
  {
    value: "10+",
    label: "Design awards\nreceived",
    fillColor: "#dbf5f0",
    width: 293,
  },
  {
    value: "45",
    label: "Travelled around\nthe country",
    fillColor: "#ffe3fb",
    width: 270,
  },
];

export const SKILLS_DATA = [
  { name: "UI Design", percent: 95, color: "#d1e8fd" },
  { name: "Web Design", percent: 97, color: "#dbf2a5" },
  { name: "Framer", percent: 85, color: "#f9d4f4" },
  { name: "Wordpress", percent: 80, color: "#d8d8ff" },
  { name: "Photoshop", percent: 90, color: "#c8f0e8" },
  { name: "Illustration", percent: 65, color: "#fede8d" },
];

export const CAPABILITIES_PILLS = [
  { title: "Mobile Design", iconId: "379938014" },
  { title: "UX & Product Design", iconId: "439119335" },
  { title: "Identity & Branding", iconId: "4286942588" },
  { title: "Illustration", iconId: "3088489496" },
  { title: "Web Development", iconId: "3517830682" },
  { title: "Shopify Integration", iconId: "751828513" },
  { title: "Digital Solutions", iconId: "52792327" },
];

export const HOME2_CAPABILITIES_TABS = [
  {
    tab: "Web Design",
    num: "01",
    title: "Web Design",
    description:
      "I create clean, conversion-focused websites designed to communicate clearly and efficiently. Strong foundations, thoughtful layouts, and smart systems shape each project. The final result is a reliable, scalable web presence built to last.",
    items: [
      {
        iconId: "379938014",
        title: "No-code Design",
        text: "I build flexible, scalable websites using no-code tools, allowing you to manage and update your content easily. This approach ensures faster delivery, smoother workflows, and adaptability.",
      },
      {
        iconId: "52792327",
        title: "CMS Integration",
        text: "I integrate powerful content management systems that make editing effortless. From blogs to dynamic case studies, your content stays organized, structured, and simple to maintain.",
      },
      {
        iconId: "996439069",
        title: "Custom Website",
        text: "Every project is tailored to your specific goals and audience. I craft custom experiences that reflect your brand identity while ensuring performance, responsiveness, and long-term scalability.",
      },
    ],
  },
  {
    tab: "Identity & Branding",
    num: "02",
    title: "Identity & Branding",
    description:
      "I help brands define who they are and how they communicate with clarity and confidence. From positioning to visual systems, every element is built to create consistency and recognition. The goal is a cohesive identity.",
    items: [
      {
        iconId: "4286942588",
        title: "Brand Strategy",
        text: "I shape strategic foundations that clarify purpose, audience, and positioning. Through research and structured thinking, I define messaging frameworks that guide every design decision.",
      },
      {
        iconId: "3088489496",
        title: "Visual Identity",
        text: "From logo systems to typography and color direction, I build visual identities that feel distinctive and coherent. Each element is designed to work across platforms while maintaining clarity.",
      },
      {
        iconId: "3517830682",
        title: "Art Direction",
        text: "I establish strong creative direction that aligns visuals with brand intent. From campaign aesthetics to digital presence, I ensure every touchpoint feels unified, refined, and thoughtfully executed.",
      },
    ],
  },
  {
    tab: "Product Design",
    num: "03",
    title: "Product Design",
    description:
      "I design digital products that balance usability, clarity, and visual precision. From early discovery to refined interfaces, every step is shaped by research and thoughtful iteration. The focus is on creating intuitive experiences.",
    items: [
      {
        iconId: "439119335",
        title: "UX & UI Design",
        text: "I craft user journeys that prioritize clarity and smooth interaction. Through wireframes, prototypes, and refined visual systems, I translate complex ideas into interfaces that are intuitive.",
      },
      {
        iconId: "751828513",
        title: "Print & Packaging",
        text: "From concept to final production, I design packaging and printed materials that communicate brand value clearly. Each piece is built to feel cohesive, distinctive, and aligned with the overall identity.",
      },
      {
        iconId: "379938014",
        title: "Mobile Design",
        text: "I design mobile experiences that are fast, focused, and user centered. With careful attention to hierarchy and interaction patterns, I create interfaces that feel natural across devices.",
      },
    ],
  },
];

export const HOME3_VALUE_CARDS = [
  {
    badge: "Web Design",
    badgeBg: "#e3f2ff",
    items: [
      "No-Code Website Design",
      "Custom CMS Implementation",
      "Landing Page Design",
      "eCommerce Conversion",
      "Shopify Development",
    ],
  },
  {
    badge: "Identity & Branding",
    badgeBg: "#ffe7a9",
    items: [
      "Brand Positioning Strategy",
      "Visual Identity Systems",
      "Identity System Architecture",
      "Brand Experience Design",
      "Integrated Brand Strategy",
    ],
  },
  {
    badge: "Product Design",
    badgeBg: "#dbf5f0",
    items: [
      "Product Discovery Process",
      "Usability Testing Framework",
      "Conversion-Focused Design",
      "Product Interface Design",
      "Scalable Design Systems",
    ],
  },
];

export const BLOG_POSTS: BlogItem[] = [
  {
    slug: "design-choices-that-age-well-and-the-ones-you-will-regret-later",
    title: "Design choices that age well and the ones you will regret later.",
    excerpt:
      "Useful takeaways for product and web design work. From layout rhythm to final finishing touches.",
    date: "FEB 7, 2026",
    category: "DESIGN",
    coverImage: "/assets/blog-images/zB1aB1bieaeEXckzzeQWLpNI32k.jpg",
    authorName: "Natalie Brooks",
    authorRole: "Marketing Manager",
    authorAvatar: "/assets/blog-images/bPtUy846xzVn6cWVQ9wOshvzSUY.jpg",
    quote: `"I've been using this product for a month now, and I can honestly say it's changed my life. The results are incredible, and I couldn't be happier. Highly recommend!"`,
    secondaryImage: "/assets/blog-images/miqwlzw07l1gsq5LXcAAZXI8YGA.jpg",
    otherSlugs: [
      "small-design-decisions-that-quietly-change-the-entire-experience",
      "difference-between-what-looks-good-and-what-actually-works",
    ],
  },
  {
    slug: "small-design-decisions-that-quietly-change-the-entire-experience",
    title: "Small design decisions that quietly change the entire experience.",
    excerpt:
      "A curated mix of patterns I return to often. Use them to improve clarity, consistency, and flow.",
    date: "FEB 7, 2026",
    category: "ILLUSTRATION",
    coverImage: "/assets/blog-images/MlkkpFmfbZAvC9YEs18HVVquCIY.jpg",
    authorName: "Daniel Foster",
    authorRole: "Startup Founder",
    authorAvatar: "/assets/blog-images/OeeeCejnOBedT6TPNk26SYfN9o.jpg",
    quote:
      "“From the very beginning the collaboration felt effortless. Every idea was carefully refined into something meaningful, and the final result was exactly what we hoped for.”",
    secondaryImage: "/assets/blog-images/miqwlzw07l1gsq5LXcAAZXI8YGA.jpg",
    otherSlugs: [
      "design-choices-that-age-well-and-the-ones-you-will-regret-later",
      "difference-between-what-looks-good-and-what-actually-works",
    ],
  },
  {
    slug: "difference-between-what-looks-good-and-what-actually-works",
    title: "Difference between what looks good and what actually works.",
    excerpt:
      "Quick inspiration with real-world context behind it. Practical examples you can apply right away.",
    date: "FEB 7, 2026",
    category: "FRAMER",
    coverImage: "/assets/blog-images/0hVDH3K70mVNF1mg99Vs99nqAbk.jpg",
    authorName: "Ethan Caldwell",
    authorRole: "Product Director",
    authorAvatar: "/assets/blog-images/4NuB6xBmGro3XzPNXPQMQUvNE.jpg",
    quote:
      "“I wasn’t sure what to expect at first, but everything turned out better than expected. Communication was clear, timelines were respected, and the final result felt modern.”",
    secondaryImage: "/assets/blog-images/miqwlzw07l1gsq5LXcAAZXI8YGA.jpg",
    otherSlugs: [
      "design-choices-that-age-well-and-the-ones-you-will-regret-later",
      "small-design-decisions-that-quietly-change-the-entire-experience",
    ],
  },
  {
    slug: "what-i-learned-rebuilding-the-page-more-times-than-expected",
    title: "What I learned rebuilding the page more times than expected.",
    excerpt:
      "Clean, practical ideas for building smoother pages. Small details, better structure, and faster decisions.",
    date: "FEB 7, 2026",
    category: "FRAMER",
    coverImage: "/assets/blog-images/Oh75e94NNxiHgHSuFLsofzstaY.jpg",
    authorName: "Natalie Brooks",
    authorRole: "Marketing Manager",
    authorAvatar: "/assets/blog-images/6lFzpUPJ2cPz2ba3EGHWArC8cdU.jpg",
    quote: `"I've been using this product for a month now, and I can honestly say it's changed my life. The results are incredible, and I couldn't be happier. Highly recommend!"`,
    secondaryImage: "/assets/blog-images/miqwlzw07l1gsq5LXcAAZXI8YGA.jpg",
    otherSlugs: [
      "design-choices-that-age-well-and-the-ones-you-will-regret-later",
      "small-design-decisions-that-quietly-change-the-entire-experience",
    ],
  },
  {
    slug: "design-systems-aren’t-about-rules-they’re-about-reducing-noise",
    encodedSlug:
      "design-systems-aren%E2%80%99t-about-rules-they%E2%80%99re-about-reducing-noise",
    title: "Design systems aren’t about rules they’re about reducing noise.",
    excerpt:
      "Design notes that focus on what actually works. Simple tweaks that make layouts feel intentional.",
    date: "FEB 7, 2026",
    category: "FREEBIES",
    coverImage: "/assets/blog-images/gQOkLPEGU4ra1NVEp4VzzkW2zGQ.jpg",
    authorName: "Natalie Brooks",
    authorRole: "Marketing Manager",
    authorAvatar: "/assets/blog-images/6lFzpUPJ2cPz2ba3EGHWArC8cdU.jpg",
    quote: `"I've been using this product for a month now, and I can honestly say it's changed my life. The results are incredible, and I couldn't be happier. Highly recommend!"`,
    secondaryImage: "/assets/blog-images/miqwlzw07l1gsq5LXcAAZXI8YGA.jpg",
    otherSlugs: [
      "design-choices-that-age-well-and-the-ones-you-will-regret-later",
      "small-design-decisions-that-quietly-change-the-entire-experience",
    ],
  },
  {
    slug: "how-real-projects-reshape-your-thinking-more-than-tutorials",
    title: "How real projects reshape your thinking more than tutorials.",
    excerpt:
      "Small frameworks that keep my process on track. Better decisions, cleaner UI, and stronger results.",
    date: "FEB 7, 2026",
    category: "DESIGN",
    coverImage: "/assets/blog-images/6USPTiniS6KD0Ke9UJHkOE9KxY.jpg",
    authorName: "Natalie Brooks",
    authorRole: "Marketing Manager",
    authorAvatar: "/assets/blog-images/6lFzpUPJ2cPz2ba3EGHWArC8cdU.jpg",
    quote: `"I've been using this product for a month now, and I can honestly say it's changed my life. The results are incredible, and I couldn't be happier. Highly recommend!"`,
    secondaryImage: "/assets/blog-images/miqwlzw07l1gsq5LXcAAZXI8YGA.jpg",
    otherSlugs: [
      "design-choices-that-age-well-and-the-ones-you-will-regret-later",
      "small-design-decisions-that-quietly-change-the-entire-experience",
    ],
  },
];

export const FAQ_ITEMS = [
  {
    question: "Do you offer custom design solutions?",
    answer:
      "Every project I take on is tailored to the client’s goals and needs. I focus on creating solutions that are not only visually strong but also practical and scalable.",
  },
  {
    question: "What kind of clients do you usually work with?",
    answer:
      "I collaborate with startups, growing businesses, and teams looking to improve their digital presence. My work often helps brands turn ideas into clear, effective design.",
  },
  {
    question: "How do you usually start a new project?",
    answer:
      "Most projects begin with a discovery conversation to define goals, expectations, and scope. This helps ensure a clear direction before moving into design.",
  },
  {
    question: "How do we communicate during the project?",
    answer:
      "I keep communication simple and transparent throughout the process. We stay in touch through updates, feedback rounds, and quick check-ins as needed.",
  },
  {
    question: "Can you help define the scope if I’m unsure what I need?",
    answer:
      "Absolutely. I can guide you through the discovery process, help clarify your goals, and shape a clear project scope so you know exactly what you’re getting before we begin.",
  },
];

export const TOOLS_TICKER_ITEMS = [
  { name: "Figma", iconId: "379938014" },
  { name: "Photoshop", iconId: "439119335" },
  { name: "Spotify", iconId: "4286942588" },
  { name: "Zapier", iconId: "3088489496" },
  { name: "Readkit", iconId: "3517830682" },
  { name: "Chat GPT", iconId: "751828513" },
  { name: "Notion", iconId: "52792327" },
  { name: "Framer", iconId: "1370610708" },
];

export const EXPERIENCES_TIMELINE = [
  {
    side: "right",
    period: "Nov 2017 - Present",
    badgeBg: "#e3f2ff",
    role: "Freelance Product Designer",
    location: "AMSTERDAM, NETHERLANDS",
    bullets: [
      "I design intuitive user centered digital products for startups and teams, from concept to launch.",
      "I lead research and interface design, balancing usability, business goals, and technical feasibility.",
    ],
  },
  {
    side: "left",
    period: "Sep 2017 - May 2015",
    badgeBg: "#fbebea",
    role: "Senior Developer at Snowlake",
    location: "VOLENDAM, NETHERLANDS",
    bullets: [
      "Led cross functional teams to deliver scalable high performance platforms and digital products.",
      "Defined architecture, improved performance, and mentored junior developers strategically.",
    ],
  },
  {
    side: "right",
    period: "Apr 2015 - Sep 2010",
    badgeBg: "#e3e3ff",
    role: "Junior Developer at Fropie",
    location: "UTRECHT, NETHERLANDS",
    bullets: [
      "Supported senior developers in building responsive websites and UI components across projects.",
      "Contributed to front end implementation, testing, and iterative improvements across projects.",
    ],
  },
];
