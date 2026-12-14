import founderAtharshImg from '../assets/founder_atharsh.jpg';
import founderAkashImg from '../assets/founder_akash.jpg';
import founderAjayImg from '../assets/founder_ajay.jpg';
import teamKishoreImg from '../assets/team_kishore.jpg';
import teamAshvanthImg from '../assets/team_ashvanth.jpg';

export const TEAM_MEMBERS = [
  {
    id: 'atharsh-s',
    isFounder: true,
    name: 'Atharsh S',
    role: 'Founder',
    roleTag: 'FOUNDER',
    title: 'Founder & Lead Systems Architect',
    focus: 'Product Strategy & Systems Engineering',
    image: founderAtharshImg,
    bio: 'Technical visionary pushing the frontiers of systems engineering and high-availability design templates across our multiple digital platforms.',
    about: 'Atharsh S spearheads the technology architecture, product vision, and core engineering principles at Mystrio. With deep expertise in full-stack architecture, high-availability microservices, and performance optimization, he sets the technical standard across Mystrio platforms including Groomer, Broker Hub, FoodShare, and Remix.',
    responsibilities: [
      'Architecting core system infrastructure and scalable backend services',
      'Guiding multi-platform product roadmaps and technology strategies',
      'Implementing high-availability design templates and zero-downtime patterns',
      'Mentoring engineering teams in first-principles software architecture'
    ],
    skills: ['Systems Engineering', 'React & Node.js', 'Distributed Systems', 'Cloud Architecture', 'Product Strategy', 'Security & Scalability'],
    contributions: [
      { name: 'Groomer', role: 'Lead Architect', desc: 'Engineered AI grooming scheduler & real-time booking engine' },
      { name: 'Broker Hub', role: 'System Designer', desc: 'Designed high-concurrency property & broker transaction engine' },
      { name: 'FoodShare', role: 'Core Lead', desc: 'Built real-time geolocation matching and distribution algorithms' },
      { name: 'Remix', role: 'Tech Visionary', desc: 'Architected content manipulation & media processing pipeline' }
    ],
    contact: {
      email: 'atharsh@mystrio.com',
      github: 'https://github.com/Atharsh1554',
      linkedin: 'https://www.linkedin.com/in/atharsh-s-20462a282?utm_source=share_via&utm_content=profile&utm_medium=member_android'
    }
  },
  {
    id: 'akash-p',
    isFounder: true,
    name: 'Akash P',
    role: 'Co-Founder',
    roleTag: 'CO-FOUNDER',
    title: 'Co-Founder & UI/UX Architect',
    focus: 'UI/UX Architecture & Product Operations',
    image: founderAkashImg,
    bio: 'Focuses on user-interface architectures and human-centric systems, ensuring beautiful spatial design registers exist in our ecosystem products.',
    about: 'Akash P leads visual design systems, user experience architecture, and product operations at Mystrio. He believes that complex technology should always be hidden behind elegant, effortless, and intuitive user interfaces.',
    responsibilities: [
      'Designing spatial component libraries and cohesive UI design tokens',
      'Conducting user journey analysis and human-centric usability testing',
      'Overseeing product design consistency across Web, Mobile, and Desktop apps',
      'Streamlining product design-to-engineering handoff workflows'
    ],
    skills: ['UI/UX Design', 'Design Systems', 'Micro-Animations', 'Human-Centric Design', 'Frontend Architecture', 'Spatial Design'],
    contributions: [
      { name: 'Groomer', role: 'UI Lead', desc: 'Crafted sleek dark-mode appointment interface & spatial booking view' },
      { name: 'Broker Hub', role: 'UX Architect', desc: 'Simplified complex commercial filter dashboard into clean modular cards' },
      { name: 'FoodShare', role: 'Design Lead', desc: 'Designed intuitive peer-to-peer claim screens & neighborhood feeds' },
      { name: 'Remix', role: 'Interface Designer', desc: 'Created liquid gesture controls & studio layout interface' }
    ],
    contact: {
      email: 'akash@mystrio.com',
      github: 'https://github.com/mystrio',
      linkedin: 'https://linkedin.com/in/akash-p'
    }
  },
  {
    id: 'ajay-ks',
    isFounder: true,
    name: 'Ajay KS',
    role: 'Co-Founder',
    roleTag: 'CO-FOUNDER',
    title: 'Co-Founder & AI Growth Lead',
    focus: 'AI Architecture & Growth Integration',
    image: founderAjayImg,
    bio: 'A master of product-market integration and growth strategies, translating complex client business matrices into streamlined customer pathways.',
    about: 'Ajay KS leads AI implementation strategies, product analytics, and customer growth integration at Mystrio. By uniting data science with market positioning, he drives adoption loops and ensures products solve acute real-world friction points.',
    responsibilities: [
      'Integrating machine learning models into practical product features',
      'Analyzing user behavior analytics to optimize conversion and retention',
      'Formulating go-to-market strategies for ecosystem apps',
      'Establishing strategic partnerships with commercial and enterprise clients'
    ],
    skills: ['AI Architecture', 'Growth Hacking', 'Market Analytics', 'User Acquisition', 'Data Pipelines', 'Product Operations'],
    contributions: [
      { name: 'Groomer', role: 'AI Integration Lead', desc: 'Implemented predictive style recommendation & AI scheduling assistant' },
      { name: 'Broker Hub', role: 'Growth Strategist', desc: 'Drove agency adoption campaigns & lead scoring analytics' },
      { name: 'FoodShare', role: 'Ecosystem Lead', desc: 'Formulated community engagement loops & food waste reduction metrics' },
      { name: 'Remix', role: 'Growth Lead', desc: 'Pioneered viral user sharing mechanisms & creator monetization paths' }
    ],
    contact: {
      email: 'ajay@mystrio.com',
      github: 'https://github.com/mystrio',
      linkedin: 'https://linkedin.com/in/ajay-ks'
    }
  },
  {
    id: 'kishore-d',
    isFounder: false,
    name: 'Kishore D',
    role: 'Designing & Planning',
    roleTag: 'DESIGNING & PLANNING',
    title: 'Head of Design & Strategic Planning',
    focus: 'UI/UX Design & Strategic Product Planning',
    image: teamKishoreImg,
    bio: 'Leads spatial design concepts, product wireframing, and strategic workflow planning across Mystrio digital products.',
    about: 'Kishore D directs spatial design research, wireframing workflows, and strategic product roadmap planning at Mystrio. His holistic approach ensures every product feature is thoughtfully planned from initial napkin sketch to pixel-perfect delivery.',
    responsibilities: [
      'Creating interactive wireframes and prototype blueprints',
      'Mapping comprehensive feature requirements & sprint planning',
      'Crafting visual branding, illustrations, and media assets',
      'Aligning product design goals with long-term engineering milestones'
    ],
    skills: ['Strategic Planning', 'Figma & Wireframing', 'Visual Design', 'Workflow Mapping', 'Brand Aesthetics', 'Product Design'],
    contributions: [
      { name: 'Groomer', role: 'Lead Planner', desc: 'Mapped end-to-end salon scheduling wireframes & customer booking flow' },
      { name: 'Broker Hub', role: 'Spatial Designer', desc: 'Planned multi-tier property grid views & interactive location maps' },
      { name: 'FoodShare', role: 'UX Planner', desc: 'Architected claim verification flows & zero-waste food listing guides' },
      { name: 'Remix', role: 'Creative Director', desc: 'Created dark neon aesthetic UI themes & asset production blueprints' }
    ],
    contact: {
      email: 'kishore@mystrio.com',
      github: 'https://github.com/mystrio',
      linkedin: 'https://www.linkedin.com/in/kishore-dhanasangu?utm_source=share_via&utm_content=profile&utm_medium=member_android'
    }
  },
  {
    id: 'ashvanth-r',
    isFounder: false,
    name: 'Ashvanth R',
    role: 'Software Developer',
    roleTag: 'SOFTWARE DEVELOPER',
    title: 'Software Developer',
    focus: 'Full-Stack Software Development',
    image: teamAshvanthImg,
    bio: 'Software Developer contributing to modern web application engineering, feature implementation, and scalable backend services across MYSTRIO platforms.',
    about: 'Ashvanth R is a Software Developer at MYSTRIO focused on building clean, responsive, and reliable software features across the company’s product ecosystem. He collaborates closely with the engineering and design teams to ship production-ready solutions.',
    responsibilities: [
      'Developing and maintaining responsive full-stack web features',
      'Collaborating on API integrations and application performance optimization',
      'Writing clean, maintainable, and testable production code',
      'Supporting continuous releases across MYSTRIO digital platforms'
    ],
    skills: ['JavaScript & React', 'Full-Stack Development', 'REST APIs', 'Problem Solving', 'Git & CI/CD', 'Web Engineering'],
    contributions: [
      { name: 'MYSTRIO Ecosystem', role: 'Software Developer', desc: 'Building scalable frontend and backend features across active platforms' },
      { name: 'Groomer', role: 'Engineering Contributor', desc: 'Supporting feature development and booking workflow enhancements' },
      { name: 'Broker Hub', role: 'Engineering Contributor', desc: 'Contributing to marketplace UI and e-commerce workflow modules' }
    ],
    contact: {
      email: 'mystriotechnologies@gmail.com',
      github: 'https://github.com/Atharsh1554/Mystrio'
    }
  }
];

export const FOUNDING_MEMBERS = TEAM_MEMBERS.filter((m) => m.isFounder);
export const CORE_TEAM_MEMBERS = TEAM_MEMBERS.filter((m) => !m.isFounder);

export const getTeamMemberById = (id) => {
  return TEAM_MEMBERS.find((m) => m.id === id);
};
