import React from 'react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../components/SEOHead';
import { PageHeader } from '../components/PageHeader';
import {
  Zap, CheckCircle2, Calendar, MapPin, Bell, ShieldCheck, MessageSquare,
  BarChart3, PlusCircle, Navigation, Leaf, Play, Layers, Monitor, Sparkles, ExternalLink, ArrowRight
} from 'lucide-react';

const ICON_MAP = {
  Sparkles, Calendar, MapPin, Bell, ShieldCheck, MessageSquare,
  BarChart3, PlusCircle, Navigation, Leaf, CheckCircle2, Play,
  Layers, Zap, Monitor, Kanban: Layers,
};

export const ProductDetailView = ({ product }) => {
  if (!product) return null;

  const isLive = product.status.toLowerCase().includes('prototype') || product.status.toLowerCase().includes('live');

  return (
    <>
      <SEOHead
        title={`${product.name} by MYSTRIO | ${product.tagline}`}
        description={product.fullDescription || product.shortDescription}
        keywords={`${product.name}, ${product.name} MYSTRIO, ${product.tags.join(', ')}, MYSTRIO Technologies, ${product.tagline}`}
        canonical={product.path}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: product.name,
            url: product.liveUrl || `https://mystrio.vercel.app${product.path}`,
            description: product.fullDescription || product.shortDescription,
            applicationCategory: 'WebApplication',
            operatingSystem: 'Web',
            featureList: product.features.map((f) => f.title),
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'INR',
            },
            author: { '@type': 'Organization', name: 'MYSTRIO Technologies', url: 'https://mystrio.vercel.app/' },
            ...(product.liveUrl ? { installUrl: product.liveUrl } : {}),
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://mystrio.vercel.app/' },
              { '@type': 'ListItem', position: 2, name: 'Products', item: 'https://mystrio.vercel.app/products' },
              { '@type': 'ListItem', position: 3, name: product.name, item: `https://mystrio.vercel.app${product.path}` },
            ],
          },
        ]}
      />

      <PageHeader
        title={product.name}
        subtitle={product.tagline}
        breadcrumbs={[
          { label: 'Solutions', to: '/products' },
          { label: product.name },
        ]}
      />

      {/* 01 Concept Overview */}
      <section className="uon-section">
        <div className="uon-container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '48px', alignItems: 'start' }}>
            <div>
              <div className="uon-section-title" style={{ marginBottom: '24px' }}>
                <span className="uon-num">01</span>
                <h2>overview</h2>
                <h6>{product.shortDescription}</h6>
              </div>

              <p style={{ marginBottom: '24px' }}>{product.overview}</p>

              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
                <span className={`uon-badge ${isLive ? 'uon-badge-live' : 'uon-badge-dev'}`}>
                  {isLive ? 'LIVE PLATFORM' : 'IN DEVELOPMENT'}
                </span>
                {product.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      fontSize: '12px',
                      fontWeight: 600,
                      padding: '4px 12px',
                      backgroundColor: '#f8fafc',
                      color: '#0f172a',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="uon-card" style={{ borderTop: '4px solid #2563eb' }}>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', color: '#0f172a', marginBottom: '12px' }}>
                Platform Architecture
              </h3>
              <p style={{ fontSize: '14px', marginBottom: '20px' }}>{product.developmentPhase}</p>

              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '28px' }}>
                {(product.knownTech || []).map((tech) => (
                  <li key={tech} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', color: '#0f172a', fontWeight: 500 }}>
                    <CheckCircle2 size={16} color="#2563eb" />
                    <span>{tech}</span>
                  </li>
                ))}
              </ul>

              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                {product.liveUrl && (
                  <a
                    href={product.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="uon-coral-btn"
                  >
                    <span>Launch Live App</span>
                    <ExternalLink size={15} />
                  </a>
                )}
                <Link to="/contact" className="uon-outline-btn">
                  <span>Inquire</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 Key Features */}
      <section className="uon-section uon-section-light">
        <div className="uon-container">
          <div className="uon-section-title">
            <span className="uon-num">02</span>
            <h2>key features</h2>
            <h6>Core capabilities engineered into {product.name}.</h6>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px' }}>
            {product.features.map((feat) => {
              const IconComp = ICON_MAP[feat.icon] || Zap;
              return (
                <div key={feat.title} className="uon-card">
                  <div style={{ color: '#2563eb', marginBottom: '16px' }}>
                    <IconComp size={30} strokeWidth={1.6} />
                  </div>
                  <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#0f172a', marginBottom: '10px' }}>
                    {feat.title}
                  </h3>
                  <p style={{ fontSize: '14px', lineHeight: '24px' }}>{feat.description || feat.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
