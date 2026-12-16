import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { SEOHead } from '../components/SEOHead';
import { PageHeader } from '../components/PageHeader';
import { TEAM_MEMBERS, getTeamMemberById } from '../data/teamData';
import { Mail, CheckCircle2, ArrowRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/SocialIcons';

export const TeamMemberDetail = () => {
  const { id } = useParams();
  const member = getTeamMemberById(id);

  if (!member) {
    return <Navigate to="/team" replace />;
  }

  const otherMembers = TEAM_MEMBERS.filter((m) => m.id !== member.id);

  return (
    <>
      <SEOHead
        title={`${member.name} — ${member.title} | MYSTRIO Technologies`}
        description={`${member.name} is ${member.role} at MYSTRIO Technologies focusing on ${member.focus}. ${member.bio}`}
        keywords={`${member.name}, ${member.name} MYSTRIO, ${member.role}, ${member.title}, ${member.skills.join(', ')}, MYSTRIO Technologies`}
        canonical={`/team/${member.id}`}
        ogType="profile"
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'ProfilePage',
            url: `https://mystrio.vercel.app/team/${member.id}`,
            mainEntity: {
              '@type': 'Person',
              name: member.name,
              jobTitle: member.title,
              description: member.about,
              knowsAbout: member.skills,
              url: `https://mystrio.vercel.app/team/${member.id}`,
              sameAs: [member.contact.linkedin, member.contact.github].filter(Boolean),
              worksFor: {
                '@type': 'Organization',
                name: 'MYSTRIO Technologies',
                url: 'https://mystrio.vercel.app/',
              },
            },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://mystrio.vercel.app/' },
              { '@type': 'ListItem', position: 2, name: 'Team', item: 'https://mystrio.vercel.app/team' },
              { '@type': 'ListItem', position: 3, name: member.name, item: `https://mystrio.vercel.app/team/${member.id}` },
            ],
          },
        ]}
      />

      <PageHeader
        title={member.name}
        subtitle={member.title}
        breadcrumbs={[
          { label: 'Team', to: '/team' },
          { label: member.name },
        ]}
      />

      <section className="uon-section">
        <div className="uon-container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '48px', alignItems: 'start' }}>
            <div>
              <div style={{ border: '1px solid var(--uon-border)', overflow: 'hidden', marginBottom: '20px' }}>
                <img
                  src={member.image}
                  alt={member.name}
                  style={{ width: '100%', height: '420px', objectFit: 'cover' }}
                />
              </div>

              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <a href={`mailto:${member.contact.email}`} className="uon-coral-btn" style={{ height: '44px', padding: '0 20px' }}>
                  <Mail size={15} />
                  <span>Direct Email</span>
                </a>
                {member.contact.linkedin && (
                  <a
                    href={member.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="uon-outline-btn"
                    style={{ height: '44px', padding: '0 18px' }}
                  >
                    <LinkedinIcon size={15} />
                    <span>LinkedIn</span>
                  </a>
                )}
                {member.contact.github && (
                  <a
                    href={member.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="uon-outline-btn"
                    style={{ height: '44px', padding: '0 18px' }}
                  >
                    <GithubIcon size={15} />
                    <span>GitHub</span>
                  </a>
                )}
              </div>
            </div>

            <div>
              <div className="uon-section-title" style={{ marginBottom: '24px' }}>
                <span className="uon-num">{member.roleTag}</span>
                <h2>about {member.name.split(' ')[0].toLowerCase()}</h2>
                <h6>{member.focus}</h6>
              </div>

              <p style={{ marginBottom: '28px' }}>{member.about}</p>

              <h4 style={{ fontSize: '13px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px', color: '#0f172a', marginBottom: '14px' }}>
                Key Responsibilities
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '28px' }}>
                {member.responsibilities.map((resp, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '14.5px', color: '#0f172a' }}>
                    <CheckCircle2 size={16} color="#2563eb" style={{ marginTop: '4px', flexShrink: 0 }} />
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>

              <h4 style={{ fontSize: '13px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px', color: '#0f172a', marginBottom: '12px' }}>
                Core Expertise
              </h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {member.skills.map((skill) => (
                  <span
                    key={skill}
                    style={{
                      padding: '6px 14px',
                      backgroundColor: '#f8fafc',
                      color: '#0f172a',
                      fontSize: '12.5px',
                      fontWeight: 600,
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Contributions */}
      <section className="uon-section uon-section-light">
        <div className="uon-container">
          <div className="uon-section-title">
            <span className="uon-num">02</span>
            <h2>ecosystem contributions</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
            {member.contributions.map((item) => (
              <div key={item.name} className="uon-card">
                <div style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', color: '#2563eb', marginBottom: '6px' }}>
                  {item.role}
                </div>
                <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '22px', color: '#0f172a', marginBottom: '8px' }}>
                  {item.name}
                </h4>
                <p style={{ fontSize: '14px' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Other Team Members */}
      <section className="uon-section">
        <div className="uon-container">
          <div className="uon-section-title">
            <span className="uon-num">03</span>
            <h2>other members</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
            {otherMembers.map((other) => (
              <Link key={other.id} to={`/team/${other.id}`} className="uon-team-card">
                <div className="uon-team-photo" style={{ height: '280px' }}>
                  <img src={other.image} alt={other.name} />
                  <div className="uon-team-photo-badge">{other.role}</div>
                </div>
                <h4>{other.name}</h4>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#2563eb', fontWeight: 600 }}>
                  <span>View Profile</span>
                  <ArrowRight size={13} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
