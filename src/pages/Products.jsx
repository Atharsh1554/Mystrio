import React from 'react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../components/SEOHead';
import { PageHeader } from '../components/PageHeader';
import { PRODUCT_LIST } from '../data/productsData';
import { ArrowRight, ExternalLink } from 'lucide-react';
import groomerImg from '../assets/groomer_preview.jpg';
import brokerhubImg from '../assets/brokerhub_preview.jpg';
import foodshareImg from '../assets/foodshare_preview.jpg';
import remixImg from '../assets/remix_preview.jpg';

const PREVIEW_MAP = {
  groomer: groomerImg,
  'broker-hub': brokerhubImg,
  foodshare: foodshareImg,
  remix: remixImg,
};

export const Products = () => {
  return (
    <>
      <SEOHead
        title="MYSTRIO Projects & Products | BrokerHub, Groomer, FoodShare & Remix"
        description="Explore MYSTRIO Technologies' digital product portfolio — BrokerHub multi-seller e-commerce marketplace, Groomer AI booking, FoodShare waste-reduction network, and Remix streaming."
        keywords="MYSTRIO Projects, MYSTRIO Products, BrokerHub, Hendrix BrokerHub, Groomer AI, FoodShare, Remix, MYSTRIO Technologies"
        canonical="/products"
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'MYSTRIO Projects & Products',
            url: 'https://mystrio.vercel.app/products',
            description: "Explore MYSTRIO's digital product ecosystem — GROOMER, BROKER HUB, FOODSHARE, and REMIX.",
            isPartOf: { '@type': 'WebSite', name: 'MYSTRIO', url: 'https://mystrio.vercel.app/' },
            mainEntity: {
              '@type': 'ItemList',
              itemListElement: PRODUCT_LIST.map((p, idx) => ({
                '@type': 'ListItem',
                position: idx + 1,
                item: {
                  '@type': 'SoftwareApplication',
                  name: p.name,
                  description: p.shortDescription,
                  url: `https://mystrio.vercel.app${p.path}`,
                  applicationCategory: 'WebApplication',
                  operatingSystem: 'Web',
                },
              })),
            },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://mystrio.vercel.app/' },
              { '@type': 'ListItem', position: 2, name: 'Projects & Products', item: 'https://mystrio.vercel.app/products' },
            ],
          },
        ]}
      />

      <PageHeader
        title="SOLUTIONS & PRODUCTS"
        subtitle="Different problems. Different products. One unified technology vision."
        breadcrumbs={[{ label: 'Solutions' }]}
      />

      <section className="uon-section">
        <div className="uon-container">
          <div className="uon-section-title">
            <span className="uon-num">01</span>
            <h2>product ecosystem</h2>
            <h6>
              Every platform in the MYSTRIO portfolio is engineered to eliminate real-world
              friction with clean interfaces and practical AI.
            </h6>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '30px' }}>
            {PRODUCT_LIST.map((prod) => {
              const isLive = prod.status.toLowerCase().includes('live');
              return (
                <article
                  key={prod.id}
                  style={{
                    border: '1px solid var(--uon-border)',
                    backgroundColor: '#ffffff',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <div style={{ position: 'relative', height: '240px', overflow: 'hidden', backgroundColor: '#0f172a' }}>
                    <img
                      src={PREVIEW_MAP[prod.id]}
                      alt={prod.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <div style={{ position: 'absolute', top: '16px', left: '16px' }}>
                      <span
                        className={`uon-badge ${isLive ? 'uon-badge-live' : 'uon-badge-dev'}`}
                        style={{ backgroundColor: '#ffffff' }}
                      >
                        {isLive ? 'LIVE PLATFORM' : 'IN DEVELOPMENT'}
                      </span>
                    </div>
                  </div>

                  <div style={{ padding: '32px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                    <div style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', color: '#1e3a8a', marginBottom: '6px' }}>
                      {prod.tagline}
                    </div>
                    <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '28px', color: '#2563eb', marginBottom: '12px' }}>
                      {prod.name}
                    </h2>
                    <p style={{ fontSize: '14px', lineHeight: '24px', marginBottom: '20px', flexGrow: 1 }}>
                      {prod.fullDescription}
                    </p>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
                      {prod.tags.map((tag) => (
                        <span
                          key={tag}
                          style={{
                            fontSize: '11.5px',
                            fontWeight: 600,
                            padding: '4px 10px',
                            backgroundColor: '#f8fafc',
                            color: '#0f172a',
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: 'auto' }}>
                      {prod.liveUrl && (
                        <a
                          href={prod.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="uon-coral-btn"
                          style={{ flex: '1 1 160px', height: '46px', padding: '0 20px' }}
                        >
                          <span>Launch Live</span>
                          <ExternalLink size={14} />
                        </a>
                      )}
                      <Link
                        to={prod.path}
                        className="uon-outline-btn"
                        style={{ flex: '1 1 140px', height: '46px', padding: '0 20px' }}
                      >
                        <span>Overview</span>
                        <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
