import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Play,
  X,
  Search,
  Users,
  Palette,
  Code2,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { ProductModal } from '../components/ProductModal';
import { submitMystrioForm, buildWhatsAppLink } from '../utils/submitForm';
import { TEAM_MEMBERS } from '../data/teamData';
import { BLOG_POSTS } from '../data/blogData';

import heroImg from '../assets/hero.png';
import heroMystrioImg from '../assets/hero_mystrio.jpg';
import heroGroomerImg from '../assets/hero_groomer.jpg';
import heroBrokerhubImg from '../assets/hero_brokerhub.jpg';
import partnerGroomerLogo from '../assets/partner_groomer.png';
import partnerBrokerhubLogo from '../assets/partner_brokerhub.png';
import partnerFoodshareLogo from '../assets/partner_foodshare.png';
import partnerXtharuLogo from '../assets/partner_xtharu.png';
import partnerMishranLogo from '../assets/partner_mishran.png';
import groomerImg from '../assets/groomer_preview.jpg';
import brokerhubImg from '../assets/brokerhub_preview.jpg';
import foodshareImg from '../assets/foodshare_preview.jpg';
import remixImg from '../assets/remix_preview.jpg';
import missionImg from '../assets/mission_team.jpg';

const HOME_JSON_LD = [
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'MYSTRIO',
    url: 'https://mystrio.vercel.app/',
    logo: 'https://mystrio.vercel.app/logo_full.png',
    description:
      'MYSTRIO is an emerging technology brand focused on building innovative digital solutions using AI, software and modern technology.',
    foundingDate: '2024',
    founders: [
      { '@type': 'Person', name: 'Atharsh S' },
      { '@type': 'Person', name: 'Akash P' },
      { '@type': 'Person', name: 'Ajay KS' },
      { '@type': 'Person', name: 'Kishore D' },
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      email: 'mystriotechnologies@gmail.com',
      contactType: 'general',
    },
  },
];

/* ── Scroll Reveal Wrapper (WOW.js equivalent via Framer Motion) ─────────── */
const Reveal = ({ children, delay = 0, y = 28 }) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

/* ── Odometer Rolling Counter ────────────────────────────────────────────── */
const OdometerNumber = ({ target, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1200;
          const start = performance.now();
          const tick = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * target));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
};

export const Home = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 24, restDelta: 0.001 });
  const [activeSlide, setActiveSlide] = useState(0);
  const [slideDir, setSlideDir] = useState(1);
  const [heroPaused, setHeroPaused] = useState(false);
  const [carouselIdx, setCarouselIdx] = useState(0);
  const [carouselPaused, setCarouselPaused] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [videoOpen, setVideoOpen] = useState(false);

  // Request Form State (Section 09)
  const [reqForm, setReqForm] = useState({
    firstName: '',
    lastName: '',
    country: 'India',
    city: '',
    email: '',
    purpose: 'Product Partnership',
    interests: {
      demo: true,
      partnership: false,
      custom: false,
    },
  });
  const [reqStatus, setReqStatus] = useState('idle');
  const [reqMessage, setReqMessage] = useState('');

  const heroSlides = [
    {
      eyebrow: 'innovation',
      title: 'mystrio tech',
      desc: 'Building intelligent digital platforms using AI, modern software engineering, and human-centric spatial design.',
      image: heroMystrioImg,
      ctaText: 'Discover More',
      ctaLink: '/products',
      tabTop: 'HOW WE BUILD',
      tabMain: 'AI PLATFORMS',
    },
    {
      eyebrow: 'ecosystem',
      title: 'groomer',
      desc: 'GROOMER pairs computer-vision style exploration with real-time salon discovery and frictionless scheduling.',
      image: heroGroomerImg,
      ctaText: 'Explore Groomer',
      ctaLink: '/products/groomer',
      tabTop: 'AI GROOMING',
      tabMain: 'GROOMER',
    },
    {
      eyebrow: 'in partnership',
      title: 'broker hub',
      desc: 'An e-commerce platform built in partnership that connects multiple sellers to multiple customers with seamless commerce and transparency.',
      image: heroBrokerhubImg,
      ctaText: 'Explore Broker Hub',
      ctaLink: '/products/broker-hub',
      tabTop: 'E-COMMERCE PARTNERSHIP',
      tabMain: 'BROKER HUB',
    },
  ];

  const goToSlide = (nextIndex) => {
    const total = heroSlides.length;
    const normalized = ((nextIndex % total) + total) % total;
    setSlideDir(normalized >= activeSlide ? 1 : -1);
    setActiveSlide(normalized);
  };

  // Auto-advance Hero slider every 5.2s (pauses on hover)
  useEffect(() => {
    if (heroPaused) return;
    const timer = setInterval(() => {
      setSlideDir(1);
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [heroSlides.length, heroPaused]);

  // Auto-advance Projects carousel every 3.6s (pauses on hover)
  useEffect(() => {
    if (carouselPaused) return;
    const timer = setInterval(() => {
      setCarouselIdx((prev) => (prev + 1) % 4);
    }, 3600);
    return () => clearInterval(timer);
  }, [carouselPaused]);

  const productsData = [
    {
      id: 'groomer',
      title: 'GROOMER',
      category: 'AI Grooming & Booking',
      status: 'LIVE',
      image: groomerImg,
      path: '/products/groomer',
      liveUrl: 'https://groomer-app-steel.vercel.app/',
      description:
        'AI-powered grooming & booking platform. Smart scheduling, personalized styling recommendations, and seamless calendar integrations.',
      fullDescription:
        'Groomer revolutionizes personal care booking by pairing advanced computer vision style recommendations with an automated scheduling calendar engine for salons, barbers, and clients worldwide.',
      features: [
        'AI Barber & Style Recommendations',
        'Automated Real-time Calendar Sync',
        'Verified Salon Discovery',
        'Smart Appointment Reminders',
      ],
    },
    {
      id: 'broker-hub',
      title: 'BROKER HUB',
      category: 'Multi-Vendor E-Commerce (Partnership)',
      status: 'LIVE',
      image: brokerhubImg,
      path: '/products/broker-hub',
      liveUrl: 'https://www.hendrixbrokerhub.in/',
      description:
        'A partnership e-commerce platform connecting multiple sellers to multiple customers with unified storefronts, transparent ordering, and seamless commerce.',
      fullDescription:
        'Built in partnership under the MYSTRIO ecosystem, Broker Hub is a multi-seller e-commerce platform that connects multiple sellers directly with multiple customers — streamlining product discovery, order tracking, and trusted transactions.',
      features: [
        'Multi-Seller Marketplace Engine',
        'Seamless Customer Discovery & Orders',
        'Direct Seller-Customer Transparency',
        'Real-Time Analytics & Inventory',
      ],
    },
    {
      id: 'foodshare',
      title: 'FOODSHARE',
      category: 'Community Waste Reduction',
      status: 'LIVE',
      image: foodshareImg,
      path: '/products/foodshare',
      liveUrl: 'https://food-donation-app-ten.vercel.app/',
      description:
        'Reducing food waste through peer-to-peer community sharing. Share surplus meals, connect with local networks, and drive sustainability.',
      fullDescription:
        'FoodShare provides a hyper-local peer-to-peer sharing ecosystem where individuals, restaurants, and events distribute surplus edible food directly to nearby community networks.',
      features: [
        'Instant Surplus Listing',
        'Real-Time Proximity Alerts',
        'Live Sustainability Impact Counter',
        'Community Trust Verification',
      ],
    },
    {
      id: 'remix',
      title: 'REMIX',
      category: 'Digital Media Streaming',
      status: 'IN DEVELOPMENT',
      image: remixImg,
      path: '/products/remix',
      liveUrl: null,
      description:
        'Next-generation digital streaming platform focused on adaptive playback, curated feeds, and interactive entertainment experiences.',
      fullDescription:
        'REMIX reimagines digital content streaming by merging fluid adaptive media playback with interactive audience engagement and multi-device responsiveness.',
      features: [
        'Adaptive Media Playback',
        'Curated Content Streams',
        'Interactive Viewer Engagement',
        'Multi-Device Optimization',
      ],
    },
  ];

  const flipFeatures = [
    {
      num: '01',
      title: 'discover',
      icon: Search,
      desc: 'Identify real-world bottlenecks and everyday friction points across consumer and enterprise workflows.',
    },
    {
      num: '02',
      title: 'understand',
      icon: Users,
      desc: 'Research user behavior patterns, market gaps, and operational constraints before writing a single line of code.',
    },
    {
      num: '03',
      title: 'design',
      icon: Palette,
      desc: 'Craft minimal, human-centric interfaces and scalable system architectures built for effortless clarity.',
    },
    {
      num: '04',
      title: 'build',
      icon: Code2,
      desc: 'Engineer high-availability full-stack platforms powered by React, AI models, and resilient cloud pipelines.',
    },
    {
      num: '05',
      title: 'improve',
      icon: RefreshCw,
      desc: 'Continuously refine every platform using live telemetry, user feedback, and rapid release iterations.',
    },
  ];

  const projectSlides = [
    ...productsData,
    {
      id: 'ai-engine',
      title: 'MYSTRIO AI CORE',
      category: 'Computer Vision & ML',
      status: 'LIVE',
      image: heroImg,
      path: '/products',
    },
    {
      id: 'design-sys',
      title: 'SPATIAL UI LABS',
      category: 'Design Architecture',
      status: 'LIVE',
      image: missionImg,
      path: '/about',
    },
  ];

  const maxCarouselIndex = projectSlides.length - 3;

  const handleNextProject = () => {
    setCarouselIdx((prev) => (prev >= maxCarouselIndex ? 0 : prev + 1));
  };

  const handlePrevProject = () => {
    setCarouselIdx((prev) => (prev <= 0 ? maxCarouselIndex : prev - 1));
  };

  const testimonials = [
    {
      quote:
        'Technology should remove friction from everyday routines. Across GROOMER, BROKER HUB, and FOODSHARE, we engineer software that respects both human time and craftsmanship.',
      author: 'Atharsh S',
      role: 'Founder & Lead Systems Architect — MYSTRIO',
      avatar: TEAM_MEMBERS[0].image,
    },
    {
      quote:
        'Complex engineering should always be hidden behind effortless, intuitive interfaces. Every product in our ecosystem is designed from first principles for clarity and speed.',
      author: 'Akash P',
      role: 'Co-Founder & UI/UX Architect — MYSTRIO',
      avatar: TEAM_MEMBERS[1].image,
    },
    {
      quote:
        'Practical AI is about tangible value — turning surplus into nourishment with FoodShare and structuring complex deals with Broker Hub so real communities benefit every day.',
      author: 'Ajay KS',
      role: 'Co-Founder & AI Growth Lead — MYSTRIO',
      avatar: TEAM_MEMBERS[2].image,
    },
  ];

  const handleRequestSubmit = async (e) => {
    e.preventDefault();
    if (!reqForm.firstName || !reqForm.email) {
      setReqStatus('error');
      setReqMessage('Please enter your name and email address.');
      return;
    }

    setReqStatus('loading');
    setReqMessage('');

    const selectedInterests = Object.entries(reqForm.interests)
      .filter(([, checked]) => checked)
      .map(([k]) => k)
      .join(', ');

    const result = await submitMystrioForm({
      subject: `MYSTRIO Request Form: ${reqForm.purpose} - ${reqForm.firstName} ${reqForm.lastName}`,
      replyTo: reqForm.email,
      fields: {
        Name: `${reqForm.firstName} ${reqForm.lastName}`.trim(),
        Email: reqForm.email,
        Country: reqForm.country,
        City: reqForm.city || 'N/A',
        Purpose: reqForm.purpose,
        Interests: selectedInterests || 'General',
      },
    });

    if (result.ok) {
      setReqStatus('success');
      setReqMessage('Thank you! Your request has been sent to mystriotechnologies@gmail.com.');
      setReqForm({
        firstName: '',
        lastName: '',
        country: 'India',
        city: '',
        email: '',
        purpose: 'Product Partnership',
        interests: { demo: true, partnership: false, custom: false },
      });
    } else {
      setReqStatus('error');
      setReqMessage(result.message);
    }
  };

  return (
    <>
      <motion.div className="uon-scroll-progress" style={{ scaleX }} aria-hidden="true" />
      <SEOHead
        title="MYSTRIO Technologies | AI, Software & Digital Innovation"
        description="MYSTRIO Technologies builds innovative digital platforms including BrokerHub, Groomer, FoodShare, and Remix. Founded by Atharsh S, Akash P, and Ajay KS across Trivandrum, Chennai, and Nagercoil."
        keywords="MYSTRIO, MYSTRIO Technologies, BrokerHub, Hendrix BrokerHub, Groomer AI, FoodShare, Remix, Atharsh S, Akash P, Ajay KS, Trivandrum, Chennai, Nagercoil"
        canonical="/"
        jsonLd={HOME_JSON_LD}
      />

      {/* ── HERO PARALLAX SLIDER ──────────────────────────────────────────── */}
      <section
        className="uon-hero"
        onMouseEnter={() => setHeroPaused(true)}
        onMouseLeave={() => setHeroPaused(false)}
      >
        <AnimatePresence initial={false} custom={slideDir}>
          <motion.div
            key={activeSlide}
            custom={slideDir}
            className="uon-hero-slide"
            initial={{ x: slideDir > 0 ? '100%' : '-100%' }}
            animate={{ x: '0%' }}
            exit={{ x: slideDir > 0 ? '-35%' : '35%', opacity: 0.4 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="uon-hero-bg"
              style={{ backgroundImage: `url(${heroSlides[activeSlide].image})` }}
              initial={{ scale: 1.12 }}
              animate={{ scale: 1.0 }}
              transition={{ duration: 5.2, ease: 'easeOut' }}
            />
            <div className="uon-hero-tint" />

            <div className="uon-hero-content-wrap">
              <div className="uon-hero-content">
                <motion.span
                  className="uon-hero-eyebrow"
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.22 }}
                >
                  {heroSlides[activeSlide].eyebrow}
                </motion.span>

                <motion.h1
                  className="uon-hero-title"
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.32 }}
                >
                  <span className="dot">.</span>
                  {heroSlides[activeSlide].title}
                </motion.h1>

                <motion.p
                  className="uon-hero-desc"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.42 }}
                >
                  {heroSlides[activeSlide].desc}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.52 }}
                >
                  <Link to={heroSlides[activeSlide].ctaLink} className="uon-hero-btn">
                    <span>{heroSlides[activeSlide].ctaText}</span>
                    <ArrowRight size={15} />
                  </Link>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Bottom 3-Column Interactive Tab Pagination with Live Progress Fill */}
        <div className="uon-hero-tabs">
          <div className="uon-container">
            <div className="uon-hero-tabs-grid">
              {heroSlides.map((slide, idx) => (
                <button
                  key={slide.title}
                  type="button"
                  className={`uon-hero-tab ${activeSlide === idx ? 'active' : ''}`}
                  onClick={() => goToSlide(idx)}
                >
                  <span className="tab-top">{slide.tabTop}</span>
                  <span className="tab-main">{slide.tabMain}</span>
                  {activeSlide === idx && !heroPaused && (
                    <span key={`prog-${activeSlide}`} className="uon-hero-tab-progress" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURED SERVICES STRIP ───────────────────────────────────────── */}
      <section className="uon-featured-services">
        <div className="uon-container">
          <div className="uon-featured-grid">
            <Reveal delay={0.04} y={20}>
              <Link to="/products/groomer" className="uon-featured-card">
                <h3>ai &amp; grooming</h3>
                <p>
                  Personalized hairstyle exploration and real-time salon booking powered by computer
                  vision and smart scheduling.
                </p>
                <span className="arrow-link">
                  <span>Explore Groomer</span>
                  <ArrowRight size={16} />
                </span>
              </Link>
            </Reveal>

            <Reveal delay={0.12} y={20}>
              <Link to="/products/broker-hub" className="uon-featured-card">
                <h3>multi-seller commerce</h3>
                <p>
                  Broker Hub — our partnership e-commerce platform connecting multiple sellers to
                  multiple customers seamlessly.
                </p>
                <span className="arrow-link">
                  <span>Explore Broker Hub</span>
                  <ArrowRight size={16} />
                </span>
              </Link>
            </Reveal>

            <Reveal delay={0.2} y={20}>
              <Link to="/products/foodshare" className="uon-featured-card">
                <h3>tech for impact</h3>
                <p>
                  Hyper-local food redistribution networks and next-gen streaming experiences built
                  for scalable community value.
                </p>
                <span className="arrow-link">
                  <span>Explore FoodShare</span>
                  <ArrowRight size={16} />
                </span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── PARTNER & PRODUCT LOGOS MARQUEE STRIP ─────────────────────────── */}
      <section className="uon-clients-strip" aria-label="MYSTRIO Products & Partners">
        <div className="uon-marquee-track">
          {[0, 1].map((dup) => (
            <div key={dup} className="uon-marquee-group" aria-hidden={dup === 1}>
              {[
                { name: 'Groomer', src: partnerGroomerLogo, path: '/products/groomer', size: 'tall' },
                { name: 'Broker Hub', src: partnerBrokerhubLogo, path: '/products/broker-hub', size: '' },
                { name: 'FoodShare', src: partnerFoodshareLogo, path: '/products/foodshare', size: 'compact' },
                { name: 'Xtharu Tiny Treasures', src: partnerXtharuLogo, path: '/products', size: 'tall' },
                { name: 'Mishran', src: partnerMishranLogo, path: '/products', size: 'tall' },
                { name: 'Groomer', src: partnerGroomerLogo, path: '/products/groomer', size: 'tall' },
                { name: 'Broker Hub', src: partnerBrokerhubLogo, path: '/products/broker-hub', size: '' },
                { name: 'FoodShare', src: partnerFoodshareLogo, path: '/products/foodshare', size: 'compact' },
                { name: 'Xtharu Tiny Treasures', src: partnerXtharuLogo, path: '/products', size: 'tall' },
                { name: 'Mishran', src: partnerMishranLogo, path: '/products', size: 'tall' },
              ].map((item, idx) => (
                <Link
                  key={`${dup}-${idx}`}
                  to={item.path}
                  className={`uon-partner-logo-item ${item.size}`}
                  title={item.name}
                >
                  <img src={item.src} alt={item.name} />
                </Link>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ── SECTION 01: DEVELOPMENT ───────────────────────────────────────── */}
      <section className="uon-section">
        <div className="uon-container">
          <Reveal>
            <div className="uon-section-title">
              <span className="uon-num">01</span>
              <h2>development</h2>
              <h6>
                We engineer focused digital products across AI, commercial workflows, and social
                sustainability — built from first principles.
              </h6>
            </div>
          </Reveal>

          <div className="uon-dev-grid">
            <Reveal delay={0.05}>
              <div className="uon-dev-card">
                <div className="uon-dev-thumb">
                  <img src={groomerImg} alt="AI Product Engineering" />
                </div>
                <h4>Intelligent AI Integration</h4>
                <p>
                  Practical machine learning and computer vision embedded invisibly into everyday
                  consumer booking and discovery platforms.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="uon-dev-card">
                <div className="uon-dev-thumb">
                  <img src={brokerhubImg} alt="Workflow Architecture" />
                </div>
                <h4>Scalable System Architecture</h4>
                <p>
                  High-availability web platforms engineered with clean data pipelines, encrypted
                  exchanges, and fast real-time synchronization.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="uon-dev-card">
                <div className="uon-dev-thumb">
                  <img src={foodshareImg} alt="Community Impact" />
                </div>
                <h4>Human-Centric Impact</h4>
                <p>
                  Turning complex logistics into intuitive interfaces that reduce food waste and
                  empower local community networks.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── SECTION 02: INTRODUCTION (50/50 SPLIT + VIDEO + ODOMETERS) ────── */}
      <section className="uon-side-split">
        <div className="uon-side-media">
          <img src={missionImg} alt="MYSTRIO Team & Mission" />
          <button
            type="button"
            className="uon-play-btn"
            onClick={() => setVideoOpen(true)}
            aria-label="Play MYSTRIO introduction video"
          >
            <Play size={30} fill="currentColor" style={{ marginLeft: '4px' }} />
          </button>
        </div>

        <div className="uon-side-content">
          <Reveal>
            <div className="uon-section-title light" style={{ marginBottom: '26px' }}>
              <span className="uon-num">02</span>
              <h2>introduction</h2>
              <h6>
                An emerging parent technology brand uniting AI, software, and purposeful design.
              </h6>
            </div>

            <div className="uon-counters-row">
              <div className="uon-counter-box">
                <div className="value">
                  <OdometerNumber target={4} suffix="+" />
                </div>
                <span className="label">Digital Platforms</span>
              </div>
              <div className="uon-counter-box">
                <div className="value">
                  <OdometerNumber target={3} />
                </div>
                <span className="label">Live Deployments</span>
              </div>
              <div className="uon-counter-box">
                <div className="value">
                  <OdometerNumber target={100} suffix="%" />
                </div>
                <span className="label">In-House Built</span>
              </div>
            </div>

            <p className="uon-side-text">
              Founded by <strong>Atharsh S, Akash P, Ajay KS</strong> alongside design lead{' '}
              <strong>Kishore D</strong>, MYSTRIO builds focused digital products that eliminate
              everyday friction.
            </p>
            <p className="uon-side-text">
              Every platform in our ecosystem — from <u>GROOMER</u> and <u>BROKER HUB</u> to{' '}
              <u>FOODSHARE</u> and <u>REMIX</u> — is engineered for speed, clarity, and real-world
              utility.
            </p>

            <div className="uon-signature">Mystrio Founders</div>
          </Reveal>
        </div>
      </section>

      {/* ── SECTION 03: FEATURES (5-COLUMN 3D FLIPBOXES) ──────────────────── */}
      <section className="uon-section">
        <div className="uon-container">
          <Reveal>
            <div className="uon-section-title centered">
              <span className="uon-num">03</span>
              <h2>features</h2>
              <h6>
                Our 5-stage engineering approach from raw problem discovery to continuous product
                evolution. Hover any card to flip.
              </h6>
            </div>
          </Reveal>

          <div className="uon-flip-grid">
            {flipFeatures.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <Reveal key={feat.num} delay={idx * 0.06}>
                  <div className="uon-flipbox">
                    <div className="uon-flipbox-inner">
                      <div className="uon-flipbox-front">
                        <div>
                          <span className="flip-num">{feat.num}</span>
                          <h4>{feat.title}</h4>
                        </div>
                        <div className="flip-icon">
                          <Icon size={42} strokeWidth={1.4} />
                        </div>
                      </div>

                      <div className="uon-flipbox-back">
                        <h4>{feat.title}</h4>
                        <p>{feat.desc}</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── SECTION 04: PROJECTS (ASYMMETRIC 30/70 CAROUSEL) ──────────────── */}
      <section className="uon-section uon-section-light">
        <div className="uon-container">
          <div className="uon-projects-layout">
            <Reveal>
              <div className="uon-section-title" style={{ marginBottom: 0 }}>
                <span className="uon-num">04</span>
                <h2>projects</h2>
                <h6>
                  Explore the live platforms and active prototypes engineered inside the MYSTRIO
                  ecosystem.
                </h6>
                <div style={{ marginTop: '28px' }}>
                  <Link to="/products" className="uon-coral-btn">
                    <span>All Platforms</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            </Reveal>

            <div
              className="uon-carousel-wrap"
              onMouseEnter={() => setCarouselPaused(true)}
              onMouseLeave={() => setCarouselPaused(false)}
            >
              <button
                type="button"
                className="uon-carousel-btn prev"
                onClick={handlePrevProject}
                aria-label="Previous projects"
              >
                <ChevronLeft size={20} />
              </button>

              <div
                className="uon-carousel-slider"
                style={{
                  transform: `translateX(calc(-${carouselIdx} * ((100% + 16px) / 3)))`,
                }}
              >
                {projectSlides.map((proj) => (
                  <Link key={proj.id} to={proj.path} className="uon-project-card">
                    <img src={proj.image} alt={proj.title} />
                    <div className="uon-project-card-info">
                      <h4>{proj.title}</h4>
                      <span>{proj.category}</span>
                    </div>
                  </Link>
                ))}
              </div>

              <button
                type="button"
                className="uon-carousel-btn next"
                onClick={handleNextProject}
                aria-label="Next projects"
              >
                <ChevronRight size={20} />
              </button>

              <div className="uon-carousel-dots" aria-label="Project slides pagination">
                {Array.from({ length: maxCarouselIndex + 1 }).map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`uon-carousel-dot ${carouselIdx === idx ? 'active' : ''}`}
                    onClick={() => setCarouselIdx(idx)}
                    aria-label={`Go to project slide ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 05: SHOWCASES (4-ITEM ASYMMETRIC BENTO GRID) ──────────── */}
      <section className="uon-section">
        <div className="uon-container">
          <Reveal>
            <div className="uon-section-title">
              <span className="uon-num">05</span>
              <h2>showcases</h2>
              <h6>
                Click any product showcase below for an interactive quick preview or launch the live
                platform directly.
              </h6>
            </div>
          </Reveal>

          <div className="uon-bento-grid">
            {/* Left Half: 2 squares top + 1 wide bottom */}
            <div className="uon-bento-left">
              <motion.div
                className="uon-showcase-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 0.05 }}
                onClick={() => setSelectedProduct(productsData[0])}
              >
                <img src={productsData[0].image} alt={productsData[0].title} />
                <div className="uon-showcase-caption">
                  <h4>{productsData[0].title}</h4>
                  <span>{productsData[0].category}</span>
                </div>
              </motion.div>

              <motion.div
                className="uon-showcase-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 0.14 }}
                onClick={() => setSelectedProduct(productsData[1])}
              >
                <img src={productsData[1].image} alt={productsData[1].title} />
                <div className="uon-showcase-caption">
                  <h4>{productsData[1].title}</h4>
                  <span>{productsData[1].category}</span>
                </div>
              </motion.div>

              <motion.div
                className="uon-showcase-card uon-bento-wide"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 0.22 }}
                onClick={() => setSelectedProduct(productsData[2])}
              >
                <img src={productsData[2].image} alt={productsData[2].title} />
                <div className="uon-showcase-caption">
                  <h4>{productsData[2].title}</h4>
                  <span>{productsData[2].category}</span>
                </div>
              </motion.div>
            </div>

            {/* Right Half: 1 large tall showcase */}
            <div className="uon-bento-right">
              <motion.div
                className="uon-showcase-card"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: 0.18 }}
                onClick={() => setSelectedProduct(productsData[3])}
              >
                <img src={productsData[3].image} alt={productsData[3].title} />
                <div className="uon-showcase-caption">
                  <h4>{productsData[3].title}</h4>
                  <span>{productsData[3].category}</span>
                </div>
              </motion.div>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: '44px' }}>
            <Link to="/products" className="uon-outline-btn">
              <span>See All Cases</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── SECTION 06: TESTIMONIALS (INDIGO SLIDER + WORLD WATERMARK) ────── */}
      <section className="uon-testimonials">
        <div className="uon-world-watermark" />
        <div className="uon-container" style={{ position: 'relative', zIndex: 2 }}>
          <Reveal>
            <div className="uon-section-title light centered">
              <span className="uon-num">06</span>
              <h2>what peoples say !</h2>
            </div>
          </Reveal>

          <div className="uon-testimonial-wrap">
            <button
              type="button"
              className="uon-testi-arrow prev"
              onClick={() =>
                setActiveTestimonial(
                  (prev) => (prev - 1 + testimonials.length) % testimonials.length
                )
              }
              aria-label="Previous quote"
            >
              <ChevronLeft size={28} />
            </button>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.35 }}
              >
                <div className="uon-avatar-wrap">
                  <img
                    src={testimonials[activeTestimonial].avatar}
                    alt={testimonials[activeTestimonial].author}
                  />
                  <div className="uon-quote-badge">“</div>
                </div>
                <p className="uon-testimonial-quote">
                  {testimonials[activeTestimonial].quote}
                </p>
                <div className="uon-testimonial-author">
                  {testimonials[activeTestimonial].author}
                </div>
                <div className="uon-testimonial-role">
                  {testimonials[activeTestimonial].role}
                </div>
              </motion.div>
            </AnimatePresence>

            <button
              type="button"
              className="uon-testi-arrow next"
              onClick={() =>
                setActiveTestimonial((prev) => (prev + 1) % testimonials.length)
              }
              aria-label="Next quote"
            >
              <ChevronRight size={28} />
            </button>
          </div>
        </div>
      </section>

      {/* ── SECTION 07: TEAM MEMBERS (B&W TO COLOR HOVER PORTRAITS) ───────── */}
      <section className="uon-section">
        <div className="uon-container">
          <Reveal>
            <div className="uon-section-title">
              <span className="uon-num">07</span>
              <h2>team members</h2>
              <h6>
                Meet the founders and architects driving MYSTRIO’s multi-product engineering vision.
              </h6>
            </div>
          </Reveal>

          <div className="uon-team-grid">
            {TEAM_MEMBERS.map((member, idx) => (
              <Reveal key={member.id} delay={idx * 0.08}>
                <Link to={`/team/${member.id}`} className="uon-team-card">
                  <div className="uon-team-photo">
                    <img src={member.image} alt={member.name} />
                    <div className="uon-team-photo-badge">{member.role}</div>
                  </div>
                  <h4>{member.name}</h4>
                  <span>{member.focus}</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 08: LATEST NEWS (4-COL WHITE EDITORIAL CARDS) ─────────── */}
      <section className="uon-section uon-section-light">
        <div className="uon-container">
          <Reveal>
            <div className="uon-section-title">
              <span className="uon-num">08</span>
              <h2>latest news</h2>
              <h6>
                Engineering perspectives, product architecture notes, and thought leadership from the
                MYSTRIO team.
              </h6>
            </div>
          </Reveal>

          <div className="uon-news-grid">
            {BLOG_POSTS.slice(0, 4).map((post, idx) => (
              <motion.article
                key={post.id}
                className="uon-news-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <div>
                  <span className="uon-news-cat">{post.category}</span>
                  <h4>
                    <Link
                      to={`/blog/${post.slug}`}
                      style={{ color: 'inherit', textDecoration: 'none' }}
                    >
                      {post.title}
                    </Link>
                  </h4>
                  <span className="uon-news-date">
                    Published <time dateTime={post.publishedDate}>{post.date}</time>
                  </span>
                  <p>{post.summary}</p>
                </div>
                <div>
                  <Link
                    to={`/blog/${post.slug}`}
                    className="uon-circle-arrow"
                    aria-label={`Read ${post.title}`}
                  >
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRE-FORM CTA BANNER (.info-box) ───────────────────────────────── */}
      <section className="uon-info-box">
        <div className="uon-container">
          <Reveal>
            <h2>Let’s get started</h2>
            <h5>Ready to collaborate on intelligent software or explore our ecosystem?</h5>
            <p>
              Whether you are an investor, partner, or early adopter, connect directly with the
              MYSTRIO founders to discuss product previews and strategic partnerships.
            </p>
          </Reveal>
          <div className="uon-info-box-photo">
            <img src={missionImg} alt="MYSTRIO Collaboration" />
          </div>
        </div>
      </section>

      {/* ── SECTION 09: REQUEST FORM (INDIGO #1e3a8a) ─────────────────────── */}
      <section className="uon-request-section">
        <div className="uon-container">
          <div className="uon-request-grid">
            <Reveal>
              <div className="uon-section-title light" style={{ marginBottom: 0 }}>
                <span className="uon-num">09</span>
                <h2>request form</h2>
                <h6>
                  Send a direct inquiry to mystriotechnologies@gmail.com and our founding team will
                  respond promptly.
                </h6>
              </div>
            </Reveal>

            <form onSubmit={handleRequestSubmit}>
              <div className="uon-form-row-2">
                <input
                  type="text"
                  className="uon-input"
                  placeholder="Your name *"
                  required
                  value={reqForm.firstName}
                  onChange={(e) => setReqForm({ ...reqForm, firstName: e.target.value })}
                />
                <input
                  type="text"
                  className="uon-input"
                  placeholder="Your surname"
                  value={reqForm.lastName}
                  onChange={(e) => setReqForm({ ...reqForm, lastName: e.target.value })}
                />
              </div>

              <div className="uon-form-row-3">
                <select
                  className="uon-select"
                  value={reqForm.country}
                  onChange={(e) => setReqForm({ ...reqForm, country: e.target.value })}
                >
                  <option value="India">India</option>
                  <option value="United States">United States</option>
                  <option value="United Kingdom">United Kingdom</option>
                  <option value="Singapore">Singapore</option>
                  <option value="Other">Other</option>
                </select>
                <input
                  type="text"
                  className="uon-input"
                  placeholder="Your City"
                  value={reqForm.city}
                  onChange={(e) => setReqForm({ ...reqForm, city: e.target.value })}
                />
                <input
                  type="email"
                  className="uon-input"
                  placeholder="Your Email *"
                  required
                  value={reqForm.email}
                  onChange={(e) => setReqForm({ ...reqForm, email: e.target.value })}
                />
              </div>

              <div className="uon-checkboxes">
                <label className="uon-checkbox-label">
                  <input
                    type="checkbox"
                    checked={reqForm.interests.demo}
                    onChange={(e) =>
                      setReqForm({
                        ...reqForm,
                        interests: { ...reqForm.interests, demo: e.target.checked },
                      })
                    }
                  />
                  <span>Product Demo</span>
                </label>

                <label className="uon-checkbox-label">
                  <input
                    type="checkbox"
                    checked={reqForm.interests.partnership}
                    onChange={(e) =>
                      setReqForm({
                        ...reqForm,
                        interests: { ...reqForm.interests, partnership: e.target.checked },
                      })
                    }
                  />
                  <span>Partnership</span>
                </label>

                <label className="uon-checkbox-label">
                  <input
                    type="checkbox"
                    checked={reqForm.interests.custom}
                    onChange={(e) =>
                      setReqForm({
                        ...reqForm,
                        interests: { ...reqForm.interests, custom: e.target.checked },
                      })
                    }
                  />
                  <span>Investment / Advisory</span>
                </label>
              </div>

              <div className="uon-form-row-2" style={{ alignItems: 'center' }}>
                <select
                  className="uon-select"
                  value={reqForm.purpose}
                  onChange={(e) => setReqForm({ ...reqForm, purpose: e.target.value })}
                >
                  <option value="Product Partnership">Product Partnership</option>
                  <option value="GROOMER Inquiry">GROOMER Inquiry</option>
                  <option value="BROKER HUB Inquiry">BROKER HUB Inquiry</option>
                  <option value="FOODSHARE Collaboration">FOODSHARE Collaboration</option>
                  <option value="Careers / General">Careers / General</option>
                </select>

                <div>
                  <button
                    type="submit"
                    className="uon-submit-white"
                    disabled={reqStatus === 'loading'}
                  >
                    {reqStatus === 'loading' ? 'SENDING...' : 'SUBMIT'}
                  </button>
                </div>
              </div>

              {reqMessage && (
                <div
                  style={{
                    marginTop: '16px',
                    padding: '14px 16px',
                    backgroundColor:
                      reqStatus === 'success'
                        ? 'rgba(44, 165, 73, 0.22)'
                        : 'rgba(241, 41, 60, 0.22)',
                    border: `1px solid ${
                      reqStatus === 'success' ? '#2ca549' : '#f1293c'
                    }`,
                    fontSize: '13.5px',
                    color: '#ffffff',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    {reqStatus === 'success' ? (
                      <CheckCircle2 size={17} style={{ flexShrink: 0 }} />
                    ) : (
                      <AlertCircle size={17} style={{ flexShrink: 0 }} />
                    )}
                    <span>{reqMessage}</span>
                  </div>
                  {reqStatus === 'error' && (
                    <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '12px' }}>
                      <a
                        href={`mailto:mystriotechnologies@gmail.com?subject=${encodeURIComponent(`MYSTRIO Request: ${reqForm.purpose}`)}&body=${encodeURIComponent(`Name: ${reqForm.firstName} ${reqForm.lastName}\nEmail: ${reqForm.email}\nCity: ${reqForm.city}, ${reqForm.country}\nPurpose: ${reqForm.purpose}`)}`}
                        className="uon-submit-white"
                        style={{ height: '38px', padding: '0 16px', fontSize: '12px', display: 'inline-flex', alignItems: 'center' }}
                      >
                        Send via Email App
                      </a>
                      <a
                        href={buildWhatsAppLink(
                          `Hi MYSTRIO! Request for ${reqForm.purpose}\nName: ${reqForm.firstName} ${reqForm.lastName}\nEmail: ${reqForm.email}\nLocation: ${reqForm.city}, ${reqForm.country}`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="uon-coral-btn"
                        style={{ height: '38px', padding: '0 16px', fontSize: '12px', backgroundColor: '#25d366', borderColor: '#25d366' }}
                      >
                        Send via WhatsApp
                      </a>
                    </div>
                  )}
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Product Quick-Preview Modal */}
      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />

      {/* Video Lightbox Modal (Ready for User's Uploaded Promo Video) */}
      {videoOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 2600,
            backgroundColor: 'rgba(38, 45, 87, 0.9)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
          }}
          onClick={() => setVideoOpen(false)}
        >
          <div
            style={{
              backgroundColor: '#0f172a',
              maxWidth: '820px',
              width: '100%',
              padding: '44px 36px',
              position: 'relative',
              borderTop: '4px solid #2563eb',
              textAlign: 'center',
              color: '#ffffff',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setVideoOpen(false)}
              aria-label="Close video modal"
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                background: 'none',
                border: 'none',
                color: '#ffffff',
                cursor: 'pointer',
              }}
            >
              <X size={24} />
            </button>
            <h3
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '30px',
                color: '#2563eb',
                marginBottom: '12px',
              }}
            >
              MYSTRIO Showcase Reel
            </h3>
            <p style={{ color: 'rgba(255,255,255,0.8)', maxWidth: '520px', margin: '0 auto 24px' }}>
              Upload your promo MP4 video (`public/videos/intro.mp4`) and it will play seamlessly
              inside this cinema lightbox modal.
            </p>
            <Link
              to="/products"
              onClick={() => setVideoOpen(false)}
              className="uon-coral-btn"
            >
              <span>Explore Live Platforms</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      )}
    </>
  );
};
