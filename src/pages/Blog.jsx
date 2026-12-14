import React, { useState } from 'react';
import { SEOHead } from '../components/SEOHead';
import { PageHeader } from '../components/PageHeader';
import { BLOG_POSTS } from '../data/blogData';
import { Clock, ArrowRight, X } from 'lucide-react';

export const Blog = () => {
  const [selectedPost, setSelectedPost] = useState(null);

  return (
    <>
      <SEOHead
        title="MYSTRIO Blog | Technology & Innovation"
        description="Read engineering insights, product spotlights, and technology perspectives from the MYSTRIO team."
        canonical="/blog"
        jsonLd={[{
          '@context': 'https://schema.org',
          '@type': 'Blog',
          name: 'MYSTRIO Blog',
          url: 'https://mystrio.vercel.app/blog',
          description: 'Engineering insights, product spotlights, and technology perspectives from the MYSTRIO team.',
          publisher: { '@type': 'Organization', name: 'MYSTRIO', url: 'https://mystrio.vercel.app/' }
        }]}
      />

      <PageHeader
        title="INSIGHTS & NEWS"
        subtitle="Perspectives on building multi-product technology ecosystems, practical AI integration, and zero-waste community platforms."
        breadcrumbs={[{ label: 'Insights' }]}
      />

      <section className="uon-section uon-section-light">
        <div className="uon-container">
          <div className="uon-section-title">
            <span className="uon-num">01</span>
            <h2>latest articles</h2>
            <h6>Click any article below to read the full engineering breakdown.</h6>
          </div>

          <div className="uon-news-grid">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.id}
                className="uon-news-card"
                style={{ cursor: 'pointer' }}
                onClick={() => setSelectedPost(post)}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <span className="uon-news-cat" style={{ marginBottom: 0 }}>{post.category}</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: '#64748b' }}>
                      <Clock size={12} />
                      {post.readTime}
                    </span>
                  </div>
                  <h4>{post.title}</h4>
                  <span className="uon-news-date">{post.author} · {post.date}</span>
                  <p>{post.summary}</p>
                </div>

                <div>
                  <span className="uon-circle-arrow" aria-label={`Read ${post.title}`}>
                    <ArrowRight size={16} />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Reader Modal */}
      {selectedPost && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 2500,
            backgroundColor: 'rgba(38, 45, 87, 0.8)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
          }}
          onClick={() => setSelectedPost(null)}
        >
          <div
            style={{
              backgroundColor: '#ffffff',
              maxWidth: '760px',
              width: '100%',
              maxHeight: '85vh',
              overflowY: 'auto',
              padding: '44px 40px',
              position: 'relative',
              borderTop: '4px solid #2563eb',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedPost(null)}
              aria-label="Close article"
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                background: 'none',
                border: 'none',
                color: '#0f172a',
                cursor: 'pointer',
              }}
            >
              <X size={24} />
            </button>

            <div style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', color: '#1e3a8a', marginBottom: '8px' }}>
              {selectedPost.category} · {selectedPost.readTime}
            </div>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '32px', color: '#2563eb', lineHeight: 1.25, marginBottom: '12px' }}>
              {selectedPost.title}
            </h2>
            <div style={{ fontSize: '13px', fontWeight: 700, color: '#0f172a', marginBottom: '26px', paddingBottom: '18px', borderBottom: '1px solid #e2e8f0' }}>
              By {selectedPost.author} · {selectedPost.date}
            </div>

            <div style={{ fontSize: '15px', lineHeight: '28px', color: '#0f172a', whiteSpace: 'pre-line' }}>
              <p style={{ marginBottom: '18px', color: '#0f172a', fontWeight: 500 }}>{selectedPost.summary}</p>
              <div style={{ color: '#5b6378' }}>{selectedPost.content.replace(/[#*`]/g, '')}</div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
