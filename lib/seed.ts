import type { SiteContent } from "./types";

// Starter content. The site shows this until you save changes from /admin
// (after that, MongoDB is the source of truth).
export const seed: SiteContent = {
  insights: [],
  profile: {
    name: "Daniel Nathaniel Ayomide",
    role: "Software Developer | AI Security | Application Security",
    location: "Abuja, Nigeria",
    headline: "Intelligent software. Security by design.",
    intro:
      "I'm Nathaniel Daniel, founder of Dynatech labs. I build secure, intelligent digital solutions at the intersection of software engineering, AI security and application security, combining technical expertise with thoughtful design.",
    bio: [
      "I'm Nathaniel Daniel, a software developer and founder of Dynatech labs, based in Abuja, Nigeria. My focus is building secure web applications and developing my expertise in AI security and application security.",
      "My hands-on work includes DynaTech Guardian, ProfitPocket and client websites, with experience in REST APIs, database integration, debugging and secure coding. I also bring more than four years of professional experience in branding, digital and print design.",
      "I hold the Google Cybersecurity Professional Certificate and a B.Sc. in Sociology (Second Class Upper). I combine research, analytical thinking and user-focused design, and I'm open to software development, application security and eligible international remote opportunities."
    ],
    photo: "/brand/daniel.webp",
    email: "dynatechdesigns@gmail.com",
    phone: "08053801610",
    socials: {
      x: "https://x.com/dynatechlab",
      linkedin: "https://www.linkedin.com/in/danielnathaniel/",
      github: "https://github.com/dynatechdesigns-coder",
    },
    available: true,
    stats: [
      { value: "4+", label: "Years designing" },
      { value: "3", label: "Live web apps" },
      { value: "100%", label: "Built to work on phones" },
    ],
    skills: [
      "Web application development",
      "Frontend & backend workflows",
      "REST APIs",
      "MongoDB",
      "Cloudinary",
      "Git / GitHub",
      "Debugging & testing",
      "Secure coding",
      "Application security",
      "AI security (focus area)",
      "Linux",
      "SQL",
      "Python automation",
      "SIEM & IDS fundamentals",
      "Incident response",
      "Vulnerability assessment",
      "UI/UX design",
      "Figma",
      "Adobe Photoshop",
      "Adobe Illustrator",
      "Brand identity",
      "Print & digital design"
    ],
    certifications: [
      { title: "Product Design", issuer: "SA Incubator · Digital SkillUp Africa", year: "2025" },
      { title: "Google Cybersecurity Professional Certificate", issuer: "Google / Coursera", year: "2026" },
      { title: "Advanced Photoshop & Lightroom", issuer: "Udemy" },
      { title: "Photoshop & Illustrator Masterclass", issuer: "Udemy" },
      { title: "Figma UI/UX Design", issuer: "Udemy" },
      { title: "Advanced Diploma in Computer Applications", issuer: "Goddian Tech Solutions" },
    ],
    education: {
      degree: "B.Sc. Sociology, Second Class Upper",
      school: "Prince Abubakar Audu University, Anyigba",
      year: "2026",
    },
  },

  projects: [
    {id:"jobpilot",title:"DynaTech JobPilot",category:"Career workflow automation · Independent project",summary:"A job discovery and application-support tool with eligibility filters and alerts.",features:["Job discovery","Application review workflows","Telegram alerts"],stack:["Node.js","Linux"],url:"https://dynatech-jobpilot.duckdns.org",images:[]},
    {id:"qnx-guardian",title:"QNX Guardian",category:"Embedded security · In development",summary:"Static security rules for QNX C/C++ software.",features:["Shell execution checks","Privileged I/O checks"],stack:["C/C++ analysis","JavaScript"],url:"https://github.com/dynatechdesigns-coder/threat-modeler/tree/feature/qnx-guardian",images:[]},
    {"id":"dynatech-guardian","title":"DynaTech Guardian","category":"Application security · Independent software project","summary":"A cybersecurity web application for threat modelling and security scanning of software projects.","features":["Source and file scanning workflows","Frontend and backend scan processing","Security findings and report handling"],"stack":["JavaScript","REST APIs","Static analysis"],"url":"https://github.com/dynatechdesigns-coder/threat-modeler","images":[]},
    {"id":"guardian-jira","title":"Guardian for Jira","category":"Application security · In development","summary":"A Jira integration exploring security findings within issue workflows.","features":["Jira issue panel","Atlassian Forge integration"],"stack":["Atlassian Forge","Node.js"],"url":"https://github.com/dynatechdesigns-coder/dynatech-guardian-atlassian","images":[]},
    {"id":"dealradar","title":"DealRadar","category":"AI-assisted discovery","summary":"A dashboard for discovering AI offers, free credits and promotions.","features":["Offer discovery and filtering","AI-assisted extraction","Scheduled scanning"],"stack":["React","Supabase"],"url":"https://github.com/dynatechdesigns-coder/dealradar","images":[]},
    {"id":"social-assistant","title":"DynaTech Social Assistant","category":"Content workflow automation","summary":"A web application for planning content and managing social publishing workflows.","features":["Content creation and scheduling","Social publishing workflows"],"stack":["Next.js"],"url":"https://github.com/dynatechdesigns-coder/social-assistant","images":[]},
    {
      id: "toylad-concept",
      title: "Toylad Concept",
      category: "Business website + admin dashboard",
      summary:
        "A warm, mouth-watering website for a cake, pastry and events business in Abuja. Customers browse the work and request a quote; the owner runs the business from her own dashboard.",
      features: [
        "Gallery filtered by cakes, pastries, décor and events",
        "Booking form that turns visitors into quote requests",
        "One-tap WhatsApp chat",
        "Private dashboard for photos, orders, customers and feedback",
      ],
      stack: ["MongoDB", "Cloudinary", "Vercel"],
      url: "https://toylad-concept.vercel.app/",
      images: ["/work/web/toylad-home.webp", "/work/web/toylad-gallery.webp", "/work/web/toylad-admin.webp"],
    },
    {
      id: "rccg-glory-arena",
      title: "RCCG Glory Arena",
      category: "Church website + content dashboard",
      summary:
        "A simple, professional home online for a growing parish. Members and first-time visitors find service times, events and ways to connect, and the church team keeps it up to date themselves.",
      features: [
        "Live 'next service' banner and weekly schedule",
        "Events, announcements, ministries and building project",
        "Prayer requests and first-timer follow-up",
        "Dashboard with editor → approver publishing workflow",
      ],
      stack: ["Cloudinary", "Vercel"],
      url: "https://glory-arena-website.vercel.app/",
      images: ["/work/web/glory-home.webp", "/work/web/glory-admin.webp"],
    },
    {
      id: "profitpocket",
      title: "ProfitPocket",
      category: "Bookkeeping & inventory web app",
      summary:
        "Bookkeeping for small traders who don't have an accounting background. Log products, sales and expenses, and see your real profit after cost of goods sold.",
      features: [
        "Stock levels update automatically on every sale",
        "Profit & loss by day, week, month or year",
        "Expense tracking by category",
        "Dashboard with low-stock alerts",
      ],
      stack: ["Vercel"],
      url: "https://profit-pocket-tviz.vercel.app",
      images: ["/work/web/profitpocket-landing.webp", "/work/web/profitpocket-dashboard.webp"],
    },
  ],

  designs: [
    { id: "tehila", title: "Tehila Concert '26", client: "Latter House Mass Choir · RCF PAAU", category: "Event flyer", image: "/work/design/tehila-concert.webp" },
    { id: "drama", title: "Drama Night '26 — Isoji", client: "Soul Lifters Ministries", category: "Event poster", image: "/work/design/drama-night.webp" },
    { id: "business-week", title: "Business Week '26", client: "RCF PAAU", category: "Event flyer", image: "/work/design/business-week.webp" },
    { id: "zonal-congress", title: "Steadfast Zonal Congress", client: "CRM Kogi Zone", category: "Conference flyer", image: "/work/design/zonal-congress.webp" },
    { id: "thanksgiving", title: "Thanksgiving Service", client: "RCF PAAU", category: "Social media", image: "/work/design/thanksgiving.webp" },
    { id: "christmas", title: "The Prince of Peace", client: "RCF PAAU · Christmas Carol", category: "Event flyer", image: "/work/design/christmas-carol.webp" },
    { id: "billboard", title: "Back to School", client: "RCF PAAU", category: "Billboard", image: "/work/design/back-to-school-billboard.webp" },
    { id: "day-three", title: "Zonal Congress — Day Three", client: "CRM Kogi Zone", category: "Social media", image: "/work/design/zonal-day-three.webp" },
    { id: "birthday", title: "Birthday Celebration", client: "RCF PAAU", category: "Social media", image: "/work/design/birthday-president.webp" },
  ],

  photos: [
    { id: "trio", title: "Portraits — Zonal Congress", image: "/work/photo/portrait-trio.webp" },
    { id: "bass", title: "Worship — bass", image: "/work/photo/event-4.webp" },
    { id: "minister", title: "The message", image: "/work/photo/event-5.webp" },
    { id: "agbada", title: "Culture night", image: "/work/photo/event-2.webp" },
    { id: "drums", title: "Rhythm", image: "/work/photo/event-3.webp" },
    { id: "fellowship", title: "Fellowship", image: "/work/photo/event-1.webp" },
  ],

  services: [
    {"title":"Software & Web Development","text":"Responsive, user-focused websites and web applications tailored to client needs.","items":["Business websites","Web applications & dashboards","REST API integration","Database integration & deployment"]},
    {"title":"Security-Focused Development","text":"Secure coding and application security considerations throughout development.","items":["Security-aware application design","Threat modelling workflows","Vulnerability assessment fundamentals","Debugging & testing"]},
    {"title":"UI/UX & Product Design","text":"Thoughtful interfaces that make digital products easier to use.","items":["Interface design","Product design","Responsive layouts","Figma prototypes"]},
    {
      title: "Brand & Graphic Design",
      text: "Visuals that make people stop scrolling and remember your name.",
      items: ["Logos & brand identity", "Flyers, posters & billboards", "Social media designs", "Print-ready files"],
    },
    {
      title: "Website Maintenance & Support",
      text: "Practical support for existing websites and their content workflows.",
      items: ["Business & church websites", "Booking and contact forms", "Admin dashboards", "Hosting & launch"],
    },
    {
      title: "Photography & Media",
      text: "Events and portraits, edited to look their best.",
      items: ["Event coverage", "Portraits", "Photo editing & retouching", "Content for social media"],
    },
  ],
};
