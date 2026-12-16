import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { SEOHead } from '../components/SEOHead';
import { PageHeader } from '../components/PageHeader';
import { BLOG_POSTS, getBlogPostBySlug } from '../data/blogData';
import { Clock, ArrowLeft, ArrowRight, User, Calendar, Tag } from 'lucide-react';

const renderInlineBold = (text) => {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|https?:\/\/[^\s]+)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} style={{ color: 'var(--uon-navy)', fontWeight: 700 }}>
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return <em key={idx}>{part.slice(1, -1)}</em>;
    }
    if (/^https?:\/\//.test(part)) {
      return (
        <a
          key={idx}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: 'var(--uon-coral)', fontWeight: 600, textDecoration: 'underline' }}
        >
          {part}
        </a>
      );
    }
    return part;
  });
};

const ArticleContent = ({ content }) => {
  const blocks = content
    .trim()
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {blocks.map((block, idx) => {
        if (block.startsWith('### ')) {
          return (
            <h2
              key={idx}
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '30px',
                fontWeight: 700,
                color: 'var(--uon-navy)',
                marginTop: idx === 0 ? 0 : '12px',
                lineHeight: 1.3,
              }}
            >
              {block.slice(4)}
            </h2>
          );
        }

        if (block.startsWith('#### ')) {
          return (
            <h3
              key={idx}
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '20px',
                fontWeight: 700,
                color: 'var(--uon-coral)',
                marginTop: '8px',
              }}
            >
              {block.slice(5)}
            </h3>
          );
        }

        if (block.startsWith('> ')) {
          return (
            <blockquote
              key={idx}
              style={{
                borderLeft: '4px solid var(--uon-coral)',
                backgroundColor: 'var(--uon-light-bg)',
                padding: '20px 24px',
                fontFamily: 'var(--font-serif)',
                fontStyle: 'italic',
                fontSize: '18px',
                lineHeight: '30px',
                color: 'var(--uon-navy)',
                margin: '8px 0',
              }}
            >
              {renderInlineBold(block.slice(2))}
            </blockquote>
          );
        }

        const lines = block.split('\n').map((l) => l.trim());
        if (lines.every((l) => /^\d+\.\s/.test(l))) {
          return (
            <ol
              key={idx}
              style={{
                paddingLeft: '22px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                color: '#475569',
                fontSize: '15.5px',
                lineHeight: '28px',
              }}
            >
              {lines.map((line, i) => (
                <li key={i}>{renderInlineBold(line.replace(/^\d+\.\s/, ''))}</li>
              ))}
            </ol>
          );
        }

        if (lines.every((l) => l.startsWith('* ') || l.startsWith('- '))) {
          return (
            <ul
              key={idx}
              style={{
                paddingLeft: '22px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                color: '#475569',
                fontSize: '15.5px',
                lineHeight: '28px',
              }}
            >
              {lines.map((line, i) => (
                <li key={i}>{renderInlineBold(line.slice(2))}</li>
              ))}
            </ul>
          );
        }

        return (
          <p
            key={idx}
            style={{
              fontSize: '15.5px',
              lineHeight: '29px',
              color: '#475569',
            }}
          >
            {renderInlineBold(block)}
          </p>
        );
      })}
    </div>
  );
};

export const BlogPost = () => {
  const { slug } = useParams();
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug);
  const articleUrl = `https://mystrio.vercel.app/blog/${post.slug}`;

  return (
    <>
      <SEOHead
        title={`${post.title} | MYSTRIO Blog`}
        description={post.summary}
        keywords={post.tags.join(', ')}
        canonical={`/blog/${post.slug}`}
        ogType="article"
        publishedTime={`${post.publishedDate}T00:00:00+05:30`}
        modifiedTime={`${post.publishedDate}T00:00:00+05:30`}
        author={post.author}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: post.title,
            description: post.summary,
            url: articleUrl,
            datePublished: post.publishedDate,
            dateModified: post.publishedDate,
            articleSection: post.category,
            keywords: post.tags.join(', '),
            image: 'https://mystrio.vercel.app/logo_full.png',
            author: {
              '@type': 'Organization',
              name: post.author,
              url: 'https://mystrio.vercel.app/',
            },
            publisher: {
              '@type': 'Organization',
              name: 'MYSTRIO',
              url: 'https://mystrio.vercel.app/',
              logo: {
                '@type': 'ImageObject',
                url: 'https://mystrio.vercel.app/logo_full.png',
              },
            },
            mainEntityOfPage: {
              '@type': 'WebPage',
              '@id': articleUrl,
            },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://mystrio.vercel.app/' },
              { '@type': 'ListItem', position: 2, name: 'Insights & Blog', item: 'https://mystrio.vercel.app/blog' },
              { '@type': 'ListItem', position: 3, name: post.title, item: articleUrl },
            ],
          },
        ]}
      />

      <PageHeader
        title={post.category}
        subtitle={post.title}
        breadcrumbs={[
          { label: 'Insights', to: '/blog' },
          { label: post.title },
        ]}
      />

      <section className="uon-section">
        <div className="uon-container" style={{ maxWidth: '880px' }}>
          <Link
            to="/blog"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '13.5px',
              fontWeight: 700,
              color: 'var(--uon-navy)',
              marginBottom: '28px',
            }}
          >
            <ArrowLeft size={15} />
            <span>Back to All Articles</span>
          </Link>

          <article
            style={{
              backgroundColor: '#ffffff',
              border: '1px solid var(--uon-border)',
              borderTop: '4px solid var(--uon-coral)',
              padding: 'clamp(28px, 4vw, 52px)',
            }}
          >
            {/* Meta row */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '18px',
                fontSize: '13px',
                color: 'var(--uon-muted)',
                marginBottom: '18px',
                paddingBottom: '18px',
                borderBottom: '1px solid var(--uon-border)',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--uon-navy)', fontWeight: 600 }}>
                <User size={14} color="var(--uon-coral)" />
                {post.author}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <Calendar size={14} color="var(--uon-coral)" />
                <span>
                  Published on <time dateTime={post.publishedDate}>{post.date}</time>
                </span>
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <Clock size={14} color="var(--uon-coral)" />
                {post.readTime}
              </span>
            </div>

            <h1
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(28px, 3.6vw, 40px)',
                fontWeight: 700,
                color: 'var(--uon-coral)',
                lineHeight: 1.25,
                marginBottom: '18px',
              }}
            >
              {post.title}
            </h1>

            <p
              style={{
                fontSize: '17px',
                lineHeight: '29px',
                color: 'var(--uon-navy)',
                fontWeight: 500,
                marginBottom: '30px',
              }}
            >
              {post.summary}
            </p>

            <ArticleContent content={post.content} />

            {/* Tags */}
            <div
              style={{
                marginTop: '36px',
                paddingTop: '24px',
                borderTop: '1px solid var(--uon-border)',
                display: 'flex',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '10px',
              }}
            >
              <Tag size={15} color="var(--uon-coral)" />
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    fontSize: '12px',
                    fontWeight: 600,
                    padding: '5px 12px',
                    backgroundColor: 'var(--uon-light-bg)',
                    color: 'var(--uon-navy)',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>
        </div>
      </section>

      {/* More Articles (Internal Crawl Links for SEO) */}
      <section className="uon-section uon-section-light">
        <div className="uon-container">
          <div className="uon-section-title">
            <span className="uon-num">02</span>
            <h2>more articles</h2>
            <h6>Explore additional engineering notes and product stories from MYSTRIO.</h6>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            {relatedPosts.map((item) => (
              <Link
                key={item.id}
                to={`/blog/${item.slug}`}
                className="uon-card"
                style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', textDecoration: 'none' }}
              >
                <div>
                  <span className="uon-news-cat">{item.category} · {item.readTime}</span>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '21px', color: 'var(--uon-coral)', marginBottom: '10px', lineHeight: 1.35 }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: '13.5px', lineHeight: '23px', marginBottom: '18px' }}>{item.summary}</p>
                </div>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '13px', fontWeight: 700, color: 'var(--uon-navy)' }}>
                  <span>Read Article</span>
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
