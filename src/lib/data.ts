export const personalInfo = {
  name: "Rohail Butt",
  title: "Senior Full Stack Developer",
  subtitle:
    "Building scalable SaaS platforms using MERN, microservices, and cloud-native systems.",
  bio: "Results-driven Senior Full Stack Engineer & Cloud Systems Specialist with 5+ years of experience designing and delivering scalable, cloud-native platforms using MERN, microservices, and multi-tenant architectures. Skilled in system design, distributed systems, and performance optimization.",
  email: "rohailbutt1995@gmail.com",
  phone: "+92 300 4255090",
  location: "Lahore, Pakistan",
};

export const skills = {
  frontend: [
    { name: "React", icon: "⚛️" },
    { name: "Next.js", icon: "▲" },
    { name: "TypeScript", icon: "📘" },
    { name: "Redux", icon: "🔄" },
    { name: "TailwindCSS", icon: "💨" },
  ],
  backend: [
    { name: "Node.js", icon: "🟢" },
    { name: "NestJS", icon: "🔄" },
    { name: "Express.js", icon: "🚀" },
    { name: "GraphQL", icon: "📊" },
    { name: "WebSockets", icon: "🔌" },
  ],
  cloud: [
    { name: "AWS", icon: "☁️" },
    { name: "Docker", icon: "🐳" },
    { name: "EKS", icon: "☸️" },
    { name: "Terraform", icon: "🏗️" },
    { name: "CI/CD", icon: "🔄" },
  ],
  database: [
    { name: "MongoDB", icon: "🍃" },
    { name: "PostgreSQL", icon: "🐘" },
    { name: "Redis", icon: "🔴" },
    { name: "Supabase", icon: "⚡" },
  ],
  integrations: [
    { name: "Stripe", icon: "💳" },
    { name: "Shopify", icon: "🛍️" },
    { name: "WooCommerce", icon: "🛒" },
    { name: "OAuth 2.0", icon: "🔐" },
  ],
};

export const projects = [
  {
    id: 1,
    name: "React Amazon Clone",
    description:
      "Full-featured e-commerce platform built with React.js, featuring product catalog, shopping cart, user authentication, and payment integration. Implements modern UI/UX patterns with responsive design.",
    tech: ["React.js", "JavaScript", "CSS3", "HTML5"],
    github: "https://github.com/vnQ-coder/react-amazon-clone",
    demo: "https://react-amazon-clone.vercel.app",
    image: "/react-amazon.png",
  },
  {
    id: 2,
    name: "E-Commerce Frontend",
    description:
      "Modern e-commerce frontend application with React.js, featuring product browsing, filters, cart management, and checkout flow. Optimized for performance and user experience.",
    tech: ["React.js", "JavaScript", "Redux", "Material-UI"],
    github: "https://github.com/vnQ-coder/ecommerce-fe",
    demo: "https://ecommerce-fe.vercel.app",
    image: "/ecommerce-fe.png",
  },
  {
    id: 3,
    name: "E-Commerce Backend",
    description:
      "RESTful API backend for e-commerce platform built with Node.js and TypeScript. Features product management, user authentication, order processing, and payment integration.",
    tech: ["Node.js", "TypeScript", "Express.js", "MongoDB", "JWT"],
    github: "https://github.com/vnQ-coder/ecommere-bk",
    demo: "https://ecommerce-api.vercel.app",
    image: "/ecommerce-bk.png",
  },
  {
    id: 4,
    name: "Vedi Backend",
    description:
      "Microservices backend architecture built with NestJS and TypeScript. Features module-based structure, dependency injection, and scalable API design for video streaming platform.",
    tech: ["NestJS", "TypeScript", "PostgreSQL", "Redis", "WebSockets"],
    github: "https://github.com/vnQ-coder/vedi-bk",
    demo: "https://vedi-api.vercel.app",
    image: "/vedi-bk.png",
  },
  {
    id: 5,
    name: "Next.js Auth",
    description:
      "Secure authentication system for Next.js applications with multiple provider support. Includes JWT tokens, session management, and protected routes with role-based access control.",
    tech: ["Next.js", "TypeScript", "Prisma", "NextAuth.js", "OAuth"],
    github: "https://github.com/vnQ-coder/next-auth",
    demo: "https://next-auth-demo.vercel.app",
    image: "/next-auth.png",
  },
  {
    id: 6,
    name: "React Typeahead",
    description:
      "Advanced autocomplete component for React with Bootstrap styling. Features fuzzy search, keyboard navigation, and customizable styling options for enhanced UX.",
    tech: ["React.js", "TypeScript", "Bootstrap", "JavaScript"],
    github: "https://github.com/vnQ-coder/react-bootstrap-typeahead",
    demo: "https://typeahead-demo.vercel.app",
    image: "/typeahead.png",
  },
];

export const experience = [
  {
    id: 1,
    company: "ShuttlePro",
    role: "Senior Software Engineer",
    duration: "May 2021 - Present",
    location: "Lahore, Pakistan",
    achievements: [
      "Architected backend microservices improving system throughput by 40% and response times by 35%",
      "Built multi-tenant CRM & OMS platforms achieving 99.9% uptime for 10,000+ active users",
      "Deployed containerized workloads on AWS EKS, optimizing auto-scaling and cutting costs by 30%",
      "Directed CI/CD pipeline automation and mentored 5 developers, improving delivery speed by 50%",
    ],
  },
  {
    id: 2,
    company: "Kinectro",
    role: "Senior Software Engineer",
    duration: "May 2021 - Present",
    location: "Lahore, Pakistan",
    achievements: [
      "Built crypto-fiat exchange processing $5M+ monthly transactions with Monoova and Fireblocks",
      "Developed WooCommerce plugin for crypto BNPL across 100+ merchants with PCI compliance",
      "Applied KYC/AML automation, reducing onboarding time by 40% and improving user retention",
      "Collaborated with DevOps to deploy DeFi exchange systems using AWS ECS/ECR",
    ],
  },
  {
    id: 3,
    company: "CQ Technologies",
    role: "Software Engineer",
    duration: "Oct 2020 - May 2021",
    location: "Remote, Lahore",
    achievements: [
      "Improved full-stack applications using React.js, Node.js, and MongoDB, serving 5,000+ concurrent users",
      "Designed reusable UI components cutting development time by 20%",
      "Fine-tuned backend APIs and database queries, enhancing response speed by 30%",
    ],
  },
];

export const pricingTiers = [
  {
    id: 1,
    name: "Free",
    price: "$0",
    period: "/month",
    description: "Perfect for getting started",
    features: [
      "5 projects",
      "Basic analytics",
      "Community support",
      "1GB storage",
      "Email support",
    ],
    popular: false,
  },
  {
    id: 2,
    name: "Pro",
    price: "$29",
    period: "/month",
    description: "Best for growing teams",
    features: [
      "Unlimited projects",
      "Advanced analytics",
      "Priority support",
      "50GB storage",
      "1-on-1 consultations",
      "API access",
    ],
    popular: true,
  },
  {
    id: 3,
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For large organizations",
    features: [
      "Unlimited everything",
      "White-label solution",
      "Dedicated support",
      "Custom integrations",
      "SLA guarantee",
      "On-premise deployment",
    ],
    popular: false,
  },
];

export const socialLinks = {
  github: "https://github.com/vnQ-coder",
  linkedin: "https://www.linkedin.com/in/rohailbutt29/",
  email: "rohailbutt1995@gmail.com",
};

export const achievements = [
  "Promoted to Team Lead within 2 years for exceptional delivery and technical leadership",
  "Awarded Employee of the Month & Quarter (2025) for consistent performance and innovation",
  "Delivered 3+ production-grade platforms used by 10,000+ active users globally",
  "Improved API response times by 45% through advanced caching and database tuning",
  "Reduced AWS infrastructure costs by 30% through optimized container orchestration",
];
