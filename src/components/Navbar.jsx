import React, { useState, useMemo, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Search,
  ChevronDown,
  Mail,
  Globe,
  X,
  ArrowRight,
  ChevronRight,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon } from './SocialIcons';
import logoFull from '../assets/logo_full.png';
import logoLight from '../assets/logo_light.png';
import groomerImg from '../assets/groomer_preview.jpg';
import brokerhubImg from '../assets/brokerhub_preview.jpg';
import foodshareImg from '../assets/foodshare_preview.jpg';
import remixImg from '../assets/remix_preview.jpg';
import { PRODUCT_LIST } from '../data/productsData';
import { TEAM_MEMBERS } from '../data/teamData';
import { BLOG_POSTS } from '../data/blogData';

export const Navbar = () => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeLang, setActiveLang] = useState('EN');
  const [openAccordion, setOpenAccordion] = useState(null);

  const location = useLocation();
  const navigate = useNavigate();

  // Close overlays on route change
  useEffect(() => {
    setSearchOpen(false);
    setDrawerOpen(false);
  }, [location.pathname]);

  // Escape key closes overlays
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const items = [
      ...PRODUCT_LIST.map((p) => ({
        title: p.name,
        subtitle: p.tagline,
        type: 'Product',
        path: p.path,
      })),
      ...TEAM_MEMBERS.map((m) => ({
        title: m.name,
        subtitle: m.title,
        type: 'Team',
        path: `/team/${m.id}`,
      })),
      ...BLOG_POSTS.map((b) => ({
        title: b.title,
        subtitle: b.category,
        type: 'Blog',
        path: `/blog/${b.slug}`,
      })),
    ];
    return items.filter(
      (i) =>
        i.title.toLowerCase().includes(q) ||
        i.subtitle.toLowerCase().includes(q) ||
        i.type.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchResults.length > 0) {
      navigate(searchResults[0].path);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <>
      <header className="uon-header">
        {/* Tier 1: Coral Topbar */}
        <div className="uon-topbar">
          <div className="uon-container uon-topbar-inner">
            <div className="uon-topbar-tagline">
              MYSTRIO Innovation: Building intelligent digital platforms where{' '}
              <u>technology meets real-world impact</u>
            </div>

            <div className="uon-topbar-right">
              <div className="uon-topbar-socials">
                <a
                  href="https://github.com/Atharsh1554/Mystrio"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="GitHub"
                  aria-label="GitHub"
                >
                  <GithubIcon size={14} />
                </a>
                <a
                  href="https://www.linkedin.com/in/atharsh-s-20462a282"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="LinkedIn"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon size={14} />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Twitter"
                  aria-label="Twitter"
                >
                  <TwitterIcon size={14} />
                </a>
                <a
                  href="https://mystrio.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Website"
                  aria-label="Website"
                >
                  <Globe size={14} />
                </a>
              </div>

              <a
                href="mailto:mystriotechnologies@gmail.com"
                className="uon-topbar-phone"
              >
                <Mail size={14} />
                <span className="region">IN</span>
                <span>mystriotechnologies@gmail.com</span>
              </a>
            </div>
          </div>
        </div>

        {/* Tier 2: White Main Navbar */}
        <div className="uon-navbar">
          <div className="uon-container uon-navbar-inner">
            {/* Original MYSTRIO Logo (Dark text version for white navbar) */}
            <Link to="/" className="uon-brand" aria-label="MYSTRIO Home">
              <img src={logoLight} alt="MYSTRIO — Technology & Innovation" />
            </Link>

            {/* Primary Navigation with Multi-Level Dropdowns */}
            <nav aria-label="Main Navigation">
              <ul className="uon-nav-links">
                <li className="uon-nav-item">
                  <Link
                    to="/"
                    className={`uon-nav-link ${location.pathname === '/' ? 'active' : ''}`}
                  >
                    Home
                  </Link>
                </li>

                <li className="uon-nav-item">
                  <Link
                    to="/about"
                    className={`uon-nav-link ${
                      ['/about', '/team', '/careers'].some((p) =>
                        location.pathname.startsWith(p)
                      )
                        ? 'active'
                        : ''
                    }`}
                  >
                    Company <ChevronDown size={13} />
                  </Link>
                  <ul className="uon-dropdown">
                    <li>
                      <Link to="/about">About MYSTRIO</Link>
                    </li>
                    <li>
                      <Link to="/team">Leadership &amp; Team</Link>
                    </li>
                    <li>
                      <Link to="/careers">Careers &amp; Open Roles</Link>
                    </li>
                  </ul>
                </li>

                <li className="uon-nav-item">
                  <Link
                    to="/products"
                    className={`uon-nav-link ${
                      location.pathname.startsWith('/products') ? 'active' : ''
                    }`}
                  >
                    Solutions <ChevronDown size={13} />
                  </Link>
                  <ul className="uon-dropdown">
                    <li>
                      <Link to="/products">All Products</Link>
                    </li>
                    <li>
                      <Link to="/products/groomer">Groomer — AI Booking</Link>
                    </li>
                    <li>
                      <Link to="/products/broker-hub">Broker Hub — Platform</Link>
                    </li>
                    <li>
                      <Link to="/products/foodshare">FoodShare — Impact</Link>
                    </li>
                    <li>
                      <Link to="/products/remix">Remix — Streaming</Link>
                    </li>
                  </ul>
                </li>

                <li className="uon-nav-item">
                  <Link
                    to="/team"
                    className={`uon-nav-link ${
                      location.pathname.startsWith('/team') ? 'active' : ''
                    }`}
                  >
                    Team
                  </Link>
                </li>

                <li className="uon-nav-item">
                  <Link
                    to="/blog"
                    className={`uon-nav-link ${location.pathname === '/blog' ? 'active' : ''}`}
                  >
                    Insights
                  </Link>
                </li>

                <li className="uon-nav-item">
                  <Link
                    to="/contact"
                    className={`uon-nav-link ${location.pathname === '/contact' ? 'active' : ''}`}
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </nav>

            {/* Right Utility Cluster */}
            <div className="uon-nav-utilities">
              <div className="uon-lang-switch" aria-label="Region">
                <button
                  type="button"
                  className={`uon-lang-btn ${activeLang === 'EN' ? 'active' : ''}`}
                  onClick={() => setActiveLang('EN')}
                >
                  EN
                </button>
                <button
                  type="button"
                  className={`uon-lang-btn ${activeLang === 'IN' ? 'active' : ''}`}
                  onClick={() => setActiveLang('IN')}
                >
                  IN
                </button>
              </div>

              <button
                type="button"
                className="uon-sandwich-btn"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open side menu"
              >
                <span />
                <span />
              </button>

              <div className="uon-nav-divider" />

              <button
                type="button"
                className="uon-search-btn"
                onClick={() => setSearchOpen(true)}
                aria-label="Open search"
              >
                <Search size={18} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Fullscreen Search Overlay (.search-box) */}
      <div className={`uon-search-overlay ${searchOpen ? 'open' : ''}`}>
        <button
          type="button"
          className="uon-search-close"
          onClick={() => setSearchOpen(false)}
          aria-label="Close search"
        >
          <span />
          <span />
        </button>

        <div className="uon-search-inner">
          <form onSubmit={handleSearchSubmit}>
            <input
              type="text"
              className="uon-search-input"
              placeholder="Search products, team members, or insights..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus={searchOpen}
            />
          </form>
          <p style={{ marginTop: '14px', fontSize: '13.5px', color: 'var(--uon-muted)' }}>
            Type above and press enter or press close to cancel.
          </p>

          {searchResults.length > 0 && (
            <div className="uon-search-results">
              {searchResults.map((item, idx) => (
                <Link
                  key={`${item.path}-${idx}`}
                  to={item.path}
                  className="uon-search-result-item"
                  onClick={() => {
                    setSearchOpen(false);
                    setSearchQuery('');
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '14px' }}>{item.title}</div>
                    <div style={{ fontSize: '12px', color: 'var(--uon-muted)' }}>
                      {item.type} · {item.subtitle}
                    </div>
                  </div>
                  <ArrowRight size={15} />
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Slide-out Sandwich Side Menu (aside.sandwich-menu) */}
      <div
        className={`uon-drawer-backdrop ${drawerOpen ? 'open' : ''}`}
        onClick={() => setDrawerOpen(false)}
      />
      <aside className={`uon-sandwich-drawer ${drawerOpen ? 'open' : ''}`}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <img
            src={logoFull}
            alt="MYSTRIO"
            style={{ height: '34px', width: 'auto', objectFit: 'contain' }}
          />
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close side menu"
            style={{
              background: 'none',
              border: 'none',
              color: '#ffffff',
              cursor: 'pointer',
              padding: '4px',
            }}
          >
            <X size={22} />
          </button>
        </div>

        {/* Accordion Nav Tree */}
        <ul className="uon-drawer-nav">
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <button
              type="button"
              onClick={() => setOpenAccordion(openAccordion === 'company' ? null : 'company')}
            >
              <span>Company</span>
              <ChevronRight
                size={16}
                style={{
                  transform: openAccordion === 'company' ? 'rotate(90deg)' : 'none',
                  transition: 'transform 0.2s',
                }}
              />
            </button>
            {openAccordion === 'company' && (
              <ul className="uon-drawer-subnav">
                <li><Link to="/about">About MYSTRIO</Link></li>
                <li><Link to="/team">Leadership Team</Link></li>
                <li><Link to="/careers">Careers</Link></li>
              </ul>
            )}
          </li>
          <li>
            <button
              type="button"
              onClick={() => setOpenAccordion(openAccordion === 'solutions' ? null : 'solutions')}
            >
              <span>Solutions</span>
              <ChevronRight
                size={16}
                style={{
                  transform: openAccordion === 'solutions' ? 'rotate(90deg)' : 'none',
                  transition: 'transform 0.2s',
                }}
              />
            </button>
            {openAccordion === 'solutions' && (
              <ul className="uon-drawer-subnav">
                <li><Link to="/products">All Products</Link></li>
                <li><Link to="/products/groomer">Groomer</Link></li>
                <li><Link to="/products/broker-hub">Broker Hub</Link></li>
                <li><Link to="/products/foodshare">FoodShare</Link></li>
                <li><Link to="/products/remix">Remix</Link></li>
              </ul>
            )}
          </li>
          <li>
            <Link to="/blog">Insights &amp; Blog</Link>
          </li>
          <li>
            <Link to="/contact">Contact</Link>
          </li>
        </ul>

        <p style={{ fontSize: '13.5px', color: 'rgba(255,255,255,0.72)', lineHeight: '23px' }}>
          MYSTRIO is an emerging technology brand building innovative digital solutions using AI,
          modern software architecture, and human-centric design.
        </p>

        {/* 4-Photo Product Gallery */}
        <div className="uon-drawer-gallery">
          <Link to="/products/groomer"><img src={groomerImg} alt="Groomer" /></Link>
          <Link to="/products/broker-hub"><img src={brokerhubImg} alt="Broker Hub" /></Link>
          <Link to="/products/foodshare"><img src={foodshareImg} alt="FoodShare" /></Link>
          <Link to="/products/remix"><img src={remixImg} alt="Remix" /></Link>
        </div>

        <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.75)', lineHeight: '24px' }}>
          <div style={{ fontWeight: 700, color: '#ffffff', marginBottom: '4px' }}>
            MYSTRIO Technologies
          </div>
          <div style={{ marginBottom: '6px' }}>
            Trivandrum, Keralam · Chennai, Tamil Nadu · Nagercoil, Tamil Nadu
          </div>
          <div>
            Email:{' '}
            <a
              href="mailto:mystriotechnologies@gmail.com"
              style={{ color: 'var(--uon-coral)' }}
            >
              mystriotechnologies@gmail.com
            </a>
          </div>
          <div style={{ marginTop: '14px', fontSize: '12px', opacity: 0.6 }}>
            © 2026 Mystrio Technologies. All rights reserved.
          </div>
        </div>
      </aside>
    </>
  );
};
