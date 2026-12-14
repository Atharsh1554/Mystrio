import React from 'react';
import { Link } from 'react-router-dom';
import { X, ExternalLink, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';

export const ProductModal = ({ product, onClose }) => {
  if (!product) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(38, 45, 87, 0.78)',
        backdropFilter: 'blur(6px)',
        zIndex: 2500,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
      }}
      onClick={onClose}
    >
      <div
        style={{
          backgroundColor: '#ffffff',
          maxWidth: '680px',
          width: '100%',
          overflow: 'hidden',
          boxShadow: '0 28px 64px rgba(38, 45, 87, 0.35)',
          position: 'relative',
          borderTop: '4px solid #2563eb',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Image */}
        <div style={{ position: 'relative', height: '240px', overflow: 'hidden', backgroundColor: '#0f172a' }}>
          <img
            src={product.image}
            alt={product.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to top, rgba(38, 45, 87, 0.85), transparent 60%)',
            }}
          />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            style={{
              position: 'absolute',
              top: '16px',
              right: '16px',
              width: '38px',
              height: '38px',
              backgroundColor: '#ffffff',
              color: '#0f172a',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <X size={18} />
          </button>

          <div style={{ position: 'absolute', bottom: '18px', left: '28px' }}>
            <span
              className={`uon-badge ${product.status === 'LIVE' ? 'uon-badge-live' : 'uon-badge-dev'}`}
              style={{ backgroundColor: '#ffffff' }}
            >
              {product.status}
            </span>
          </div>
        </div>

        {/* Body */}
        <div style={{ padding: '32px' }}>
          <div style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', color: '#1e3a8a', marginBottom: '6px' }}>
            {product.category}
          </div>
          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '30px', fontWeight: 700, color: '#2563eb', marginBottom: '12px' }}>
            {product.title}
          </h3>

          <p style={{ fontSize: '14.5px', lineHeight: '25px', color: '#64748b', marginBottom: '24px' }}>
            {product.fullDescription || product.description}
          </p>

          <div style={{ marginBottom: '28px' }}>
            <h4 style={{ fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px', color: '#0f172a', marginBottom: '14px' }}>
              Key Platform Highlights
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
              {(product.features || []).map((feat, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13.5px', color: '#0f172a' }}>
                  <CheckCircle2 size={15} color="#2563eb" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingTop: '20px',
              borderTop: '1px solid #e2e8f0',
              flexWrap: 'wrap',
              gap: '12px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#64748b' }}>
              <ShieldCheck size={16} color="#1e3a8a" />
              <span>MYSTRIO Ecosystem</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              {product.path && (
                <Link
                  to={product.path}
                  onClick={onClose}
                  className="uon-outline-btn"
                  style={{ height: '44px', padding: '0 22px' }}
                >
                  <span>Details</span>
                  <ArrowRight size={14} />
                </Link>
              )}
              {product.liveUrl ? (
                <a
                  href={product.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="uon-coral-btn"
                  style={{ height: '44px', padding: '0 22px' }}
                >
                  <span>Launch Live App</span>
                  <ExternalLink size={14} />
                </a>
              ) : (
                <span className="uon-badge uon-badge-dev" style={{ padding: '10px 18px' }}>
                  In Development
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
