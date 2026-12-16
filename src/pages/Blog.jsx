import React from 'react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../components/SEOHead';
import { PageHeader } from '../components/PageHeader';
import { BLOG_POSTS } from '../data/blogData';
import { Clock, ArrowRight } from 'lucide-react';

export const Blog = () => {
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
          publisher: { '@type': 'Organization', name: 'MYSTRIO', url: 'https://mystrio.vercel.app/' },
          blogPost: BLOG_POSTS.map((post) => ({
            '@type': 'BlogPosting',
            headline: post.title,
            description: post.summary,
            url: `https://mystrio.vercel.app/blog/${post.slug}`,
            datePublished: post.publishedDate,
            author: { '@type': 'Organization', name: post.author },
          })),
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
            <h6>Select any article below to read the full engineering breakdown.</h6>
          </div>

          <div className="uon-news-grid">
            {BLOG_POSTS.map((post) => (
              <article key={post.id} className="uon-news-card">
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <span className="uon-news-cat" style={{ marginBottom: 0 }}>{post.category}</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: '#9aa0ae' }}>
                      <Clock size={12} />
                      {post.readTime}
                    </span>
                  </div>
                  <h4>
                    <Link
                      to={`/blog/${post.slug}`}
                      style={{ color: 'inherit', textDecoration: 'none' }}
                    >
                      {post.title}
                    </Link>
                  </h4>
                  <span className="uon-news-date">
                    Published <time dateTime={post.publishedDate}>{post.date}</time> · {post.author}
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
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
