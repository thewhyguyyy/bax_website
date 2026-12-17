// Single source of truth for site copy. Edit here, not in components.
// Items marked PLACEHOLDER still need a real asset or final copy from BAX.

export const socials = {
  instagram: "https://www.instagram.com/beyond.abilityx",
  linkedin: "https://www.linkedin.com/company/beyondabilityx/",
};

export const nav = {
  links: [
    { label: "Home", href: "/" },
    { label: "What We Do", href: "/what-we-do" },
    { label: "About Us", href: "/about" },
    { label: "Contact Us", href: "/contact" },
    { label: "Blog", href: "/blog" },
    { label: "Get Involved", href: "/get-involved", primary: true },
    {
      label: "Register as Athlete",
      href: "https://rise.beyondabilityx.com",
      external: true,
      gold: true,
    },
  ],
};

export const ctaBand = {
  heading: "Invest in the future of inclusive sports.",
  body: "A new category is being built. Early believers will shape it.",
  cta: { label: "Get Involved", href: "/get-involved" },
};

export const team = [
  {
    slug: "udit-jhalani",
    name: "Udit Jhalani",
    role: "Co-Founder, Tech & Brand",
    category: "Technology & Brand",
    descriptor: "Co-Founder leading BAX's technology platform and brand strategy.",
    photo: "/images/team/udit-jhalani.jpg",
    advisor: false,
  },
  {
    slug: "rohit-jhalani",
    name: "Rohit Jhalani",
    role: "Athlete Advisory",
    category: "Athlete Development",
    descriptor:
      "14 yrs First-Class Cricketer; Ranji & Irani Trophy winner; mentor, India Men's Mixed Disability Team.",
    photo: "/images/team/rohit-jhalani.jpg",
    advisor: false,
  },
  {
    slug: "abhai-singh",
    name: "Sqn Ldr Abhai P. Singh",
    role: "Strategic Advisor, Disability Sports",
    category: "Disability Sports Leadership & Inclusion",
    descriptor: "Founder, WCIA; Joint Secretary, DCCI; Ex-IAF officer.",
    photo: "/images/team/abhai-singh.jpg",
    advisor: false,
  },
  {
    slug: "ian-martin",
    name: "Ian Martin",
    role: "Strategic Advisor, Disability Sports",
    category: "ECB Head of Disability Cricket",
    descriptor: "MBE honoree; ECB Head of Disability Cricket; 20+ years in disability cricket.",
    photo: "/images/team/ian-martin.jpg",
    advisor: true,
  },
  {
    slug: "shweta-choudhary",
    name: "Shweta Choudhary",
    role: "Strategic Growth",
    category: "Venture Building & Founder Support",
    descriptor: "Founder, InnovHER; PhD; venture-builder driving Rajasthan's startup ecosystem.",
    photo: "/images/team/shweta-choudhary.jpg",
    advisor: false,
  },
  {
    slug: "jeet-vijay",
    name: "Jeet Vijay",
    role: "Advisor, CSR & Partnerships",
    category: "CSR, ESG & Strategic Partnerships",
    descriptor: "Ex-CEO, MeitY Startup Hub (15,000+ startups, $100M VC fund).",
    photo: "/images/team/jeet-vijay.jpg",
    advisor: false,
  },
  {
    slug: "manish-tiwari",
    name: "Manish Tiwari",
    role: "Partnership Head",
    category: "CSR, ESG & Strategic Partnerships",
    descriptor: "25+ yrs in CSR & ESG; institutional partnerships & social impact specialist.",
    photo: "/images/team/manish-tiwari.jpg",
    advisor: false,
  },
  {
    slug: "anuraag-jaipuria",
    name: "Anuraag Jaipuria",
    role: "Advisory, Growth & Media",
    category: "Strategic Growth & Media Relations",
    descriptor: "MD, Jaipuria Group; active angel investor across consumer & fintech.",
    photo: "/images/team/anuraag-jaipuria.jpg",
    advisor: true,
  },
  {
    slug: "anish-somani",
    name: "Anish Somani",
    role: "Partnerships & Media",
    category: "Startup Ecosystem & Innovation Policy",
    descriptor: "Ex-Program Director, MeitY Startup Hub & INDIAai; G20 Sherpa Office.",
    photo: "/images/team/anish-somani.jpg",
    advisor: false,
  },
];

export const teamFootnote = "*In discussion — engagement to be formally confirmed.";

// Full roster on the home carousel (was 4) so there's more to scroll through.
// Udit Jhalani (Co-Founder) leads, Ian Martin 2nd, Rohit Jhalani 5th, per BAX's ordering request.
export const homeTeamSlugs = [
  "udit-jhalani",
  "ian-martin",
  "abhai-singh",
  "shweta-choudhary",
  "rohit-jhalani",
  "manish-tiwari",
  "jeet-vijay",
  "anuraag-jaipuria",
  "anish-somani",
];

// The playing squad — India's Men's Mixed Disability Cricket Team, BAX's flagship athlete group.
export const athletes = [
  { slug: "majid-magray", name: "Majid Magray", photo: "/images/team/athletes/majid-magray.jpg" },
  { slug: "ravindra-sante", name: "Ravindra G. Sante", photo: "/images/team/athletes/ravindra-sante.jpg" },
  { slug: "yogendra-singh", name: "Yogendra Singh", photo: "/images/team/athletes/yogendra-singh.jpg" },
  { slug: "kunal-phanase", name: "Kunal D. Phanase", photo: "/images/team/athletes/kunal-phanase.jpg" },
  { slug: "radhika-prasad", name: "Radhika Prasad", photo: "/images/team/athletes/radhika-prasad.jpg" },
  { slug: "dependra-singh", name: "Dependra Singh", photo: "/images/team/athletes/dependra-singh.jpg" },
  { slug: "akash-anil-patil", name: "Akash Anil Patil", photo: "/images/team/athletes/akash-anil-patil.jpg" },
  { slug: "sunny-goyat", name: "Sunny Goyat", photo: "/images/team/athletes/sunny-goyat.jpg" },
  { slug: "pawan-kumar", name: "Pawan Kumar", photo: "/images/team/athletes/pawan-kumar.jpg" },
  { slug: "jithendra", name: "Jithendra", photo: "/images/team/athletes/jithendra.jpg" },
  { slug: "narendra", name: "Narendra", photo: "/images/team/athletes/narendra.jpg" },
  { slug: "rajesh", name: "Rajesh", photo: "/images/team/athletes/rajesh.jpg" },
  { slug: "nikhil-manhas", name: "Nikhil Manhas", photo: "/images/team/athletes/nikhil-manhas.jpg" },
  { slug: "amir-hassan", name: "Amir Hassan", photo: "/images/team/athletes/amir-hassan.jpg" },
  { slug: "vikrant-keni", name: "Vikrant Keni", photo: "/images/team/athletes/vikrant-keni.jpg" },
  { slug: "akhil-reddy", name: "Akhil Reddy", photo: "/images/team/athletes/akhil-reddy.jpg" },
  { slug: "surendra", name: "Surendra", photo: "/images/team/athletes/surendra.jpg" },
];

export const athletesSection = {
  eyebrow: "The BAX Athletes",
  heading: "The Players Behind The Jersey",
  body: "Built different. On the field and off it.",
};

export const impactStats = {
  eyebrow: "The Impact So Far",
  heading: "Numbers That Are Just Getting Started",
  stats: [
    { number: "3500+", label: "Registered Athletes" },
    { number: "8+", label: "Programs In The Pipeline" },
    { number: "5+", label: "Partnered Associations" },
  ],
  image: { src: "/images/impact-thumbsup.jpg", alt: "A BAX athlete giving a thumbs up in front of a Beyond Ability X banner" },
  cta: { label: "Explore What We Do", href: "/what-we-do" },
};

export const partners = [
  {
    slug: "pccai",
    name: "Physically Challenged Cricket Association of India",
    short: "PCCAI",
    logo: "/images/partners/pccai-v2.png",
    url: "https://www.pccai.in",
  },
  {
    slug: "dcci",
    name: "Differently Abled Cricket Council of India",
    short: "DCCI",
    logo: "/images/partners/dcci-v2.png",
    url: "https://www.dcci.tv",
  },
  {
    slug: "rdca",
    name: "Rajasthan Differently Abled Cricket Council",
    short: "RDCA",
    logo: "/images/partners/rdca-v2.png",
    url: "https://www.rdca.info",
  },
];

export const mission = {
  eyebrow: "Our Objective",
  headingPrefix: "We are ",
  headingHighlight: "ENABLERS.",
  intro:
    "What we're committed to solving for — what they're fighting for. Every athlete we work with is already fighting four battles: to be treated equally, seen for who they are, given the support they need, and paid for the work they do. We exist to win all four, every time.",
  pillars: [
    { title: "Equality", body: "Equal treatment, platforms, and rights." },
    { title: "Identity", body: "To be seen as athletes first — not defined by disability." },
    { title: "Equity", body: "Access to resources, coaching, and infrastructure they need." },
    {
      title: "Opportunity",
      body: "Professional careers, sustainable livelihoods through sport.",
      highlight: true,
    },
  ],
  closing: "We build the ecosystem to deliver all four.",
};

export const events = [
  {
    slug: "pd-challengers-trophy-2024",
    title: "PD Challengers Trophy 2024",
    year: "2024",
    blurb: "Stumps flying, athletes rising. Game on.",
    image: "/images/contact-hero.jpg", // confirmed authentic — "Challengers Trophy 2024" visible on the stumps
    imageAlt: "A bowled wicket at the PD Challengers Trophy 2024",
  },
  {
    slug: "pd-champions-trophy-2025",
    title: "PD Champions Trophy 2025",
    year: "2025",
    blurb: "Champions earned, not given. Our athletes brought the trophy home.",
    image: "/images/events/pd-champions-trophy-2025.jpg",
    imageAlt: "Team BAX celebrating with the PD Champions Trophy 2025",
  },
  {
    slug: "divyam-awards",
    title: "Divyam Awards",
    year: "2025",
    blurb: "Celebrating Indian differently-abled cricket on the biggest stage.",
    image: "/images/roadmap/divyam-felicitation.jpg",
    imageAlt: "A guest felicitating a BAX representative at the Divyam Awards",
  },
  {
    slug: "mixed-disability-series-2026",
    title: "Mixed Disability Series 2026",
    year: "2026",
    blurb: "India and England went toe-to-toe for the series trophy.",
    image: "/images/events/mixed-disability-series-2026.jpg",
    imageAlt: "India and England captains with the Mixed Disability Series trophy",
  },
];

export const home = {
  hero: {
    tagline: "EVERY ATHLETE HAS A STORY",
    headingPrefix: "Building India's ",
    headingHighlight: "FIRST",
    headingSuffix: " Inclusive Sports Ecosystem.",
    subhead: "A new category is being built. Early believers will shape it.",
    pills: ["Sports", "Media", "Technology", "Community", "Impact"],
    primaryCta: { label: "Get Involved", href: "/get-involved" },
    secondaryCta: {
      label: "Register as Athlete",
      href: "https://rise.beyondabilityx.com",
      external: true,
    },
  },
  who: {
    eyebrow: "Our Purpose",
    heading: "Why We Exist",
    body: "India has produced world-class para athletes. It never built an ecosystem around them — until now. We're building the leagues, media, technology, and grassroots pipelines that turn raw talent into professional careers.",
    kicker: "They play for love of the game. We'll let them play for a living.",
    image: { src: "/images/sante-diving-catch.jpg", alt: "Ravindra Sante diving for a catch in front of a Beyond Ability X banner" },
  },
  playerStories: {
    eyebrow: "Every Athlete Has A Story",
    heading: "From the Vault: Human Behind the Sport",
    body: "Real athletes. Real grit. The stories behind the scoreboard.",
    cta: { label: "Watch the Series", href: "https://youtube.com/playlist?list=PLf7m0qWhDPg-UPyGgM7rfGpdoZwmZ9vT5" },
    image: { src: "/images/about-feat-2.jpg", alt: "Close-up of a BAX team jersey" },
  },
  inAction: {
    eyebrow: "On The Field",
    heading: "In Action",
  },
  associations: {
    heading: "Partnerships",
  },
  gallery: {
    eyebrow: "The Gallery",
    heading: "Moments",
    // PLACEHOLDER: more/newer event photos welcome — using existing site photography for now.
    // (about-feat-1.jpg was dropped: it's byte-identical to bp-2.jpg, a real duplicate.)
    images: [
      { src: "/images/apl-athlete.jpg", alt: "APL athlete in action on the field" },
      { src: "/images/bp-1.jpg", alt: "Beyond Ability X community moment" },
      { src: "/images/bp-2.jpg", alt: "Beyond Ability X community moment" },
      { src: "/images/bp-3.jpg", alt: "Beyond Ability X community moment" },
      { src: "/images/about-feat-2.jpg", alt: "Close-up of a BAX team jersey" },
      { src: "/images/about-hero.jpg", alt: "BAX athletes warming up before a match" },
      { src: "/images/partnership-hero.jpg", alt: "A BAX athlete bowling mid-delivery" },
      { src: "/images/partnership-why.jpg", alt: "A BAX match in progress" },
    ],
  },
};

export const about = {
  heroImage: { src: "/images/about-team-banner.jpg", alt: "The full BAX squad posing together in front of a Beyond Ability X banner" },
  reality: {
    eyebrow: "The Reality",
    headingPrefix: "One Para Athlete. ",
    headingHighlight: "Two Lives.",
    onGround: {
      label: "On The Ground",
      items: [
        { title: "Ambitious", body: "Driven by dreams of gold" },
        { title: "Spirited", body: "Fighting against every odd" },
        { title: "Energetic", body: "Pushing physical limits" },
        { title: "Optimistic", body: "Believing in possibility" },
      ],
    },
    offGround: {
      label: "Off The Ground",
      items: [
        { title: "Invisible", body: "No recognition" },
        { title: "Struggling", body: "Financial hardships daily" },
        { title: "Isolated", body: "Limited facilities" },
        { title: "Overlooked", body: "No career path and opportunities" },
      ],
    },
    closing: "We exist to bridge this gap.",
  },
  problem: {
    eyebrow: "The Problem",
    headingPrefix: "India created ",
    headingHighlight: "WORLD-CLASS PARA ATHLETES",
    headingSuffix: " — but no ecosystem was built around them.",
    stats: [
      {
        number: "0.5%",
        label: "Media Visibility",
        detail: "Differently-abled athletes receive <0.5% of sports media coverage.",
        subBullets: ["No visibility", "No fandom", "No commercial value"],
      },
      {
        number: "0",
        label: "Professional Leagues",
        detail:
          "29 medals at Paris 2024, yet no domestic league exists for differently-abled athletes in India.",
        subBullets: ["No auctions", "No contracts", "No broadcast systems"],
      },
      {
        number: "<1%",
        label: "Athlete Earnings",
        detail: "Earn a livelihood via sport. Most retire early and enter poverty.",
        subBullets: ["No sponsorships", "No contracts", "No livelihood"],
      },
    ],
    closing: "They play for love of the game. We will let them play for a living.",
  },
  team: {
    eyebrow: "The Team",
    heading: "The People Behind BAX",
  },
  partnerships: {
    heading: "Partnerships",
  },
};

export const getInvolved = {
  hero: {
    heading: "Invest in the Future of Inclusive Sports.",
    subhead: "A new category is being built. Early believers will shape it.",
    image: { src: "/images/partnership-hero.jpg", alt: "A BAX athlete bowling mid-delivery" },
  },
  waysImage: { src: "/images/sante-diving-catch.jpg", alt: "A BAX athlete diving for a catch in front of a Beyond Ability X banner" },
  ways: [
    {
      slug: "invest",
      title: "Invest",
      body: "Back India's first inclusive sports ecosystem.",
    },
    {
      slug: "sponsor",
      title: "Sponsor / Partner",
      body: "Put your brand behind athletes who've never had commercial backing.",
    },
    {
      slug: "hire",
      title: "Hire Athletes",
      body: "Tap the hiring ecosystem and corporate-jobs pipeline.",
    },
    {
      slug: "coach",
      title: "Coach / Volunteer",
      body: "Join the academy and grassroots development.",
    },
    {
      slug: "media",
      title: "Media & Content",
      body: "Collaborate on Ability Originals storytelling.",
    },
  ],
  formFields: [
    { name: "name", label: "Name", required: true, autoComplete: "name" },
    { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
    { name: "organisation", label: "Organisation", autoComplete: "organization" },
    {
      name: "interest",
      label: "Interest",
      type: "select",
      required: true,
      options: ["Invest", "Sponsor / Partner", "Hire Athletes", "Coach / Volunteer", "Media & Content"],
    },
    { name: "message", label: "Message", type: "textarea", required: true },
  ],
};

export const contact = {
  heading: "Get in Touch.",
  image: { src: "/images/partnership-why.jpg", alt: "A BAX match in progress" },
  email: "partnership@beyondabilityx.com",
  phone: "+91 70116 71272",
  location: "KGK Lehriya, Malviya Nagar, Jaipur 302016",
  formFields: [
    { name: "name", label: "Name", required: true, autoComplete: "name" },
    { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
    { name: "subject", label: "Subject", required: true },
    { name: "message", label: "Message", type: "textarea", required: true },
  ],
};

export const whatWeDo = {
  intro: {
    heading: "One platform. Multiple engines.",
    subhead:
      "Every pillar fuels the next — built around athletes, fandom, and the future of inclusive sport.",
    video: { src: "/videos/whatwedo-intro.mp4", poster: "/images/whatwedo-intro-poster.jpg" },
  },
  pillars: [
    {
      slug: "ability-leagues",
      icon: "Trophy",
      title: "Ability Leagues",
      body: "Owns the core sports IP. Franchise model, media rights, sponsorships, athlete economy.",
      tag: "IP Creation",
    },
    {
      slug: "ability-academy",
      icon: "GraduationCap",
      title: "Ability Academy",
      body: "Creates the next generation of talent. Certifications, grassroots training, digital learning.",
      tag: "Talent Pipeline",
    },
    {
      slug: "ability-originals",
      icon: "Clapperboard",
      title: "Ability Originals",
      body: "Turns athletes into national stories. OTT, YouTube, documentaries, branded content.",
      tag: "Storytelling & Distribution",
    },
    {
      slug: "ability-festival",
      icon: "PartyPopper",
      title: "Ability Festival",
      body: "Creates cultural legitimacy. National recognition platform and events for athletes and inclusion leaders.",
      tag: "Recognition & Legacy",
    },
    {
      slug: "ability-tech",
      icon: "Cpu",
      title: "Ability Tech",
      body: "Builds the data and engagement layer. Athlete registry, fantasy gaming, analytics, hiring marketplace.",
      tag: "Data & Engagement",
    },
    {
      slug: "ability-store",
      icon: "ShoppingBag",
      title: "Ability Store",
      body: "Monetizes fandom and identity. Adaptive sportswear, merchandise, retail partnerships.",
      tag: "Merch & Retail",
    },
  ],
  roadmap: {
    eyebrow: "What's Next",
    heading: "The Road Ahead",
    subhead: "The pipeline of events and platforms BAX is building into, month by month.",
    items: [
      {
        slug: "sri-lanka-vs-india",
        title: "Sri Lanka vs India (WC + PD)",
        window: "Tentative — October 2026",
        role: "Media (Originals)",
        image: "/images/roadmap/action-bowler-jump.jpg",
      },
      {
        slug: "road-to-asia-cup",
        title: "Road to Asia Cup — Scout",
        window: "Mid-November 2026",
        role: "Academy, Content",
        image: "/images/roadmap/action-scout-closeup.jpg",
      },
      {
        slug: "wc-chhattisgarh-series",
        title: "WC Chhattisgarh Series",
        window: "End of November 2026",
        role: "Content, Leagues",
        image: "/images/roadmap/action-batter.jpg",
      },
      {
        slug: "high-performance-camp",
        title: "High Performance Camp",
        window: "End of November 2026",
        role: "Academy (Training & Skilling), Content Rights",
        image: "/images/roadmap/action-prosthetic-runner.jpg",
      },
      {
        slug: "rise-bax-technology",
        title: "Rise BAX Technology",
        window: "Ongoing",
        role: "Technology",
        body: "Developing the athlete registry and community platform.",
        image: "/images/roadmap/action-scout-duo.jpg",
      },
      {
        slug: "before-asia-cup-camp",
        title: "Before Asia Cup Camp (Pre-Series)",
        window: "December 2026",
        role: "Event Organising Rights",
        image: "/images/roadmap/action-bowler-himachal.jpg",
      },
      {
        slug: "asia-cup",
        title: "Asia Cup",
        window: "December 2026",
        role: "Capacity Organizer",
        image: "/images/roadmap/action-bowler-redyellow.jpg",
      },
      {
        slug: "divyam-awards",
        title: "Divyam Awards",
        window: "December 2026 / January 2027 — date TBC",
        role: "Organizer",
        image: "/images/roadmap/divyam-felicitation.jpg",
        secondaryImage: "/images/events/pd-champions-trophy-2025.jpg",
      },
      {
        slug: "mixed-disability-series-england",
        title: "Mixed Disability Series — England vs India",
        window: "February 2027",
        role: "Organizer",
        image: "/images/events/mixed-disability-series-2026.jpg",
      },
    ],
  },
  flagshipIPs: {
    heading: "Two Flagship IPs. One Global Sports Platform.",
    items: [
      {
        slug: "disability-asia-cup",
        title: "Disability Asia Cup",
        term: "5-Year IP Owned",
        body: "A recurring international disability cricket property bringing leading Asian teams, athletes, sponsors and audiences onto one competitive platform.",
        facts: [
          "Asia-wide participation",
          "Broadcast ready",
          "TV / OTT / digital distribution",
          "Brand & sponsor platform",
          "Recurring commercial inventory across seasons",
        ],
      },
      {
        slug: "axpl-league",
        title: "AxPL (League)",
        term: "10-Year IP Owned",
        body: "An IPL-style, franchise-led disability cricket league built to professionalise adaptive sport and build scalable commercial value.",
        facts: [
          "6 franchise teams",
          "City-based ownership",
          "90+ athletes",
          "16+ matches",
          "Season 1 rollout",
          "₹18.4 Cr projected Year-1 revenue",
        ],
      },
    ],
  },
};

export const privacyPolicy = {
  lastUpdated: "October 15, 2026",
  intro:
    "Beyond Ability X (“BAX,” “we,” “us”) respects your privacy and is committed to protecting your personal information. This policy explains what we collect through beyondabilityx.com, how we use it, and the choices you have. It applies to this website and to the inquiry, partnership, and registration forms linked from it.",
  sections: [
    {
      heading: "Information We Collect",
      body: [
        "Information you provide directly: when you submit a form on this site — Contact, Get Involved, or an athlete registration — we may collect your full name, email address, mobile number, city or district, organisation, sports interest, sports experience, and the content of your message.",
        "Information collected automatically: we use Google Analytics to understand how visitors use the site. This can include your IP address, browser and device type, pages visited, referring URL, approximate location, and time spent on the site.",
        "Information from advertising platforms: if you reach this site through a Google Ads or Meta (Facebook/Instagram) campaign, those platforms may use their own cookies or similar technologies to measure ad performance and attribution. We do not control these third-party cookies directly, but we may use the aggregated, non-identifying campaign data they provide to us.",
      ],
    },
    {
      heading: "How We Use Your Information",
      body: [
        "To respond to inquiries, partnership requests, and athlete registrations.",
        "To contact you about para-sports opportunities, coaching, events, awards, community activities, and related updates.",
        "To operate, maintain, and improve this website, and to understand how it's being used.",
        "To measure and improve the effectiveness of our advertising on Google Ads and Meta Ads.",
        "To comply with applicable legal obligations.",
      ],
    },
    {
      heading: "Cookies & Tracking Technologies",
      body: [
        "This site uses Google Analytics (via Google tag) to collect aggregate usage data. If you arrive via a Google Ads or Meta Ads campaign, those platforms may also place their own measurement cookies.",
        "You can control or disable cookies through your browser settings, the Google Analytics Opt-out Browser Add-on, Google's Ad Settings, or Meta's Ad Preferences.",
      ],
    },
    {
      heading: "How We Share Your Information",
      body: [
        "We do not sell your personal information.",
        "Form submissions are processed and stored through Google's infrastructure (Google Sheets, via Google Apps Script) solely to manage and respond to inquiries internally.",
        "Aggregate or anonymised analytics and advertising data is shared with Google and Meta under their own respective privacy policies, strictly for the purposes described above.",
        "We may disclose information where required by law, regulation, or legal process.",
      ],
    },
    {
      heading: "Data Retention",
      body: [
        "We retain personal information only for as long as reasonably necessary for the purposes described in this policy, or until you request that it be deleted.",
      ],
    },
    {
      heading: "Data Protection",
      body: [
        "We take reasonable technical and organisational steps to protect your information from unauthorized access, disclosure, or misuse. No method of transmission or storage over the internet is completely secure, and we cannot guarantee absolute security.",
      ],
    },
    {
      heading: "Your Choices",
      body: [
        "You may request to access, update, or delete the personal information you've shared with us, or opt out of further communications, at any time by contacting us at the email below.",
      ],
    },
    {
      heading: "Children's Privacy",
      body: [
        "Some athlete registrations may involve minors. Where this is the case, submission should be made by, or with the knowledge and consent of, a parent, guardian, or coach acting on the minor's behalf.",
      ],
    },
    {
      heading: "Third-Party Links",
      body: [
        "This site links to external platforms such as Instagram, LinkedIn, YouTube, and our athlete registration portal. Those platforms operate under their own privacy policies, which we encourage you to review.",
      ],
    },
    {
      heading: "Changes to This Policy",
      body: [
        "We may update this policy from time to time. The “Last updated” date at the top reflects the most recent revision.",
      ],
    },
  ],
};

// Blog: add a new object here to publish a post. Newest first.
// `slug` becomes the URL (/blog/<slug>) and must be unique.
// Each post's `body` is a list of content blocks, rendered in order:
//   { type: "paragraph", text }
//   { type: "heading", text }
//   { type: "list", items: [string, ...] }
//   { type: "faq", items: [{ q, a }, ...] }
export const blogPosts = [
  {
    slug: "welcome-to-the-bax-blog",
    title: "Welcome to the BAX Blog",
    date: "2026-11-01",
    excerpt:
      "We're starting a weekly blog to share stories from the field — athlete journeys, event recaps, and what's next for inclusive sports in India.",
    coverImage: "/images/hero-video-poster.jpg",
    body: [
      {
        type: "paragraph",
        text: "Welcome to the Beyond Ability X blog. Every weekend, we'll be sharing updates from the ground — athlete stories, event recaps, partnership news, and a look at what's coming next for inclusive sports in India.",
      },
      {
        type: "paragraph",
        text: "Check back regularly, and follow us on Instagram and LinkedIn for updates between posts.",
      },
    ],
  },
  {
    slug: "para-athletics-in-india-sports-events-opportunities",
    title: "Para Athletics in India: Sports, Events and Opportunities for Disabled Athletes",
    date: "2026-11-22",
    excerpt:
      "65 medals at the Asian Para Games and counting — how para athletics works in India, its recent record, and how to get started.",
    coverImage: "/images/blog/para-athletics-india-cover.jpg",
    body: [
      {
        type: "paragraph",
        text: "India's para-athletes won 65 medals at this October's Asian Para Games — more than any other sport brought home — and it says a lot about where para athletics in India stands right now.",
      },
      { type: "heading", text: "What para athletics actually involves" },
      {
        type: "paragraph",
        text: "Para athletics is track and field adapted for athletes with impairments. The events will look familiar: sprints and middle-distance races on the track, and jumps and throws (javelin, shot put, discus, club throw) in the field — but what's different is classification. Athletes compete in classes grouped by the type and extent of impairment, shown by a letter and a number, such as T35 for a track event or F64 for a field event, and that's what keeps competition fair.",
      },
      {
        type: "paragraph",
        text: "It's one of the most open physical disability sports, because there's an event for a wide range of bodies and abilities.",
      },
      { type: "heading", text: "How far has India come?" },
      { type: "paragraph", text: "The recent record is striking." },
      {
        type: "list",
        items: [
          "Paris 2024: India's para-athletics team won 17 medals — 4 gold, 6 silver and 7 bronze — the best tally the country has had in the sport. 38 para-athletes represented India in athletics, and India had never won a track medal at the Paralympics before Paris — then won four.",
          "Kobe 2024: At the World Para Athletics Championships, India collected 17 medals, 6 of them gold, and finished sixth overall.",
          "New Delhi 2025: India hosted the world championships for the first time and finished with 22 medals — 6 gold, 9 silver and 7 bronze — placing 10th, its best ever.",
          "Nagoya 2026: At the Asian Para Games, India's team of 62 para-athletes returned with 65 medals — 22 gold, 19 silver and 24 bronze — second only to China.",
        ],
      },
      { type: "heading", text: "Names worth knowing" },
      {
        type: "paragraph",
        text: "Sumit Antil, Navdeep Singh, Praveen Kumar and Dharambir Nain have all been prominent at the top level, and Preethi Pal made history on the track at Paris. Simran Sharma has also been consistent, with a world championship gold in 2025.",
      },
      { type: "heading", text: "Events to aim for" },
      { type: "paragraph", text: "If you're coming into the sport, here's the competitive ladder:" },
      {
        type: "list",
        items: [
          "Local and district meets",
          "National para athletics championships",
          "Khelo India Para Games",
          "Asian Para Games",
          "World Para Athletics Championships",
          "The Paralympic Games",
        ],
      },
      { type: "heading", text: "What opportunities does it open up?" },
      {
        type: "list",
        items: [
          "A proper career path: from local meets to selection camps and international events.",
          "Government support: schemes such as TOPS back elite para-athletes with training and funding.",
          "A bigger ecosystem: coaches, classifiers, physios and equipment suppliers are all part of it.",
          "Visibility: every medal shows a young athlete that this is a real option.",
        ],
      },
      { type: "heading", text: "How to get started" },
      {
        type: "list",
        items: [
          "Find a local athletics club or academy that welcomes para-athletes.",
          "Contact your state para sports association or the Paralympic Committee of India.",
          "Ask about classification early, so you know which events fit you.",
          "Try a few events before choosing — many athletes switch between sprints, jumps and throws before they find their best.",
          "If athletics isn't for you, explore other options, from archery and swimming to para cricket.",
        ],
      },
      { type: "heading", text: "The short version" },
      {
        type: "paragraph",
        text: "India's para athletics has moved from a handful of stars to a deep, competitive team. The pathway is clearer than it's ever been, and sports for disabled athletes are getting the attention they deserve. The next step belongs to whoever shows up at that first training session.",
      },
      {
        type: "faq",
        items: [
          {
            q: "What is para athletics?",
            a: "It's track and field adapted for athletes with physical, visual or intellectual impairments, with events grouped into classes to keep competition fair.",
          },
          {
            q: "How well has India done in para athletics?",
            a: "India has done particularly well — 17 medals at Paris 2024, 22 at the 2025 World Championships, and 65 at the 2026 Asian Para Games.",
          },
          {
            q: "How can I start in para athletics?",
            a: "Begin with a local club, then contact your state para sports association or the Paralympic Committee of India for guidance on classification and competitions.",
          },
          {
            q: "Do I need to be classified before I compete?",
            a: "Yes — athletes are classified so they compete against others with similar impairments. Your association can tell you how it works.",
          },
        ],
      },
    ],
  },
  {
    slug: "inclusive-sports-activities-for-people-with-physical-disabilities",
    title: "Inclusive Sports Activities for People With Physical Disabilities",
    date: "2026-11-29",
    excerpt:
      "A practical guide to disability sports in India — team sports, individual events, recreational options, and how to choose the right one for you.",
    coverImage: "/images/blog/inclusive-sports-activities-cover.jpg",
    body: [
      {
        type: "paragraph",
        text: "The best sport is the one you'll actually turn up for. That's true for everyone, but it matters more when you're looking for activities for people with physical disabilities, because the right fit depends on your body, your goals and, honestly, what you enjoy.",
      },
      {
        type: "paragraph",
        text: "The good news is there's far more choice than most people realise. Here's a practical guide to the options.",
      },
      { type: "heading", text: "Why is it worth the effort?" },
      {
        type: "paragraph",
        text: "Staying active isn't only about medals. The World Health Organization's guidelines recommend that adults living with disability aim for at least 150 to 300 minutes of moderate-intensity activity a week, or an equivalent amount of vigorous activity. That's the target, but it isn't the starting line — the US guidelines are clear that if you can't meet the targets, you should be active according to your abilities and avoid inactivity, because some activity beats none.",
      },
      {
        type: "paragraph",
        text: "Sport also brings things a gym routine can't: friends, routine, a bit of competition and a reason to get out of the house.",
      },
      { type: "heading", text: "Team sports" },
      { type: "paragraph", text: "If you like company and a bit of noise, start here." },
      {
        type: "list",
        items: [
          "Wheelchair basketball: fast, physical and one of the most popular disability sports in the world. Players use sports wheelchairs built for quick turns.",
          "Sitting volleyball: played on a smaller court, with players seated on the floor. It suits people with leg impairments and amputations.",
          "Wheelchair rugby: a contact sport for people with limitations in both arms and legs.",
          "Para cricket: physical disability cricket has its own teams and tournaments in India. India beat England 4-1 in a five-match T20 series in Ahmedabad in 2024.",
        ],
      },
      { type: "heading", text: "Individual sports" },
      { type: "paragraph", text: "If you'd rather work at your own pace, or train on your own schedule:" },
      {
        type: "list",
        items: [
          "Para swimming: water supports the body, which makes it a good fit for many people. It's also one of India's growing strengths — para swimming went from one medal to 11 at the latest Asian Para Games.",
          "Para athletics: sprints, jumps and throws, with events split into classes by type of impairment.",
          "Para archery and shooting: precision sports that reward focus more than raw strength. Sheetal Devi, for example, won mixed team bronze in archery at Paris 2024 at 17.",
          "Para badminton and table tennis: quick, social and easy to start with a local club.",
          "Boccia: a target-based ball game, played seated, often by people with higher support needs.",
        ],
      },
      { type: "heading", text: "Recreational and fitness activities" },
      { type: "paragraph", text: "Not everything has to be competitive. Plenty of people stay active with:" },
      {
        type: "list",
        items: [
          "Adaptive yoga and stretching: good for flexibility and relaxation.",
          "Hand cycling or adapted cycling: para-cycling and para-rowing were among the new disciplines in India's Paris squad.",
          "Seated strength training: resistance bands, light weights or machines.",
          "Walking, swimming or wheeling groups: an easy way to start and meet people.",
        ],
      },
      { type: "heading", text: "How to choose physical disability sports that suit you" },
      { type: "paragraph", text: "A few questions help narrow things down:" },
      {
        type: "list",
        items: [
          "What do I enjoy? If you hate running, don't force yourself towards athletics because it's “obvious.”",
          "Do I prefer a team or time alone? Both are valid.",
          "What does my body need? Think about energy levels, pain, fatigue and mobility.",
          "What's nearby? The best sport is one you can reach regularly.",
          "What equipment is needed? Some sports need specialised chairs or prosthetics, so ask what clubs provide.",
        ],
      },
      {
        type: "paragraph",
        text: "On health and safety, research on physical activity notes that people living with disability may need to consult a healthcare professional or a physical activity and disability specialist to decide the type and amount of activity that's right for them. It's also sensible to increase activity gradually, starting with low-intensity options.",
      },
      { type: "heading", text: "The real barriers" },
      {
        type: "paragraph",
        text: "It isn't only about willingness. One researcher on physical activity and disability points out that lack of transportation is one of the most common barriers. Cost, accessible facilities and coaches who know how to include everyone can be obstacles too. If you hit one of these, it's not a personal failing — it's a gap that needs fixing.",
      },
      { type: "heading", text: "Where to start in India" },
      {
        type: "list",
        items: [
          "Ask local sports clubs, schools and academies about inclusive sessions.",
          "Get in touch with your state para sports association or the Paralympic Committee of India.",
          "Look at the Khelo India Para Games — more than 1,300 athletes took part in each of the 2023 and 2025 editions.",
          "Try a few activities before settling. Most clubs are happy to offer a trial session.",
        ],
      },
      { type: "heading", text: "The short version" },
      {
        type: "paragraph",
        text: "There's no single best option among disability sports. There's only the one that fits your body, your interests and your schedule. Try a few, start slowly, and give each one a fair chance. The right one tends to show itself quickly.",
      },
      {
        type: "faq",
        items: [
          {
            q: "What are the best activities for people with physical disabilities?",
            a: "It depends on the person, but popular options include wheelchair basketball, para swimming, para athletics, para archery, para badminton and adaptive yoga.",
          },
          {
            q: "Do I need a doctor's approval before starting?",
            a: "It's a good idea to speak to a healthcare professional, especially if you have a chronic condition, to find out what type and level of activity suits you.",
          },
          {
            q: "How much activity should I aim for?",
            a: "WHO guidelines suggest 150 to 300 minutes of moderate activity per week for adults living with disability, but any amount helps and you can build up gradually.",
          },
          {
            q: "How can I find disability sports clubs near me?",
            a: "Start with local sports clubs and schools, then contact your state para sports association or the Paralympic Committee of India.",
          },
        ],
      },
    ],
  },
  {
    slug: "top-para-athletes-in-india-inspiring-next-generation",
    title: "Top Para Athletes in India Who Are Inspiring the Next Generation",
    date: "2026-11-28",
    excerpt:
      "Eight Indian para-athletes whose medals, firsts, and comebacks are showing the next generation what's possible.",
    coverImage: "/images/blog/top-para-athletes-cover.webp",
    body: [
      {
        type: "paragraph",
        text: "Nithya Sre Sivan was 11 when she watched the 2016 Paralympics on TV and realised she could have a future in para-badminton. In 2024, she won bronze at the Paralympics.",
      },
      {
        type: "paragraph",
        text: "That's how it works. Somebody sees someone like them on a podium, and the idea of what's possible shifts a little. India now has a growing group of para-athletes who are doing exactly that for the kids watching at home.",
      },
      {
        type: "paragraph",
        text: "This isn't an official ranking, and a list like this will always leave good people out. These are eight athletes with disabilities whose results and stories are worth knowing.",
      },
      { type: "heading", text: "1. Avani Lekhara, shooting" },
      {
        type: "paragraph",
        text: "Avani is the name many people reach for first. At Paris 2024, she became the first Indian woman to win two Paralympic golds, defending her title in the women's 10m air rifle standing SH1 with a world record score. Defending a title is harder than winning one, because everyone's gunning for you.",
      },
      { type: "heading", text: "2. Sumit Antil, javelin" },
      {
        type: "paragraph",
        text: "Sumit has a habit of breaking his own records. He became the first Indian man to defend a Paralympic title, winning the F64 javelin with a new Paralympic record, and he improved his own record three times in the competition. He was also India's flag-bearer at the opening ceremony in Paris, alongside Bhagyashree Jadhav.",
      },
      { type: "heading", text: "3. Preethi Pal, sprinting" },
      {
        type: "paragraph",
        text: "Preethi is a good example of a first. Her bronze in the women's 100m T35 was India's first Paralympic medal in a track event, and a second bronze in the 200m made her the only Indian with two medals at those Games. She kept going this year too, picking up a silver in the women's 200m T35 at the Asian Para Games.",
      },
      {
        type: "image",
        src: "/images/blog/preethi-pal-paris-2024.webp",
        alt: "Preethi Pal celebrating with the Indian flag at Paris 2024",
        caption: "Preethi Pal celebrating at Paris 2024.",
      },
      { type: "heading", text: "4. Sheetal Devi, archery" },
      {
        type: "paragraph",
        text: "Sheetal competes in archery without arms. At Paris, she briefly set a world record in the ranking round, and at 17 became India's youngest Paralympic medallist, winning bronze in the mixed team event with Rakesh Kumar. For young athletes, that kind of story is hard to ignore.",
      },
      { type: "heading", text: "5. Vikrant Keni, para cricket" },
      {
        type: "paragraph",
        text: "Cricket isn't a Paralympic sport yet, though efforts are under way to bring mixed disability cricket into the Asian Para Games and the Paralympics. Meanwhile, Vikrant Keni has been leading India's physically disabled team. He captained India to a 4-1 series win over England in Ahmedabad in 2024 and was named Batsman of the Series. In 2019, he also led India to a 36-run win over England in the World Series final.",
      },
      { type: "heading", text: "6. Mariyappan Thangavelu, high jump" },
      {
        type: "paragraph",
        text: "If you want a lesson in lasting distance, look at Mariyappan. He won gold at Rio 2016, silver at Tokyo 2020 and bronze at Paris 2024, making him the first Indian to medal at three consecutive Paralympics.",
      },
      {
        type: "image",
        src: "/images/blog/mariyappan-thangavelu-rio-2016.webp",
        alt: "Mariyappan Thangavelu biting his Rio 2016 gold medal",
        caption: "Mariyappan Thangavelu with his Rio 2016 gold medal.",
      },
      { type: "heading", text: "7. Deepthi Jeevanji, sprinting" },
      {
        type: "paragraph",
        text: "Deepthi's bronze in the 400m T20 in Paris carries a different kind of weight. She was the first Indian athlete with an intellectual disability to win a Paralympic medal. It opens a door for a group of athletes who are often overlooked.",
      },
      { type: "heading", text: "8. Mona Agarwal, shooting" },
      {
        type: "paragraph",
        text: "Mona won bronze at Paris, then followed it up in Japan. At the 2026 Asian Para Games, she took gold in the women's 50m rifle three positions SH1 with record scores, and she carried the flag at the closing ceremony with Nishad Kumar.",
      },
      { type: "heading", text: "Also worth knowing" },
      {
        type: "paragraph",
        text: "Praveen Kumar turned his Tokyo silver into gold in Paris with a 2.08m jump in the T64 high jump, Navdeep Singh won the F41 javelin gold at 23 after finishing fourth at Tokyo, and Harvinder Singh became India's first Paralympic archery champion.",
      },
      { type: "heading", text: "What do they have in common?" },
      { type: "paragraph", text: "The sports and the disabilities differ, but a few things repeat:" },
      {
        type: "list",
        items: [
          "They kept competing: Mariyappan's three medals in three Games didn't come from one good day.",
          "They went first: Preethi, Deepthi and Harvinder each opened a door for someone else.",
          "They had support: training, equipment and competition matter just as much as talent.",
          "They're visible: you can't aspire to something you've never seen.",
        ],
      },
      { type: "heading", text: "If you want to follow in their footsteps" },
      {
        type: "list",
        items: [
          "Find a local club, academy or school with inclusive sessions.",
          "Contact your state para sports association or the Paralympic Committee of India.",
          "Learn how classification works so you know which events suit you.",
          "Try different sports, from athletics and shooting to archery, badminton or para cricket — the best fit isn't always the first one.",
          "Look out for the Khelo India Para Games, a good first step into competition.",
        ],
      },
      { type: "heading", text: "The short version" },
      {
        type: "paragraph",
        text: "These athletes aren't only winning medals. They're changing the answer to a question many children never ask out loud: is there a place for me in sport? For more and more of them, the answer is yes, and sports for disabled athletes are finally getting the attention they deserve.",
      },
      {
        type: "faq",
        items: [
          {
            q: "Who are the best-known para-athletes from India?",
            a: "Names that come up often include Avani Lekhara, Sumit Antil, Mariyappan Thangavelu, Preethi Pal, Sheetal Devi and Vikrant Keni, among many others.",
          },
          {
            q: "How many medals did India win at the Paris 2024 Paralympics?",
            a: "India won 29 medals, including seven gold, nine silver and 13 bronze — its best ever.",
          },
          {
            q: "Is cricket part of the Paralympics?",
            a: "Not yet. Para cricket has its own national and international tournaments, and efforts are under way to bring mixed disability cricket into the Asian Para Games and the Paralympics.",
          },
          {
            q: "Can athletes with disabilities in India start at any age?",
            a: "Yes — many begin as teenagers or adults. Local clubs, state associations and events like the Khelo India Para Games are good starting points.",
          },
        ],
      },
    ],
  },
  {
    slug: "disability-sports-in-india-new-opportunities",
    title: "Disability Sports in India: How Para Sports Are Creating New Opportunities for Athletes",
    date: "2026-12-02",
    excerpt:
      "From 14 medals in 2010 to 114 at the 2026 Asian Para Games — how India's para sports ecosystem is opening doors for a new generation of athletes.",
    coverImage: "/images/blog/disability-sports-india-cover.webp",
    body: [
      { type: "paragraph", text: "Let's start with one number." },
      {
        type: "paragraph",
        text: "At the first Asian Para Games in 2010, India won 14 medals — and in October 2026, it won 114. That jump didn't just happen by accident, and it says a lot about where disability sports in India are heading. Para sports used to sit at the edge of the national conversation, and now they're producing some of the country's most remarkable sporting stories.",
      },
      { type: "heading", text: "A few years that changed the picture" },
      {
        type: "paragraph",
        text: "Many people point to Rio 2016 as the turning point. India won four medals there, its best tally in 32 years, and a lot of young athletes with disabilities watched it on TV and realised a sporting career might be possible for them too.",
      },
      {
        type: "paragraph",
        text: "Then came Tokyo, and then Paris. At Paris 2024, India won 29 medals — seven gold, nine silver and 13 bronze — the best in its Paralympic history, and that was a big step up, because the previous best was 19 medals at Tokyo 2020. The squad was also the biggest India has sent: 84 para-athletes across 12 disciplines, including new ones like para-cycling, para-rowing and blind judo.",
      },
      {
        type: "paragraph",
        text: "There were firsts, too. Preethi Pal's bronze in the women's 100m T35 was India's first Paralympic medal in a track event.",
      },
      { type: "heading", text: "And then Nagoya" },
      {
        type: "paragraph",
        text: "This October's Asian Para Games in Aichi-Nagoya added another chapter. India won 114 medals — 30 gold, 35 silver and 49 bronze — finishing fourth overall. The previous best was 108 medals at Hangzhou, and India managed the new record with 168 athletes, compared with 309 there.",
      },
      {
        type: "paragraph",
        text: "There was a quieter story as well. Para swimming went from one medal at the previous edition to 11 this time — that kind of spread across sports is what a real system looks like, as opposed to a few stars carrying the load.",
      },
      { type: "heading", text: "What's actually helping?" },
      {
        type: "paragraph",
        text: "Talent has always been there, but what's changed is the support around it.",
      },
      {
        type: "list",
        items: [
          "Funding and stipends: the Target Olympic Podium Scheme (TOPS) has become central. At Paris, more than half the para-athletes were part of TOPS. Core group athletes receive a monthly out-of-pocket allowance of ₹50,000 along with funding for their training. Athletes also get help with equipment, training abroad and international events.",
          "Grassroots pathways: Khelo India Para Games give newcomers a place to compete. More than 1,300 athletes took part in each of the 2023 and 2025 editions. Some Khelo India athletes also get a monthly stipend of ₹10,000.",
          "Visibility: medals do something that policy can't. They show a child in a small town, and her parents, that this is a real option.",
        ],
      },
      { type: "heading", text: "What opportunities does this create?" },
      {
        type: "paragraph",
        text: "For athletes, the most obvious one is a proper career path, from local competition to national camps and international events, but the effects spread wider.",
      },
      {
        type: "list",
        items: [
          "More sports to choose from: from shooting, archery and swimming to judo, badminton, athletics and para cricket, more disciplines are now open to athletes with different abilities and interests.",
          "Better support systems: coaches, physios, classifiers and equipment suppliers are all part of the picture, which means jobs and skills too.",
          "A shift in attitudes: when para-athletes are in the news for what they win, conversations about disability start with ability.",
          "Opportunities for brands and communities: sponsors, schools, clubs and local organisations can all play a part in making sport accessible.",
        ],
      },
      { type: "heading", text: "The gaps are still real" },
      {
        type: "paragraph",
        text: "None of this means the job is done. Costs are still a barrier for many. One athlete has said that a monthly stipend of ₹10,000 would help cover the salary of her escort, while accessible training facilities, equipment and travel are uneven across the country, especially outside big cities, and many talented people with disabilities never get found at all.",
      },
      { type: "heading", text: "How can you or someone you know get started?" },
      {
        type: "list",
        items: [
          "Start local: ask nearby sports clubs, academies and schools about inclusive programs.",
          "Find your state para sports body: the Paralympic Committee of India is the apex body, and state-level associations can point you to coaches and events.",
          "Learn about classification: para sports group athletes by type and level of impairment, so it helps to understand which category applies.",
          "Try more than one sport: many athletes discover their best fit after a few tries.",
          "Look into Khelo India Para Games: they're a useful first stage for competition and talent spotting.",
        ],
      },
      { type: "heading", text: "The short version" },
      {
        type: "paragraph",
        text: "India's para-athletes are winning more, in more sports, with deeper support behind them. That's good news, but it's also a reminder that talent needs access to become results. The more doors that open, the more stories like these we'll hear.",
      },
      {
        type: "faq",
        items: [
          {
            q: "What are para sports?",
            a: "Para sports are sports adapted for athletes with physical, visual or intellectual impairments. They have their own classification systems to make competition fair.",
          },
          {
            q: "How well has India done in disability sports recently?",
            a: "Very well — India won a record 29 medals at the Paris 2024 Paralympics and a record 114 at the 2026 Asian Para Games.",
          },
          {
            q: "How can an athlete with a disability get started in para sports?",
            a: "Start with local clubs, academies or schools, then connect with your state para sports association or the Paralympic Committee of India for guidance on classification and competitions.",
          },
          {
            q: "Is there financial support for para-athletes in India?",
            a: "Yes — schemes such as TOPS and Khelo India provide stipends, training and equipment support to selected athletes, though support is competitive and depends on performance and selection.",
          },
        ],
      },
    ],
  },
  {
    slug: "disability-sports-in-india-opportunities-progress-future",
    title: "Disability Sports in India: Opportunities, Progress and the Future of Inclusive Sports",
    date: "2026-12-06",
    excerpt:
      "From one medal at London 2012 to a record 114 at the 2026 Asian Para Games — where India's para sports story stands, and where it's heading toward LA 2028.",
    coverImage: "/images/blog/asian-para-games-2026-medalist.jpg",
    body: [
      {
        type: "paragraph",
        text: "15 years ago, India won a single medal at the London 2012 Paralympics. Today, analysts openly talk about the country winning around 40 at Los Angeles 2028. That's a remarkable shift in a short time, and it raises an obvious question: what's next for disability sports in India?",
      },
      { type: "paragraph", text: "Here's where things stand, and where they're heading." },
      { type: "heading", text: "How far India has come" },
      { type: "paragraph", text: "The recent record tells the story." },
      {
        type: "list",
        items: [
          "London 2012: just one medal.",
          "Paris 2024: 29 medals, India's best ever, which put it 18th in the standings.",
          "Glasgow 2026 Commonwealth Games: seven medals for India's para-athletes, three of them gold.",
          "Aichi-Nagoya 2026 Asian Para Games: a record 114 medals. The campaign also included five world records and nine Asian records.",
        ],
      },
      { type: "heading", text: "What's driving it" },
      {
        type: "paragraph",
        text: "The Paralympic Committee of India credits several things: the Target Olympic Podium Scheme, the Khelo India Para Games and better facilities at the NSCI Training Centre. Corporate backing is growing too — the PCI president has stressed the importance of corporate involvement in para sports.",
      },
      {
        type: "paragraph",
        text: "Hosting matters as well. India held the World Para Athletics Championships for the first time in 2025 in New Delhi, which brought top-level competition and visibility to home crowds.",
      },
      { type: "heading", text: "Opportunities for athletes today" },
      {
        type: "list",
        items: [
          "Clear pathways: local clubs and state associations lead to national events, then international competition.",
          "Khelo India Para Games: a national stage for newcomers, with its second edition held in 2025 at the Jawaharlal Nehru Stadium.",
          "Government support: schemes like TOPS help with training, equipment and travel.",
          "More sports to choose from: athletics, shooting, archery, badminton, swimming, powerlifting and judo are all producing medals.",
          "A bigger ecosystem: coaches, classifiers, physios and sports scientists now have more reason to specialise in para sport.",
        ],
      },
      { type: "heading", text: "What the future could look like" },
      {
        type: "paragraph",
        text: "Los Angeles 2028: India has its next big target. After the Asian Para Games, the Prime Minister told athletes to use this success as a launch pad, with the aim of having as many Indian players at LA 2028 as possible. The PCI says its preparations began three years ago. Some athletes have already secured places: shooter Manish Narwal's silver at the Asian Para Games earned India a quota place for LA 2028.",
      },
      {
        type: "image",
        src: "/images/blog/asian-para-games-2026-medalist.jpg",
        alt: "An Indian para-shooter holding his medal and the Asian Para Games 2026 mascot on the podium",
        caption: "A medalist at the 2026 Asian Para Games in Aichi-Nagoya.",
      },
      {
        type: "paragraph",
        text: "A bigger medal count: analyst Boria Majumdar has suggested India's 29 medals in Paris could become 40 in Los Angeles. That's one view, not a promise.",
      },
      {
        type: "paragraph",
        text: "New sports: there's even talk of para cricket. After cricket's return to the Olympics at LA 2028, the head of World Para Athletics said there is “a possibility” of para cricket joining the Paralympics, provided an ecosystem is in place. It's early days, but it shows how the conversation is widening.",
      },
      {
        type: "paragraph",
        text: "A deeper base: the real test is whether more people at grassroots level get to play, not just the elite few.",
      },
      { type: "heading", text: "What still needs work" },
      {
        type: "list",
        items: [
          "Access: ramps, accessible washrooms, transport and trained coaches are uneven, especially outside big cities.",
          "Talent identification: many gifted people with disabilities are never found.",
          "Equipment costs: sports wheelchairs, prosthetics and adaptive gear can be expensive.",
          "Support beyond the podium: careers, education and funding after sport matter too.",
          "Awareness: families and schools still need to see sport as an option.",
        ],
      },
      { type: "heading", text: "What you can do" },
      {
        type: "list",
        items: [
          "Athletes: contact your state para sports association and ask about classification.",
          "Parents and teachers: look for inclusive sessions and speak up when none exist.",
          "Clubs: make your venue and sessions accessible, then tell people.",
          "Businesses: sponsor an athlete, a club or equipment.",
        ],
      },
      { type: "heading", text: "The short version" },
      {
        type: "paragraph",
        text: "India's disability sports story is moving from isolated success to a system. The medals are the visible part. The harder, more important work is making sure that a child in a small town, with the right support, can find a sport and a coach. That's where the future of inclusive sport will be decided.",
      },
      {
        type: "faq",
        items: [
          {
            q: "How is India performing in para sports?",
            a: "Very well. India won 29 medals at Paris 2024, seven at the Glasgow 2026 Commonwealth Games, and a record 114 at the 2026 Asian Para Games.",
          },
          {
            q: "What support is available for para-athletes in India?",
            a: "Schemes like TOPS, the Khelo India Para Games and national training centres provide funding, competition and facilities, though support is competitive.",
          },
          {
            q: "What is next for India in para sports?",
            a: "The next major target is the Los Angeles 2028 Paralympics, with athletes already qualifying for quota places.",
          },
          {
            q: "Could cricket become a Paralympic sport?",
            a: "It's possible but not decided. Officials have said there is a possibility, provided a proper ecosystem is in place.",
          },
        ],
      },
    ],
  },
  {
    slug: "para-sports-in-india-participation-opportunities",
    title: "Para Sports in India: Sports, Participation and Opportunities for Athletes",
    date: "2026-12-09",
    excerpt:
      "From 19 Paralympians in 2016 to 84 in 2024 — how participation in India's para sports has grown, and how to find your way in.",
    coverImage: "/images/blog/para-sports-community-group.webp",
    body: [
      { type: "paragraph", text: "In 2016, India sent 19 para-athletes to the Paralympics. In 2024, it sent 84." },
      {
        type: "paragraph",
        text: "That fourfold jump is the clearest sign of how para sports in India have changed. More athletes with disabilities are taking part, in more sports, from more places. Here's what participation looks like now, and how people with disabilities can find a way in.",
      },
      { type: "heading", text: "Participation, in numbers" },
      { type: "paragraph", text: "India's Paralympic squad has grown with each Games:" },
      {
        type: "list",
        items: [
          "Rio 2016: 19 athletes, 4 medals.",
          "Tokyo 2020: 54 athletes, 19 medals.",
          "Paris 2024: 84 athletes, 29 medals.",
        ],
      },
      {
        type: "paragraph",
        text: "The spread of sports has widened too. India competed in 12 sports at Paris, up from nine at Tokyo — archery, athletics, badminton, canoeing, cycling, blind judo, powerlifting, rowing, shooting, swimming, table tennis and taekwondo, with para-cycling, para-rowing and blind judo all new.",
      },
      {
        type: "paragraph",
        text: "Athletics had by far the biggest squad, with 38 athletes. Badminton came next with 13, then shooting with 10.",
      },
      { type: "heading", text: "Where participation starts" },
      {
        type: "paragraph",
        text: "Most para-athletes don't begin at the Paralympics. They begin at a local club, a school or a state event. The national stage for newcomers is the Khelo India Para Games. The first edition took place in December 2023 across seven sports, and more than 1,300 athletes took part in each of the 2023 and 2025 editions.",
      },
      {
        type: "paragraph",
        text: "It's also a real talent pipeline. Twenty-five Khelo India athletes were part of India's 84-member Paris squad, and five of them came home with medals.",
      },
      { type: "heading", text: "Who can take part" },
      {
        type: "paragraph",
        text: "Para sports are open to people with physical, visual and intellectual impairments. Athletes are grouped by classification, which matches people with similar activity limitations so competition stays fair. That means sports for disabled athletes aren't one thing — they cover a wide range of bodies, abilities and interests.",
      },
      { type: "heading", text: "What opportunities are there?" },
      {
        type: "list",
        items: [
          "A clear pathway: local clubs lead to state and national events, then international competition.",
          "Support schemes: Khelo India athletes receive coaching, equipment, medical care and a monthly out-of-pocket allowance, and elite athletes can be backed through TOPS.",
          "More sports to choose from: racquet sports, shooting, swimming, athletics, judo and more are all active.",
          "A growing support network: coaches, classifiers, physios and equipment suppliers are all part of it.",
          "Visibility: every medal shows another young person that sport is open to them.",
        ],
      },
      { type: "heading", text: "Honest barriers" },
      {
        type: "paragraph",
        text: "Participation is rising, but it isn't easy for everyone. Accessible grounds and transport are uneven, especially outside big cities, and adaptive equipment can be expensive. Trained coaches are still scarce in many places, and many people with disabilities never hear that para sport exists. Closing those gaps matters as much as winning medals.",
      },
      { type: "heading", text: "How to get started" },
      {
        type: "list",
        items: [
          "Start with what you enjoy: you're more likely to keep going.",
          "Visit a local club or academy and ask about inclusive sessions.",
          "Contact your state para sports association or the Paralympic Committee of India.",
          "Ask about classification so you know which events suit you.",
          "Try more than one sport, from swimming and athletics to archery, badminton or para cricket.",
          "Look out for the Khelo India Para Games as a first step into competition.",
        ],
      },
      { type: "heading", text: "The short version" },
      {
        type: "paragraph",
        text: "Participation in para sports in India has grown quickly, and the pathway is clearer than it's ever been. The next step is getting more athletes with disabilities onto it, especially those in smaller towns who haven't heard of it yet.",
      },
      {
        type: "faq",
        items: [
          {
            q: "How many para-athletes did India send to the Paris 2024 Paralympics?",
            a: "India sent a record 84 athletes who competed in 12 sports.",
          },
          {
            q: "What are para sports?",
            a: "Sports adapted for athletes with physical, visual or intellectual impairments, with classification systems to keep competition fair.",
          },
          {
            q: "How can people with disabilities start playing para sports in India?",
            a: "Begin with a local club or academy, then contact your state para sports association or the Paralympic Committee of India for guidance on classification and events.",
          },
          {
            q: "What is the Khelo India Para Games?",
            a: "It's a national multi-sport event for para-athletes, with over 1,300 athletes taking part in both the 2023 and 2025 editions.",
          },
        ],
      },
    ],
  },
  {
    slug: "para-athletics-events-participation-opportunities",
    title: "Para Athletics: Events, Participation and Opportunities for Athletes with Disabilities",
    date: "2026-12-10",
    excerpt:
      "A guide to how para athletics works — classification, events, and the different ways to get involved, from athlete to guide runner to coach.",
    coverImage: "/images/blog/wheelchair-sprinter-cover.webp",
    body: [
      {
        type: "paragraph",
        text: "While viewing a para-athletics final, the obvious observations are the high speed of competitors — wheelchair 100m athletes can outpace the majority of club athletes — and also the variety of adaptations used.",
      },
      {
        type: "paragraph",
        text: "Such variety is central to the nature of para-athletics. Below are details of the events, together with information on participation and career progression.",
      },
      { type: "heading", text: "What para athletics is" },
      {
        type: "paragraph",
        text: "It is track and field for people with physical, visual or intellectual disabilities. It is one of the largest sports within the Paralympic Games and is one of the easiest physically disabled sports to begin, due to the wide variety of classes available.",
      },
      {
        type: "paragraph",
        text: "While the main types of events are the same — sprints, middle and long distance, jumping and throwing — what varies is the class of athlete.",
      },
      { type: "heading", text: "Classification" },
      {
        type: "paragraph",
        text: "Every athlete gets a class made of a letter and a number. T means track (and jumps); F means field (throws). The number shows the type of impairment and how much it affects the athlete.",
      },
      {
        type: "list",
        items: [
          "11–13: visual impairment (11 is the most severe).",
          "20: intellectual impairment.",
          "31–38: coordination impairments, such as cerebral palsy.",
          "40–41: short stature.",
          "42–47: limb deficiency or impaired muscle power, competing standing.",
          "51–57: athletes competing in a wheelchair or seated.",
          "61–64: lower-limb deficiency, competing with a prosthesis.",
        ],
      },
      {
        type: "paragraph",
        text: "So a T54 athlete races in a wheelchair, while an F64 athlete throws standing on a prosthetic leg. Athletes compete against others in the same or similar classes — that's what keeps results fair.",
      },
      { type: "heading", text: "The events, explained" },
      {
        type: "paragraph",
        text: "Sprints (100m, 200m, 400m): almost all classes can sprint. Those in the T11 and T12 visually-impaired classes can do so with the aid of a sighted guide, who is attached to the athlete via a short cord. Both must pass the finishing line in the correct sequence, and both can be awarded medals.",
      },
      {
        type: "paragraph",
        text: "Middle and long distance (800m to marathon): wheelchair middle and long distance is a popular event. It involves athletes competing in lightweight three-wheeled wheelchairs, and is among the fastest of all middle and long distance sports.",
      },
      {
        type: "image",
        src: "/images/blog/wheelchair-racers-pack.webp",
        alt: "A pack of wheelchair racers competing on a track",
        caption: "Wheelchair racing is among the fastest events in para athletics.",
      },
      {
        type: "paragraph",
        text: "Jumps (long jump, high jump): generally for standing athletes. Those with limb deficiency frequently compete using running blades. Visually impaired athletes also long jump with the aid of a ‘caller’, who stands next to the board and uses clapping or verbal signals to assist with their approach run.",
      },
      {
        type: "paragraph",
        text: "Throws (shot put, discus, javelin, club throw): athletes sit and throw from a ground-anchored throwing frame. The club throw is exclusive to para-athletics; athletes in classes with significant upper body or trunk impairments often specialise in this.",
      },
      {
        type: "paragraph",
        text: "Frame running: this new event is for those with significant coordination difficulties. Athletes run in a three-wheeled frame which includes a seat and body support. Frame running is quickly expanding at a club level.",
      },
      { type: "heading", text: "Who takes part, and how" },
      {
        type: "paragraph",
        text: "Para athletics isn't only for elite Paralympic athletes. People get involved in several ways.",
      },
      { type: "heading", text: "As an athlete" },
      {
        type: "list",
        items: [
          "Find a club or academy that welcomes para athletes. Many regular athletics clubs will train you if you ask.",
          "Contact your state para sports association or the Paralympic Committee of India. They can point you to coaches and competitions.",
          "Get classified: you'll need a medical diagnosis and an assessment by trained classifiers. Your association can explain the process.",
          "Try more than one event: a lot of athletes start as sprinters and discover they're better throwers, or the other way round.",
        ],
      },
      { type: "heading", text: "As a guide runner" },
      {
        type: "paragraph",
        text: "Sighted runners who are fast and reliable are always in demand. If you're a club athlete, guiding is one of the most direct ways to support para sports.",
      },
      { type: "heading", text: "As a coach, volunteer or official" },
      {
        type: "paragraph",
        text: "Clubs need coaches who understand classification, plus helpers at meets, classifiers and technical officials. You don't need a disability to be part of the sport.",
      },
      { type: "heading", text: "The competition ladder" },
      { type: "paragraph", text: "Most athletes move up through:" },
      {
        type: "list",
        items: [
          "Local and district meets",
          "State championships",
          "National para athletics championships",
          "Khelo India Para Games",
          "Asian Para Games and the World Para Athletics Championships",
          "The Paralympic Games",
        ],
      },
      {
        type: "paragraph",
        text: "India's recent results show how far that ladder can take you. At Paris 2024, India's para athletes won 17 athletics medals, the country's best ever in the sport.",
      },
      { type: "heading", text: "What opportunities it opens up" },
      {
        type: "list",
        items: [
          "A real sporting career: there are selection camps, national teams and international events.",
          "Funding and support: government schemes such as TOPS back elite para athletes with training, coaching and equipment.",
          "Jobs around the sport: coaching, classification, physiotherapy, sports science and equipment are all growing areas.",
          "Confidence and independence: training, travel and competing build skills that carry into everyday life.",
          "Visibility: every result helps change how people see disability, and shows the next generation that para sports are a real option.",
        ],
      },
      { type: "heading", text: "Do I need special equipment to start?" },
      {
        type: "paragraph",
        text: "Not usually. Most standing athletes start with ordinary running shoes. Racing wheelchairs, throwing frames and blades come later, and clubs or associations can often help you access them.",
      },
      { type: "heading", text: "Am I too old to start?" },
      {
        type: "paragraph",
        text: "No. Plenty of athletes take up the sport in their 20s or 30s, and many people simply train for fitness rather than competition.",
      },
      { type: "heading", text: "What if I'm not sure which class I'd be in?" },
      {
        type: "paragraph",
        text: "That's normal. Start training anyway, and ask your association about classification as you get more serious.",
      },
      { type: "heading", text: "The short version" },
      {
        type: "paragraph",
        text: "Almost all people can participate in para-athletics. Competition is fairly conducted through an established classification structure, and there is a clear career development route from local tracks to the Paralympics. Whether you wish to be an athlete, guide runner, coach or volunteer, there is a role for you — ideally, initial involvement is by attending training sessions.",
      },
      {
        type: "faq",
        items: [
          {
            q: "What is para athletics?",
            a: "It's track and field for athletes with physical, visual or intellectual impairments, with athletes grouped into classes so they compete against others with similar impairments.",
          },
          {
            q: "What do T and F mean in para athletics?",
            a: "T stands for track and jumps, and F for field (throwing) events. The number after the letter shows the type and level of impairment.",
          },
          {
            q: "What is a guide runner?",
            a: "A sighted athlete who runs alongside a visually impaired sprinter, joined by a tether, to help them run straight and safely.",
          },
          {
            q: "How can I start in para athletics in India?",
            a: "Join a local club, contact your state para sports association or the Paralympic Committee of India, and ask about classification and upcoming meets.",
          },
        ],
      },
    ],
  },
  {
    slug: "paralympic-sports-classification-explained",
    title: "Paralympic Sports Explained: A Guide to Sports and Competition Categories",
    date: "2026-12-16",
    excerpt:
      "Codes like S7, SL3 and SH1 look like a secret language until you learn the logic behind them. Here's a plain-English guide to Paralympic sports and classification.",
    coverImage: "/images/blog/paralympic-classification-cover.jpg",
    body: [
      {
        type: "paragraph",
        text: "Watch any Paralympic broadcast and you'll hear commentators refer to competitors as, for example, an 'S7 swimmer', an 'SL3 badminton player' or an 'SH1 shooter'. To the uninitiated it can sound like a secret language. In reality, the system is highly logical — once you understand the key points, following Paralympic sport becomes straightforward.",
      },
      { type: "heading", text: "Two key concepts" },
      {
        type: "paragraph",
        text: "There are 22 sports at the summer Paralympics, including archery, athletics, badminton, boccia, canoeing, cycling, equestrian, blind football, goalball, judo, powerlifting, rowing, shooting, sitting volleyball, swimming, table tennis, taekwondo, triathlon, wheelchair basketball, wheelchair fencing and wheelchair tennis.",
      },
      {
        type: "paragraph",
        text: "Classification is used to identify who is allowed to compete in each sport. Athletes are organised into classes reflecting how their particular impairment(s) affect them in that sport, which keeps competition fair. An athlete may be classified differently in different sports, since each sport uses its own set of classifications.",
      },
      { type: "heading", text: "Classifications, sport by sport" },
      {
        type: "paragraph",
        text: "Athletics: classes use a letter — T for track, F for field — followed by a number showing the type and extent of an athlete's impairment. T35 is a track class; F64 is a field class.",
      },
      {
        type: "paragraph",
        text: "Swimming: the letter shows the stroke style — S for freestyle, butterfly and backstroke; SB for breaststroke; SM for individual medley. Numbers show the class: 1–10 for physical impairment, 11–13 for visual impairment and 14 for intellectual impairment. Lower numbers mean more severe impairment, so an S2 swimmer is more affected than an S10 swimmer. S11 swimmers, who have very poor eyesight, compete in blacked-out eyeglasses to keep competition fair.",
      },
      {
        type: "paragraph",
        text: "Badminton: wheelchair players are classed WH1 (more severe impairment in legs and torso) or WH2. Standing players with lower-limb impairments are SL3 (more severe) or SL4. Players with upper-limb impairments compete in SU5, and there's an SH6 class for players of short stature.",
      },
      {
        type: "image",
        src: "/images/blog/wheelchair-fencing-sabre.jpg",
        alt: "Close-up of a wheelchair fencer gripping a sabre",
        caption: "Each sport runs its own classification system, built around how an impairment affects performance in that specific sport.",
      },
      {
        type: "paragraph",
        text: "Shooting: SH denotes shooting. Athletes who need no assistance to aim and fire, sitting or standing, compete in SH1. Those with upper-limb impairments who use a shooting stand compete in SH2.",
      },
      {
        type: "paragraph",
        text: "Table tennis: there are 11 classes in total — 5 for sitting players and 6 for standing players.",
      },
      { type: "heading", text: "Indian athletes you may have seen" },
      {
        type: "paragraph",
        text: "At Paris 2024, Avani Lekhara competed in the women's 10m air rifle standing SH1 class. Manoj Sarkar and Manasi Joshi competed in SL3 singles badminton, and Sukant Kadam in SL4 singles. Suhas Yathiraj and Palak Kohli competed in SL3-SU5 mixed doubles, while Suyash Jadhav competed in the 50m butterfly S7 class.",
      },
      { type: "heading", text: "Why classification matters" },
      {
        type: "paragraph",
        text: "Classification allows far more people to take part in Paralympic sport. Athletes compete in events tailored to their class, so results stay fair. Importantly, athletes compete against others with similar types of impairment, as determined by how it affects them in that particular sport — not against their actual diagnosis. Two athletes with very different conditions can end up in the same class if the practical effect on performance is similar.",
      },
      { type: "heading", text: "What about cricket?" },
      {
        type: "paragraph",
        text: "Para-cricket isn't part of the Paralympic programme, but it has its own national and global competitions governed by separate rules. It's a good reminder that disability sport keeps developing well beyond the Paralympic schedule.",
      },
      { type: "heading", text: "How to follow along" },
      {
        type: "list",
        items: [
          "First look at the sport, then check the class code.",
          "Remember the different letters used per sport — athletics (T/F), swimming (S/SB/SM), badminton (WH/SL/SU), shooting (SH).",
          "Generally, lower numbers within a classification mean more severe impairment.",
          "Never compare athletes from different classes — fair competition depends on staying within a class.",
          "Watch a few events and the system starts to make sense quickly.",
        ],
      },
      { type: "heading", text: "If you want to get involved" },
      {
        type: "list",
        items: [
          "Check with local sports clubs and academies for inclusive sporting opportunities near you.",
          "Ask your state para-sports body and/or the Paralympic Committee of India about classifications and how to get assessed.",
          "Try out a few sports before settling on one.",
          "Talk to a doctor or physiotherapist before starting any vigorous new activity.",
        ],
      },
      {
        type: "paragraph",
        text: "The Paralympics can look complicated at first, but it's built on one simple idea: keep competition fair by grouping athletes according to how their impairment affects them in that sport. Each sport has its own letters and numbers, but the underlying logic is the same everywhere. Learn the codes, watch a few events, and classification stops looking like a secret language.",
      },
      {
        type: "faq",
        items: [
          {
            q: "What sports are included in the Paralympics?",
            a: "22 sports feature in the summer Paralympics programme, including athletics, swimming, badminton, shooting, wheelchair basketball, goalball, judo and boccia.",
          },
          {
            q: "What is Paralympic classification?",
            a: "A system that identifies which athletes may compete in a sport and groups them into classes based on how their impairment affects them in that sport, so competition stays fair.",
          },
          {
            q: "What do classifications such as S7, SL3 and SH1 mean?",
            a: "They identify an athlete's class. In swimming, S shows the stroke category and the number shows impairment level. In badminton, SL3 is standing players with lower-limb impairments. In shooting, SH1 is athletes who aim and fire unassisted.",
          },
          {
            q: "Is cricket a Paralympic sport?",
            a: "No. Para-cricket isn't on the Paralympic programme, though it runs its own national and international competitions under separate rules.",
          },
        ],
      },
    ],
  },
  {
    slug: "choosing-sports-for-people-with-physical-disabilities",
    title: "Choosing Sports for People with Physical Disabilities: Options and Considerations",
    date: "2026-12-17",
    excerpt:
      "With so many sports open to disabled athletes, picking one that will still hold your interest six months from now can be hard. A practical guide to narrowing it down.",
    coverImage: "/images/blog/choosing-sports-cover.jpg",
    body: [
      {
        type: "paragraph",
        text: "There are numerous sports open to disabled people, which is a good problem to have — but deciding which one is going to sustain your interest six months from now can be difficult. Some sports are popular and widely televised, yet may not feel right once you try them at a local facility. Conversely, something less obvious may turn out to be your sport.",
      },
      {
        type: "paragraph",
        text: "Here's a practical way to think it through.",
      },
      { type: "heading", text: "Five questions worth asking yourself" },
      {
        type: "list",
        items: [
          "Why do you want to play sport? Social interaction tends to favour team sports. If you're chasing personal performance milestones, swimming and athletics are good choices.",
          "What type of sport suits you? Some people enjoy lively, physically demanding sports; others prefer more sedate, controlled ones — archery and shooting, for example.",
          "What does your body need? Think about energy levels, pain, fatigue, and which parts of your body you want to use (or avoid using). This narrows things down quickly.",
          "Where can you actually play? Pick something accessible — check for local clubs, sports schools, pools and courts near you.",
          "What can you spend? Some sports need almost no equipment; others need specialist gear like sports wheelchairs or prostheses. Ask clubs what they can lend or provide before you buy anything.",
        ],
      },
      { type: "heading", text: "Sports by the kind of experience you want" },
      { type: "heading", text: "Team sports" },
      {
        type: "list",
        items: [
          "Wheelchair basketball",
          "Sitting volleyball",
          "Wheelchair rugby",
          "Para cricket",
        ],
      },
      {
        type: "image",
        src: "/images/blog/choosing-sports-cover.jpg",
        alt: "A group of athletes playing wheelchair basketball on an indoor court",
        caption: "Team sports like wheelchair basketball suit people who want the social side of sport, not just the fitness side.",
      },
      { type: "heading", text: "Self-directed, individual sports" },
      {
        type: "list",
        items: [
          "Para swimming",
          "Para athletics — track, jump and throw events",
          "Hand cycling and modified bikes",
        ],
      },
      { type: "heading", text: "Precision sports" },
      {
        type: "list",
        items: ["Para archery", "Para shooting", "Boccia"],
      },
      { type: "heading", text: "Fast-paced racket sports" },
      {
        type: "list",
        items: ["Para badminton", "Para table tennis", "Wheelchair tennis"],
      },
      { type: "heading", text: "Low-impact sports" },
      {
        type: "list",
        items: ["Adaptive yoga", "Seated gym exercises", "Walking or wheeling groups"],
      },
      { type: "heading", text: "A starting point by what your body does" },
      {
        type: "list",
        items: [
          "Use a wheelchair: wheelchair basketball, wheelchair tennis, para athletics (wheelchair racing), table tennis.",
          "Limited arm function: boccia, swimming, shooting with adapted equipment.",
          "Limited leg function: sitting volleyball, archery, table tennis, hand cycling.",
          "Use a prosthesis: athletics, swimming, cycling.",
          "Prone to fatigue: shooting, archery, adaptive yoga, table tennis.",
          "Looking for social interaction: team sports and racket sports held at clubs.",
        ],
      },
      {
        type: "paragraph",
        text: "These are only starting suggestions. Many athletes discover their favourite sport isn't the obvious one on this list — it's worth trying a few before deciding.",
      },
      { type: "heading", text: "Health and safety first" },
      {
        type: "paragraph",
        text: "Talk to your doctor or physiotherapist before starting, especially if you have pain or a long-term health condition. Build up both the duration and intensity of exercise gradually. Make sure any sports wheelchair or prosthesis is correctly fitted — poorly fitted equipment causes injuries. Always warm up, cool down, and take breaks when you need them.",
      },
      { type: "heading", text: "You don't need to think about classification yet" },
      {
        type: "paragraph",
        text: "As you move toward more competitive sport, you'll come across classification — the system that groups athletes by how their disability affects them in a given sport, to keep competition fair. You don't need to worry about this when you're starting out; your state para-sports body or a coach can walk you through it once you're ready to compete.",
      },
      { type: "heading", text: "It's fine to start later in life" },
      {
        type: "paragraph",
        text: "Many disabled athletes begin in their 20s or well beyond, sometimes after an illness or a change in life circumstances. Starting as an adult has real advantages: access to relaxed, non-competitive classes, coaches who specialise in working with adults, and shorter sessions rather than long, highly intensive ones.",
      },
      { type: "heading", text: "Para sport in India is growing fast" },
      {
        type: "paragraph",
        text: "India competed in 12 sports at Paris 2024, up from 9 at Tokyo 2020. Initiatives like the Khelo India Para Games have given new entrants a real platform to try competitive sport — over 1,300 athletes took part in both the 2023 and 2025 editions.",
      },
      { type: "heading", text: "A simple way to actually decide" },
      {
        type: "list",
        items: [
          "Shortlist 3 sports that appeal to you.",
          "Find local clubs or academies for each.",
          "Ask for a trial or test session at each one.",
          "Notice how you feel after each session — physically and otherwise.",
          "Pick one to properly try for three months before deciding.",
          "Contact your state para-sports organisation or the Paralympic Committee of India for events and further information.",
        ],
      },
      {
        type: "paragraph",
        text: "The right sport is the one that matches your body, meets what you actually need from it, and makes you want to show up again next week. Use the guidance above to explore a few options, then trust yourself to recognise it once you've found it.",
      },
      {
        type: "faq",
        items: [
          {
            q: "What are good sports for disabled people?",
            a: "It varies person to person. Commonly chosen sports include para swimming, wheelchair basketball, para athletics, para badminton, para table tennis, archery and shooting.",
          },
          {
            q: "How do disabled people choose a sport?",
            a: "Think through what you want from sport, what your body needs, how accessible it is, and what it costs — then trial a few options before settling on one.",
          },
          {
            q: "Are there sports suitable for disabled adults who are new to sport?",
            a: "Yes. Many clubs run relaxed, non-competitive sessions, and plenty of athletes start sport as adults.",
          },
          {
            q: "Should I get medical advice before starting a sport?",
            a: "It's sensible to, especially if you have pain, a long-term health condition, or haven't exercised in a while.",
          },
        ],
      },
    ],
  },
];
