import React from 'react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../components/SEOHead';
import { PageHeader } from '../components/PageHeader';
import { Target, Eye, Search, Users, Palette, Code2, RefreshCw, ArrowRight } from 'lucide-react';
import { FOUNDING_MEMBERS } from '../data/teamData';

export const About = () => {
  const processSteps = [
    { step: '01', title: 'discover', description: 'Identify real-world challenges and unaddressed friction points.', icon: Search },
    { step: '02', title: 'understand', description: 'Deep dive into user needs and behavior patterns.', icon: Users },
    { step: '03', title: 'design', description: 'Craft intuitive interfaces and scalable architectures.', icon: Palette },
    { step: '04', title: 'build', description: 'Engineer prototypes using modern frameworks and AI.', icon: Code2 },
    { step: '05', title: 'improve', description: 'Refine based on feedback and real-world usage data.', icon: RefreshCw },
  ];

  return (
    <>
      <SEOHead
        title="About MYSTRIO Technologies | Founders, Vision & Innovation"
        description="Learn about MYSTRIO Technologies — founded by Atharsh S, Akash P, and Ajay KS across Trivandrum, Chennai, and Nagercoil, building BrokerHub, Groomer, FoodShare, and Remix."
        keywords="About MYSTRIO, MYSTRIO Technologies, Atharsh S Founder, Akash P Co-Founder, Ajay KS Co-Founder, MYSTRIO India, Trivandrum, Chennai, Nagercoil"
        canonical="/about"
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'AboutPage',
            name: 'About MYSTRIO Technologies',
            url: 'https://mystrio.vercel.app/about',
            description: 'Learn about MYSTRIO Technologies — founded by Atharsh S, Akash P, and Ajay KS.',
            isPartOf: { '@type': 'WebSite', name: 'MYSTRIO', url: 'https://mystrio.vercel.app/' },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://mystrio.vercel.app/' },
              { '@type': 'ListItem', position: 2, name: 'About Us', item: 'https://mystrio.vercel.app/about' },
            ],
          },
        ]}
      />

      <PageHeader
        title="ABOUT US"
        subtitle="MYSTRIO is an emerging technology brand building innovative digital solutions through modern software, AI, and user-centered design."
        breadcrumbs={[{ label: 'Company' }, { label: 'About Us' }]}
      />

      {/* 01 Core Philosophy + Vision & Mission */}
      <section className="uon-section">
        <div className="uon-container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '48px', alignItems: 'start' }}>
            <div>
              <div className="uon-section-title" style={{ marginBottom: '26px' }}>
                <span className="uon-num">01</span>
                <h2>mystrio corp.</h2>
                <h6>Engineering modern platforms for practical real-world impact.</h6>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <p>
                  MYSTRIO is an emerging parent technology brand focused on building innovative digital products that solve real-world friction across consumer and commercial domains.
                </p>
                <p>
                  We combine modern software, artificial intelligence, and human-centric design to build products that are intuitive, accessible, and scalable.
                </p>
                <p>
                  Our formula is clear: discover real challenges, understand user workflows, and build software that improves daily life.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div className="uon-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                  <Eye size={24} color="#2563eb" />
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', color: '#0f172a' }}>Our Vision</h3>
                </div>
                <p>
                  To build a multi-product technology ecosystem where practical AI and elegant software quietly simplify everyday decisions for millions of users.
                </p>
              </div>

              <div className="uon-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                  <Target size={24} color="#2563eb" />
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', color: '#0f172a' }}>Our Mission</h3>
                </div>
                <p>
                  Design, engineer, and scale high-impact digital products — from GROOMER and BROKER HUB to FOODSHARE and REMIX — with speed, transparency, and engineering rigor.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 5-Stage Engineering Process (3D Flipboxes) */}
      <section className="uon-section uon-section-light">
        <div className="uon-container">
          <div className="uon-section-title centered">
            <span className="uon-num">02</span>
            <h2>how we build</h2>
            <h6>Our five-stage methodology guiding every product from initial insight to live scale.</h6>
          </div>

          <div className="uon-flip-grid">
            {processSteps.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.step} className="uon-flipbox">
                  <div className="uon-flipbox-inner">
                    <div className="uon-flipbox-front">
                      <div>
                        <span className="flip-num">{item.step}</span>
                        <h4>{item.title}</h4>
                      </div>
                      <div className="flip-icon">
                        <Icon size={40} strokeWidth={1.4} />
                      </div>
                    </div>
                    <div className="uon-flipbox-back">
                      <h4>{item.title}</h4>
                      <p>{item.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 03 Founding Leadership */}
      <section className="uon-section">
        <div className="uon-container">
          <div className="uon-section-title">
            <span className="uon-num">03</span>
            <h2>leadership team</h2>
            <h6>The founders and architects shaping MYSTRIO’s product roadmap.</h6>
          </div>

          <div className="uon-team-grid-3">
            {FOUNDING_MEMBERS.map((member) => (
              <Link key={member.id} to={`/team/${member.id}`} className="uon-team-card">
                <div className="uon-team-photo">
                  <img src={member.image} alt={member.name} />
                  <div className="uon-team-photo-badge">{member.role}</div>
                </div>
                <h4>{member.name}</h4>
                <span>{member.focus}</span>
              </Link>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '48px', display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <Link to="/team" className="uon-outline-btn">
              <span>Meet the Full Team</span>
              <ArrowRight size={15} />
            </Link>
            <Link to="/contact" className="uon-coral-btn">
              <span>Connect With Our Team</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
