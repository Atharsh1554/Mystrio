import React from 'react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../components/SEOHead';
import { PageHeader } from '../components/PageHeader';
import { FOUNDING_MEMBERS, CORE_TEAM_MEMBERS } from '../data/teamData';
import { ArrowRight } from 'lucide-react';

export const Team = () => {
  return (
    <>
      <SEOHead
        title="Founders & Team | MYSTRIO Technologies"
        description="Meet the founders and engineering team behind MYSTRIO Technologies — Founder Atharsh S, Co-Founders Akash P and Ajay KS, Design Lead Kishore D, and Software Developer Ashvanth R."
        keywords="MYSTRIO Founders, Atharsh S, Akash P, Ajay KS, Kishore D, Ashvanth R, MYSTRIO Team, MYSTRIO Technologies Leadership"
        canonical="/team"
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'MYSTRIO Founders & Team',
            url: 'https://mystrio.vercel.app/team',
            description: 'Meet the founders, engineers, and designers building MYSTRIO Technologies.',
            mainEntity: {
              '@type': 'ItemList',
              itemListElement: [...FOUNDING_MEMBERS, ...CORE_TEAM_MEMBERS].map((m, idx) => ({
                '@type': 'ListItem',
                position: idx + 1,
                item: {
                  '@type': 'Person',
                  name: m.name,
                  jobTitle: m.title,
                  url: `https://mystrio.vercel.app/team/${m.id}`,
                  worksFor: { '@type': 'Organization', name: 'MYSTRIO Technologies' },
                },
              })),
            },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://mystrio.vercel.app/' },
              { '@type': 'ListItem', position: 2, name: 'Founders & Team', item: 'https://mystrio.vercel.app/team' },
            ],
          },
        ]}
      />

      <PageHeader
        title="TEAM MEMBERS"
        subtitle="A unified team of founders, software developers, architects, and designers driving innovation across MYSTRIO."
        breadcrumbs={[{ label: 'Company', to: '/about' }, { label: 'Team' }]}
      />

      {/* 01 Founders */}
      <section className="uon-section">
        <div className="uon-container">
          <div className="uon-section-title">
            <span className="uon-num">01</span>
            <h2>founders</h2>
            <h6>The founding leadership driving MYSTRIO’s vision, product architecture, and growth.</h6>
          </div>

          <div className="uon-team-grid-3">
            {FOUNDING_MEMBERS.map((member) => (
              <Link key={member.id} to={`/team/${member.id}`} className="uon-team-card">
                <div className="uon-team-photo">
                  <img src={member.image} alt={member.name} />
                  <div className="uon-team-photo-badge">{member.role}</div>
                </div>
                <h4>{member.name}</h4>
                <span style={{ display: 'block', marginBottom: '10px' }}>{member.focus}</span>
                <p style={{ fontSize: '13.5px', lineHeight: '22px', marginBottom: '14px' }}>{member.bio}</p>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '13px', fontWeight: 700, color: '#f65935' }}>
                  <span>View Profile</span>
                  <ArrowRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 02 Engineering & Design Team */}
      <section className="uon-section uon-section-light">
        <div className="uon-container">
          <div className="uon-section-title">
            <span className="uon-num">02</span>
            <h2>engineering &amp; design team</h2>
            <h6>The developers and designers building MYSTRIO’s digital platforms every day.</h6>
          </div>

          <div className="uon-team-grid-2">
            {CORE_TEAM_MEMBERS.map((member) => (
              <Link key={member.id} to={`/team/${member.id}`} className="uon-team-card">
                <div className="uon-team-photo">
                  <img src={member.image} alt={member.name} />
                  <div className="uon-team-photo-badge">{member.role}</div>
                </div>
                <h4>{member.name}</h4>
                <span style={{ display: 'block', marginBottom: '10px' }}>{member.focus}</span>
                <p style={{ fontSize: '13.5px', lineHeight: '22px', marginBottom: '14px' }}>{member.bio}</p>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '13px', fontWeight: 700, color: '#f65935' }}>
                  <span>View Profile</span>
                  <ArrowRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
