import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Clock, Headphones, Mail, Globe } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon } from './SocialIcons';
import logoFull from '../assets/logo_full.png';

export const Footer = () => {
  return (
    <footer>
      {/* Band 1: White 3-Column Info Strip */}
      <div className="uon-footer-info-strip">
        <div className="uon-container">
          <div className="uon-footer-info-grid">
            <div className="uon-footer-info-col">
              <MapPin size={32} strokeWidth={1.5} className="icon" />
              <div>
                <h4>address infos</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13.5px', color: 'var(--uon-muted)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                    <MapPin size={14} style={{ color: 'var(--uon-coral)', flexShrink: 0 }} />
                    <span>Trivandrum, Keralam</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                    <MapPin size={14} style={{ color: 'var(--uon-coral)', flexShrink: 0 }} />
                    <span>Chennai, Tamil Nadu</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                    <MapPin size={14} style={{ color: 'var(--uon-coral)', flexShrink: 0 }} />
                    <span>Nagercoil, Tamil Nadu</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="uon-footer-info-col">
              <Clock size={32} strokeWidth={1.5} className="icon" />
              <div>
                <h4>working hours</h4>
                <p>
                  Monday to Friday 09:00 to 19:00 IST
                  <br />
                  Saturday 10:00 to 16:00 IST
                </p>
              </div>
            </div>

            <div className="uon-footer-info-col">
              <Headphones size={32} strokeWidth={1.5} className="icon" />
              <div>
                <h4>support center</h4>
                <p>
                  Need help or want to collaborate? Reach our team via{' '}
                  <a href="mailto:mystriotechnologies@gmail.com">e-mail</a> or{' '}
                  <Link to="/contact">contact desk</Link>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Band 2: Main Deep Navy Footer (#0f172a) */}
      <div className="uon-footer-main">
        <div className="uon-container">
          <div className="uon-footer-grid">
            {/* Col 1: Brand Logo & Blurb */}
            <div>
              <Link to="/" style={{ display: 'inline-block', marginBottom: '20px' }}>
                <img
                  src={logoFull}
                  alt="MYSTRIO"
                  style={{ height: '38px', width: 'auto', objectFit: 'contain' }}
                />
              </Link>
              <p
                style={{
                  color: 'rgba(255,255,255,0.72)',
                  fontSize: '13.5px',
                  lineHeight: '24px',
                  maxWidth: '300px',
                }}
              >
                MYSTRIO is an emerging technology brand focused on building innovative digital
                solutions using AI, modern software, and purposeful design.
              </p>
            </div>

            {/* Col 2: Navigation */}
            <div>
              <h5>Navigation</h5>
              <ul className="uon-footer-links">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About MYSTRIO</Link></li>
                <li><Link to="/team">Founding Team</Link></li>
                <li><Link to="/blog">Insights &amp; News</Link></li>
                <li><Link to="/careers">Careers</Link></li>
                <li><Link to="/contact">Contact</Link></li>
              </ul>
            </div>

            {/* Col 3: Solutions */}
            <div>
              <h5>Solutions</h5>
              <ul className="uon-footer-links">
                <li><Link to="/products">All Products</Link></li>
                <li><Link to="/products/groomer">Groomer (AI Booking)</Link></li>
                <li><Link to="/products/broker-hub">Broker Hub (Platform)</Link></li>
                <li><Link to="/products/foodshare">FoodShare (Social Impact)</Link></li>
                <li><Link to="/products/remix">Remix (Media Streaming)</Link></li>
              </ul>
            </div>

            {/* Col 4: Contact & Socials */}
            <div style={{ textAlign: 'left' }}>
              <h5>Connect With Us</h5>
              <div
                style={{
                  fontSize: '18px',
                  fontWeight: 800,
                  color: '#ffffff',
                  marginBottom: '8px',
                  wordBreak: 'break-word',
                }}
              >
                mystriotechnologies@gmail.com
              </div>
              <p
                style={{
                  fontSize: '13px',
                  color: 'rgba(255,255,255,0.68)',
                  marginBottom: '14px',
                }}
              >
                Direct inquiries, partnerships &amp; product previews.
              </p>

              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '7px',
                  fontSize: '13px',
                  lineHeight: '20px',
                  color: 'rgba(255,255,255,0.82)',
                  marginBottom: '20px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <MapPin size={14} style={{ flexShrink: 0, color: 'var(--uon-coral)' }} />
                  <span>Trivandrum, Keralam</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <MapPin size={14} style={{ flexShrink: 0, color: 'var(--uon-coral)' }} />
                  <span>Chennai, Tamil Nadu</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <MapPin size={14} style={{ flexShrink: 0, color: 'var(--uon-coral)' }} />
                  <span>Nagercoil, Tamil Nadu</span>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <a
                  href="https://github.com/Atharsh1554/Mystrio"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#ffffff' }}
                  aria-label="GitHub"
                >
                  <GithubIcon size={17} />
                </a>
                <a
                  href="https://www.linkedin.com/in/atharsh-s-20462a282"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#ffffff' }}
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon size={17} />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#ffffff' }}
                  aria-label="Twitter"
                >
                  <TwitterIcon size={17} />
                </a>
                <a
                  href="https://mystrio.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#ffffff' }}
                  aria-label="Website"
                >
                  <Globe size={17} />
                </a>
                <a
                  href="mailto:mystriotechnologies@gmail.com"
                  style={{ color: '#ffffff' }}
                  aria-label="Email"
                >
                  <Mail size={17} />
                </a>
              </div>
            </div>
          </div>

          {/* Band 3: Bottom Copyright Bar */}
          <div className="uon-footer-bottom">
            <div>
              © 2026 Mystrio Technologies. All rights reserved.
            </div>
            <div>Engineered with precision</div>
          </div>
        </div>
      </div>
    </footer>
  );
};
