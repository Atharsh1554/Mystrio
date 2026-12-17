import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const baseUrl = 'https://mystrio.vercel.app';

const baseHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');

const escapeHtml = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const ROUTES = [
  {
    path: '/about',
    title: 'About MYSTRIO Technologies | Founders, Vision & Innovation',
    description:
      'Learn about MYSTRIO Technologies — founded by Atharsh S, Akash P, and Ajay KS across Trivandrum, Chennai, and Nagercoil, building BrokerHub, Groomer, FoodShare, and Remix.',
    keywords:
      'About MYSTRIO, MYSTRIO Technologies, Atharsh S Founder, Akash P Co-Founder, Ajay KS Co-Founder, Trivandrum, Chennai, Nagercoil',
    ogType: 'website',
    h1: 'About MYSTRIO Technologies',
    bodyText:
      'MYSTRIO Technologies is an emerging technology brand founded by Atharsh S, Akash P, and Ajay KS across Trivandrum, Chennai, and Nagercoil, building innovative digital platforms including BrokerHub, Groomer, FoodShare, and Remix.',
  },
  {
    path: '/team',
    title: 'Founders & Team | MYSTRIO Technologies',
    description:
      'Meet the founders and engineering team behind MYSTRIO Technologies — Founder Atharsh S, Co-Founders Akash P and Ajay KS, Design Lead Kishore D, and Software Developer Ashvanth R.',
    keywords:
      'MYSTRIO Founders, Atharsh S, Akash P, Ajay KS, Kishore D, Ashvanth R, MYSTRIO Team, MYSTRIO Technologies',
    ogType: 'website',
    h1: 'MYSTRIO Founders & Engineering Team',
    bodyText:
      'Founders: Atharsh S (Founder & Lead Systems Architect), Akash P (Co-Founder & UI/UX Architect), Ajay KS (Co-Founder & AI Growth Lead). Core Team: Kishore D (Head of Design & Strategic Planning) and Ashvanth R (Software Developer).',
  },
  {
    path: '/team/atharsh-s',
    title: 'Atharsh S — Founder & Lead Systems Architect | MYSTRIO Technologies',
    description:
      'Atharsh S is Founder & Lead Systems Architect at MYSTRIO Technologies focusing on Product Strategy & Systems Engineering across Groomer, BrokerHub, FoodShare, and Remix.',
    keywords: 'Atharsh S, Atharsh S MYSTRIO, MYSTRIO Founder, Lead Systems Architect, BrokerHub Partner',
    ogType: 'profile',
    h1: 'Atharsh S — Founder & Lead Systems Architect at MYSTRIO Technologies',
    bodyText:
      'Atharsh S spearheads technology architecture, product vision, and core engineering principles at MYSTRIO Technologies across Groomer, BrokerHub, FoodShare, and Remix.',
  },
  {
    path: '/team/akash-p',
    title: 'Akash P — Co-Founder & UI/UX Architect | MYSTRIO Technologies',
    description:
      'Akash P is Co-Founder & UI/UX Architect at MYSTRIO Technologies leading visual design systems, user experience architecture, and product operations.',
    keywords: 'Akash P, Akash P MYSTRIO, MYSTRIO Co-Founder, UI UX Architect',
    ogType: 'profile',
    h1: 'Akash P — Co-Founder & UI/UX Architect at MYSTRIO Technologies',
    bodyText:
      'Akash P leads visual design systems, user experience architecture, and product operations at MYSTRIO Technologies.',
  },
  {
    path: '/team/ajay-ks',
    title: 'Ajay KS — Co-Founder & AI Growth Lead | MYSTRIO Technologies',
    description:
      'Ajay KS is Co-Founder & AI Growth Lead at MYSTRIO Technologies focusing on AI architecture, product analytics, and growth integration.',
    keywords: 'Ajay KS, Ajay KS MYSTRIO, MYSTRIO Co-Founder, AI Growth Lead',
    ogType: 'profile',
    h1: 'Ajay KS — Co-Founder & AI Growth Lead at MYSTRIO Technologies',
    bodyText:
      'Ajay KS leads AI implementation strategies, product analytics, and customer growth integration at MYSTRIO Technologies.',
  },
  {
    path: '/team/kishore-d',
    title: 'Kishore D — Head of Design & Strategic Planning | MYSTRIO Technologies',
    description:
      'Kishore D directs spatial design research, wireframing workflows, and strategic product roadmap planning at MYSTRIO Technologies.',
    keywords: 'Kishore D, Kishore D MYSTRIO, Product Design, Strategic Planning',
    ogType: 'profile',
    h1: 'Kishore D — Head of Design & Strategic Planning at MYSTRIO Technologies',
    bodyText:
      'Kishore D directs spatial design concepts, product wireframing, and strategic workflow planning across MYSTRIO digital products.',
  },
  {
    path: '/team/ashvanth-r',
    title: 'Ashvanth R — Software Developer | MYSTRIO Technologies',
    description:
      'Ashvanth R is a Software Developer at MYSTRIO Technologies contributing to full-stack web application engineering across MYSTRIO platforms.',
    keywords: 'Ashvanth R, Ashvanth R MYSTRIO, Software Developer MYSTRIO Technologies',
    ogType: 'profile',
    h1: 'Ashvanth R — Software Developer at MYSTRIO Technologies',
    bodyText:
      'Ashvanth R is a Software Developer at MYSTRIO Technologies focused on building responsive, scalable full-stack web features across Groomer, BrokerHub, and MYSTRIO platforms.',
  },
  {
    path: '/products',
    title: 'MYSTRIO Projects & Products | BrokerHub, Groomer, FoodShare & Remix',
    description:
      'Explore MYSTRIO Technologies digital product portfolio — BrokerHub multi-seller e-commerce marketplace, Groomer AI booking, FoodShare waste-reduction network, and Remix streaming.',
    keywords: 'MYSTRIO Projects, MYSTRIO Products, BrokerHub, Hendrix BrokerHub, Groomer AI, FoodShare, Remix',
    ogType: 'website',
    h1: 'MYSTRIO Projects & Digital Product Ecosystem',
    bodyText:
      'Explore GROOMER (AI Grooming & Booking), BROKER HUB (Multi-Seller E-Commerce Marketplace in partnership — hendrixbrokerhub.in), FOODSHARE (Food Redistribution Network), and REMIX (Digital Streaming).',
  },
  {
    path: '/products/groomer',
    title: 'GROOMER by MYSTRIO | AI-Powered Grooming & Booking Platform',
    description:
      'GROOMER is an AI-powered grooming and salon booking platform by MYSTRIO Technologies combining computer vision hairstyle recommendations with real-time slot scheduling.',
    keywords: 'GROOMER, GROOMER MYSTRIO, AI Grooming Platform, Salon Booking App',
    ogType: 'website',
    h1: 'GROOMER — AI-Powered Grooming & Booking Platform by MYSTRIO',
    bodyText:
      'GROOMER pairs AI hairstyle recommendations with real-time salon discovery and appointment booking.',
  },
  {
    path: '/products/broker-hub',
    title: 'BROKER HUB by MYSTRIO | Multi-Seller E-Commerce Platform (In Partnership)',
    description:
      'BROKER HUB (hendrixbrokerhub.in) — officially launched December 15, 2026 by Founder Haveeshva A V in partnership with Atharsh S (MYSTRIO Technologies). Multi-seller e-commerce marketplace connecting sellers, customers, and delivery partners.',
    keywords: 'BrokerHub, Hendrix BrokerHub, Multi-Seller E-Commerce, Haveeshva A V, Atharsh S, MYSTRIO Technologies',
    ogType: 'website',
    h1: 'BROKER HUB — Multi-Seller E-Commerce Marketplace (In Partnership)',
    bodyText:
      'Officially launched on December 15, 2026 by Founder Haveeshva A V in partnership with Atharsh S (MYSTRIO Technologies). BrokerHub connects multiple independent sellers, customers, and delivery partners at https://www.hendrixbrokerhub.in.',
  },
  {
    path: '/products/foodshare',
    title: 'FOODSHARE by MYSTRIO | Food Redistribution & Social Impact Network',
    description:
      'FOODSHARE by MYSTRIO Technologies connects surplus food from restaurants, events, and individuals with local community networks to reduce food waste.',
    keywords: 'FOODSHARE, FOODSHARE MYSTRIO, Food Waste Reduction, Community Food Sharing',
    ogType: 'website',
    h1: 'FOODSHARE — Food Redistribution & Social Impact Network',
    bodyText:
      'FOODSHARE turns food surplus into community nourishment through instant surplus listings and real-time proximity alerts.',
  },
  {
    path: '/products/remix',
    title: 'REMIX by MYSTRIO | Digital Entertainment & Media Streaming Platform',
    description:
      'REMIX by MYSTRIO Technologies is a modern digital entertainment and adaptive media streaming platform.',
    keywords: 'REMIX, REMIX MYSTRIO, Digital Streaming Platform, Media Entertainment',
    ogType: 'website',
    h1: 'REMIX — Digital Entertainment & Media Streaming Platform',
    bodyText:
      'REMIX merges adaptive high-definition media playback with interactive audience engagement.',
  },
  {
    path: '/blog',
    title: 'MYSTRIO Blog & Insights | Technology, Launches & Engineering',
    description:
      'Read official launch announcements, engineering insights, and product spotlights from MYSTRIO Technologies — including the official BrokerHub launch, Groomer AI, and more.',
    keywords: 'MYSTRIO Blog, BrokerHub Launch, Groomer AI Article, MYSTRIO Engineering Insights',
    ogType: 'website',
    h1: 'MYSTRIO Blog, News & Engineering Insights',
    bodyText:
      'Official product launches and engineering articles from MYSTRIO Technologies including Introducing BrokerHub (Dec 15, 2026), Building GROOMER, Building BROKER HUB, Future of AI Products, and From Problem to Product.',
  },
  {
    path: '/blog/introducing-brokerhub-official-launch',
    title: 'Introducing BrokerHub: A New Way to Connect Buyers and Sellers Online | MYSTRIO Blog',
    description:
      'Officially launched on December 15, 2026 by Founder Haveeshva A V in partnership with Atharsh S (Mystrio Technologies) — a new multi-seller digital marketplace bringing customers, independent sellers, and delivery partners together.',
    keywords: 'BrokerHub Launch, Hendrix BrokerHub, Haveeshva A V, Atharsh S, Mystrio Technologies, E-Commerce Marketplace',
    ogType: 'article',
    publishedTime: '2026-12-15T00:00:00+05:30',
    h1: 'Introducing BrokerHub: A New Way to Connect Buyers and Sellers Online',
    bodyText:
      'Officially launched on December 15, 2026 by Founder Haveeshva A V in partnership with Atharsh S (Mystrio Technologies). BrokerHub is a multi-seller online marketplace connecting customers, independent sellers, and delivery partners at https://www.hendrixbrokerhub.in.',
  },
  {
    path: '/blog/building-groomer',
    title: 'Building GROOMER: How AI is Transforming Personal Grooming & Booking | MYSTRIO Blog',
    description:
      'An inside look into the design philosophy, computer vision experiments, and scheduling logic powering the GROOMER platform.',
    keywords: 'Building GROOMER, AI Grooming, Computer Vision, MYSTRIO Blog',
    ogType: 'article',
    publishedTime: '2026-09-10T00:00:00+05:30',
    h1: 'Building GROOMER: How AI is Transforming Personal Grooming & Booking',
    bodyText:
      'Published September 10, 2026 by MYSTRIO Product Team. Combining visual AI hairstyle recommendations with a real-time salon booking engine.',
  },
  {
    path: '/blog/building-broker-hub',
    title: 'Building BROKER HUB: Modernizing Complex Workflows for Digital Brokers | MYSTRIO Blog',
    description:
      'Exploring how structured deal pipelines, encrypted file exchanges, and real-time interaction channels simplify brokerage operations.',
    keywords: 'Building BROKER HUB, Digital Platform Architecture, MYSTRIO Blog',
    ogType: 'article',
    publishedTime: '2026-08-22T00:00:00+05:30',
    h1: 'Building BROKER HUB: Modernizing Complex Workflows for Digital Brokers',
    bodyText:
      'Published August 22, 2026 by MYSTRIO Tech Team. Exploring centralized pipelines, encrypted verification channels, and unified client messaging.',
  },
  {
    path: '/blog/future-of-ai-products',
    title: 'The Future of AI-Powered Products: Beyond the Hype to Practical Value | MYSTRIO Blog',
    description:
      'Why emerging technology brands must focus on solving tangible user problems rather than deploying AI for novelty.',
    keywords: 'Future of AI Products, Practical AI, MYSTRIO Insights',
    ogType: 'article',
    publishedTime: '2026-08-05T00:00:00+05:30',
    h1: 'The Future of AI-Powered Products: Beyond the Hype to Practical Value',
    bodyText:
      'Published August 5, 2026 by MYSTRIO Insights. Three principles for purposeful AI: invisible integration, deterministic reliability, and respect for user privacy.',
  },
  {
    path: '/blog/from-problem-to-product',
    title: 'From Problem to Product: The MYSTRIO 5-Stage Engineering Approach | MYSTRIO Blog',
    description:
      'A deep dive into our Discover, Understand, Design, Build, and Improve methodology for creating digital products.',
    keywords: 'MYSTRIO Engineering Process, 5-Stage Framework, Product Strategy',
    ogType: 'article',
    publishedTime: '2026-07-18T00:00:00+05:30',
    h1: 'From Problem to Product: The MYSTRIO 5-Stage Engineering Approach',
    bodyText:
      'Published July 18, 2026 by MYSTRIO Engineering. Our Discover, Understand, Design, Build, Improve methodology across Groomer, BrokerHub, FoodShare, and Remix.',
  },
  {
    path: '/careers',
    title: 'Careers at MYSTRIO Technologies | Engineering, AI & Design Roles',
    description:
      'Join MYSTRIO Technologies and build the future of digital products. Explore open roles in Full-Stack Engineering, AI/ML, UI/UX Design, and Product Growth.',
    keywords: 'MYSTRIO Careers, Software Engineer Jobs, AI Engineer, UI UX Designer',
    ogType: 'website',
    h1: 'Careers at MYSTRIO Technologies',
    bodyText:
      'Explore open roles in Full-Stack Software Engineering, AI/ML Engineering, UI/UX Product Design, and Product Growth at MYSTRIO Technologies.',
  },
  {
    path: '/contact',
    title: 'Contact MYSTRIO Technologies | Trivandrum, Chennai & Nagercoil',
    description:
      'Get in touch with MYSTRIO Technologies for partnerships, product demos, investment, or general enquiries at mystriotechnologies@gmail.com.',
    keywords: 'Contact MYSTRIO, mystriotechnologies@gmail.com, Trivandrum, Chennai, Nagercoil',
    ogType: 'website',
    h1: 'Contact MYSTRIO Technologies',
    bodyText:
      'Reach MYSTRIO Technologies at mystriotechnologies@gmail.com. Locations: Trivandrum, Keralam; Chennai, Tamil Nadu; Nagercoil, Tamil Nadu.',
  },
];

for (const route of ROUTES) {
  const canonicalUrl = `${baseUrl}${route.path}`;
  let html = baseHtml;

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(route.title)}</title>`);
  html = html.replace(
    /<meta name="description" content="[^"]*"\s*\/>/,
    `<meta name="description" content="${escapeHtml(route.description)}" />`
  );
  html = html.replace(
    /<meta name="keywords" content="[^"]*"\s*\/>/,
    `<meta name="keywords" content="${escapeHtml(route.keywords)}" />`
  );
  html = html.replace(
    /<link rel="canonical" href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta property="og:type" content="[^"]*"\s*\/>/,
    `<meta property="og:type" content="${route.ogType}" />`
  );
  html = html.replace(
    /<meta property="og:title" content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${escapeHtml(route.title)}" />`
  );
  html = html.replace(
    /<meta property="og:description" content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${escapeHtml(route.description)}" />`
  );
  html = html.replace(
    /<meta property="og:url" content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta name="twitter:title" content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${escapeHtml(route.title)}" />`
  );
  html = html.replace(
    /<meta name="twitter:description" content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${escapeHtml(route.description)}" />`
  );

  if (route.publishedTime) {
    html = html.replace(
      '</head>',
      `    <meta property="article:published_time" content="${route.publishedTime}" />\n  </head>`
    );
  }

  // Provide real crawlable semantic HTML inside <noscript> so crawlers see unique page text immediately
  const noscriptBlock = `    <noscript>
      <main style="max-width:860px;margin:40px auto;font-family:sans-serif;padding:0 20px;line-height:1.7;">
        <h1>${escapeHtml(route.h1)}</h1>
        <p>${escapeHtml(route.bodyText)}</p>
        <nav>
          <a href="/">Home</a> | <a href="/about">About</a> | <a href="/team">Team</a> | <a href="/products">Products</a> | <a href="/blog">Blog</a> | <a href="/careers">Careers</a> | <a href="/contact">Contact</a>
        </nav>
      </main>
    </noscript>`;

  html = html.replace('<div id="root"></div>', `<div id="root"></div>\n${noscriptBlock}`);

  const cleanRel = route.path.replace(/^\//, '');
  const outFile = path.join(distDir, `${cleanRel}.html`);
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, html, 'utf-8');
}

console.log(`Generated static SEO HTML for ${ROUTES.length} routes in dist/`);
