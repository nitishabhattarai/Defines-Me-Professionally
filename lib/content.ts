// All portfolio text lives here. Edit this file to update the site.

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://nitishabhattarai.com.np";

export const profile = {
  name: "Nitisha Bhattarai",
  title: "Senior Software Engineer",
  location: "Kathmandu, Nepal",
  email: "nitishaabhattarai@gmail.com",
  linkedin: "https://www.linkedin.com/in/nitisha-bhattarai-45ab2619a/",
  tagline:
    "I'm Nitisha, a senior frontend engineer and team lead in Kathmandu. I also partner with clients as a freelancer, from first sketch to launch.",
  about: [
    "I'm a software engineer who enjoys turning complex problems into clear, scalable products. My path started in firmware and IoT, moved through full product frontends, and now includes leading a frontend team.",
    "I'm currently pursuing a Master's in Information Technology, with research interests in Artificial Intelligence, Machine Learning, Data Science, Software Engineering and Human-Centered Computing.",
  ],
};

export const seo = {
  title: `${profile.name} | Senior Frontend Engineer & Freelance Web Developer`,
  description:
    "Nitisha Bhattarai is a Senior Frontend Engineer and freelance web developer in Kathmandu, Nepal, building fast, responsive websites and apps with Next.js, React, Angular and TypeScript.",
  keywords: [
    "Nitisha Bhattarai",
    "freelance web developer Nepal",
    "freelance frontend developer Kathmandu",
    "Senior Frontend Engineer",
    "Next.js developer",
    "React developer",
    "Angular developer",
    "TypeScript",
    "portfolio",
  ],
};

export const navLinks = [
  { id: "about", label: "About" },
  { id: "services", label: "Freelance" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export const stats = [
  { value: "7+", label: "Years of experience" },
  { value: "10+", label: "Projects delivered" },
  { value: "7", label: "Certifications" },
];

export const services = [
  {
    icon: "✺",
    title: "Idea shaping",
    text: "I help you shape a business idea through tech: clarifying the problem, deciding what to build first and planning the path to launch.",
  },
  {
    icon: "◧",
    title: "Websites & landing pages",
    text: "Responsive, pixel-perfect, SEO-friendly sites built with Next.js and Tailwind CSS.",
  },
  {
    icon: "▦",
    title: "Web applications",
    text: "Dashboards, ERP modules, marketplaces and admin portals with React or Angular.",
  },
  {
    icon: "✦",
    title: "Design to code",
    text: "Figma designs turned into accessible, reusable and consistent components.",
  },
  {
    icon: "⇄",
    title: "Integrations",
    text: "REST APIs, payment gateways such as eSewa, authentication and real-time chat.",
  },
  {
    icon: "◎",
    title: "Performance & code health",
    text: "Faster pages, smoother large tables and charts, migrations and code reviews.",
  },
];

export const experience = [
  {
    role: "Senior Frontend Engineer (Team Lead)",
    company: "Vidhypro Crafts Pvt. Ltd. (F1Soft Group)",
    period: "Apr 2024 – Present",
    place: "Lalitpur",
    points: [
      "Lead and mentor a frontend team, delegating work and delivering milestones on time.",
      "Architect scalable Next.js frontends with a focus on SSR and SSG.",
      "Drive decisions on frameworks, libraries and patterns, including micro-frontends and CI.",
      "Run in-depth code reviews and track quality with SonarQube.",
      "Partner with product, design and backend teams to meet business goals.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Asterdio Inc. Pvt. Ltd.",
    period: "Jan 2021 – Nov 2023",
    place: "Lalitpur",
    points: [
      "Built interfaces with React, TypeScript, Redux, Angular and RxJS on RESTful APIs.",
      "Worked with PHP and Socket.io for real-time and legacy system features.",
      "Served as Intern Lead, mentoring junior developers and interns.",
      "Ran client demos, gathered feedback, and tested releases for stability.",
    ],
  },
  {
    role: "Chief Technology Officer",
    company: "Avartan Technology",
    period: "Jun 2020 – Jan 2021",
    place: "Kathmandu",
    points: [
      "Led technical direction, planning and estimation for hardware-software solutions.",
      "Took IoT products end to end with Arduino, ESP32, NodeMCU and Ali-IoT.",
    ],
  },
  {
    role: "Front-end / Firmware Developer",
    company: "Avartan Technology",
    period: "Jul 2019 – Jun 2020",
    place: "Kathmandu",
    points: [
      "Designed firmware architectures for embedded systems.",
      "Wrote efficient C/C++ for microcontrollers, optimizing speed, memory and power.",
    ],
  },
];

export const projects = [
  {
    name: "Lenden",
    category: "Fintech",
    text: "Guided end-to-end development of a credit management app integrated into eSewa, Nepal's leading digital wallet.",
    tags: ["Leadership", "eSewa", "Credit"],
    featured: true,
  },
  {
    name: "Providhy",
    category: "Enterprise ERP",
    text: "Accessible UIs for Inventory, Sales, Purchase, Accounting and CMS modules, plus cross-platform single sign-on.",
    tags: ["Next.js", "Ant Design", "Tailwind CSS", "SSO"],
    featured: true,
  },
  {
    name: "Qobrix",
    category: "Real estate SaaS",
    text: "Search filters, social sharing and improvements across CRM, Client and Landlord portals.",
    tags: ["Angular", "RxJS", "Tailwind CSS", "Zapier"],
  },
  {
    name: "Qoetix",
    category: "Website builder",
    text: "Responsive, pixel-perfect theme templates for a bulk website and landing page creator.",
    tags: ["HTML5", "jQuery", "Tailwind CSS", "PHP"],
  },
  {
    name: "Restrob",
    category: "Restaurant vendor app",
    text: "Restaurant onboarding, menus, booking management and booking analytics.",
    tags: ["React", "Redux Thunk", "TypeScript", "Sass"],
  },
  {
    name: "Tulikaa",
    category: "Art marketplace",
    text: "Artwork uploads, likes and comments, e-commerce and real-time chat.",
    tags: ["React", "Redux", "Socket.io", "Sass"],
  },
  {
    name: "Basobaas Nepal",
    category: "Real estate",
    text: "Responsive development and migration from class to functional components.",
    tags: ["React", "TypeScript", "Ant Design", "Redux"],
  },
  {
    name: "Ideas Kitab",
    category: "Payments",
    text: "Core features including payment gateway integration such as eSewa.",
    tags: ["React", "Redux", "Formik", "TypeScript"],
  },
  {
    name: "Wall-G (Urban Bagaincha)",
    category: "IoT",
    text: "Led the web app for real-time monitoring and control of aeroponics farms.",
    tags: ["React", "ESP-IDF", "Ali Cloud"],
  },
  {
    name: "Agro Monitoring & Controlling",
    category: "Final year project",
    text: "IoT system with web and mobile apps to monitor indoor and greenhouse farms.",
    tags: ["IoT", "Web", "Mobile"],
  },
];

export const otherProjects = [
  "College Vehicle Tracking System",
  "Smart Irrigation",
  "RFID Attendance System",
];

export const skills = [
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Angular",
  "Redux",
  "RxJS",
  "Tailwind CSS",
  "Ant Design",
  "Sass",
  "REST APIs",
  "Socket.io",
  "Firebase",
  "Web Components",
  "Micro-frontends",
  "SonarQube",
];

export const strengths = [
  "Problem solving",
  "Adaptability",
  "Agile",
  "Mentoring & coaching",
];

export const education = [
  {
    degree: "Master's in Information Technology (MIT)",
    school: "Himalayan College of Management",
    period: "Sep 2026 – Present",
  },
  {
    degree: "BSc (Hons.) Computing, First Class Honors",
    school: "Itahari International College (London Metropolitan University)",
    period: "Feb 2018 – Mar 2021",
  },
];

export const certifications = [
  { name: "Machine Learning with Python: Linear Models to Deep Learning", by: "edX", year: 2023 },
  { name: "Probability: The Science of Uncertainty and Data", by: "edX", year: 2022 },
  { name: "Oracle Database 12c: Advanced SQL", by: "LinkedIn", year: 2020 },
  { name: "Succeeding in Web Development: Full Stack and Front End", by: "LinkedIn", year: 2020 },
  { name: "Advanced SQL for Query Tuning and Performance Optimization", by: "LinkedIn", year: 2020 },
  { name: "Advanced SQL for Data Scientists", by: "LinkedIn", year: 2020 },
  { name: "Introduction to Data Science in Python", by: "Coursera", year: 2020 },
];

export const achievements = [
  "Speaker and presenter at IT Talk Series, Alumni Talk Series and Industrial Fair.",
  "Mentor at the Codefest 2022 finale.",
];
