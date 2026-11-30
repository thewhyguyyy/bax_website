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
];
