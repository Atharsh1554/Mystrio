import React, { useState } from 'react';
import { SEOHead } from '../components/SEOHead';
import { PageHeader } from '../components/PageHeader';
import { Code, Brain, Layout, TrendingUp, Send, CheckCircle2, AlertCircle, Loader2, Mail, ExternalLink, X, Sparkles } from 'lucide-react';
import { submitMystrioForm, buildWhatsAppLink } from '../utils/submitForm';

export const Careers = () => {
  const [selectedRole, setSelectedRole] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    experience: '1-3 years',
    portfolio: '',
    resumeLink: '',
    coverNote: ''
  });

  const roles = [
    { id: 'fullstack', title: 'Full-Stack Software Engineer', domain: 'Engineering', type: 'Full-Time / Hybrid', desc: 'Build scalable web applications and micro-services across the MYSTRIO product suite.', icon: Code },
    { id: 'ai', title: 'AI / ML Engineer', domain: 'AI & Data Science', type: 'Full-Time / Remote', desc: 'Design intelligent models for grooming scheduling algorithms and recommendation engines.', icon: Brain },
    { id: 'design', title: 'UI/UX Product Designer', domain: 'Design', type: 'Full-Time / Hybrid', desc: 'Craft human-centric digital interfaces and spatial design systems.', icon: Layout },
    { id: 'growth', title: 'Product Growth Manager', domain: 'Operations', type: 'Full-Time / On-site', desc: 'Drive product-market validation and user acquisition for FoodShare and Broker Hub.', icon: TrendingUp },
    { id: 'general', title: 'General Application / Open Role', domain: 'All Departments', type: 'Flexible / Remote', desc: "Don't see an exact match? We're always looking for exceptional engineers, creators, and innovators.", icon: Sparkles }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleOpenModal = (role) => {
    setSelectedRole(role);
    setSubmissionSuccess(false);
    setErrorMessage('');
    setFormData({
      name: '',
      email: '',
      phone: '',
      experience: '1-3 years',
      portfolio: '',
      resumeLink: '',
      coverNote: ''
    });
  };

  const handleCloseModal = () => {
    if (isSubmitting) return;
    setSelectedRole(null);
    setSubmissionSuccess(false);
    setErrorMessage('');
  };

  const generateMailtoUri = () => {
    const roleTitle = selectedRole ? selectedRole.title : 'General Application';
    const subject = encodeURIComponent(`Career Application: ${roleTitle} - ${formData.name}`);
    const bodyText = encodeURIComponent(
`Full Name: ${formData.name}
Email Address: ${formData.email}
Phone Number: ${formData.phone || 'N/A'}
Position Applied For: ${roleTitle}
Experience Level: ${formData.experience}
Portfolio / GitHub / LinkedIn: ${formData.portfolio}
Resume Link: ${formData.resumeLink || 'N/A'}

Cover Note / Message:
${formData.coverNote || 'N/A'}
`
    );
    return `mailto:mystriotechnologies@gmail.com?subject=${subject}&body=${bodyText}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');

    const roleTitle = selectedRole ? selectedRole.title : 'General Application';

    const result = await submitMystrioForm({
      subject: `New Job Application: ${roleTitle} - ${formData.name}`,
      replyTo: formData.email,
      fields: {
        'Applicant Name': formData.name,
        'Applicant Email': formData.email,
        'Applicant Phone': formData.phone || 'N/A',
        'Position Applied': roleTitle,
        'Experience Level': formData.experience,
        'Portfolio / LinkedIn / GitHub': formData.portfolio,
        'Resume / CV Link': formData.resumeLink || 'N/A',
        'Cover Note': formData.coverNote || 'N/A',
      },
    });

    if (result.ok) {
      setSubmissionSuccess(true);
    } else {
      setErrorMessage(result.message);
    }
    setIsSubmitting(false);
  };

  return (
    <>
      <SEOHead
        title="Careers at MYSTRIO Technologies | Engineering, AI & Design Roles"
        description="Join MYSTRIO Technologies and build the future of digital products. Explore open roles in Full-Stack Engineering, AI/ML, UI/UX Design, and Product Growth."
        keywords="MYSTRIO Careers, MYSTRIO Jobs, Software Engineer Jobs India, AI Engineer, UI UX Designer, MYSTRIO Technologies"
        canonical="/careers"
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: 'Careers at MYSTRIO Technologies',
            url: 'https://mystrio.vercel.app/careers',
            description: 'Explore open engineering, AI, design, and growth roles at MYSTRIO Technologies.',
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://mystrio.vercel.app/' },
              { '@type': 'ListItem', position: 2, name: 'Careers', item: 'https://mystrio.vercel.app/careers' },
            ],
          },
        ]}
      />

      <PageHeader
        title="CAREERS"
        subtitle="Join our team of engineers, AI builders, and designers creating high-impact digital platforms."
        breadcrumbs={[{ label: 'Company', to: '/about' }, { label: 'Careers' }]}
      />

      <section className="uon-section">
        <div className="uon-container">
          <div className="uon-section-title">
            <span className="uon-num">01</span>
            <h2>open positions</h2>
            <h6>Select a position below to submit your application directly to mystriotechnologies@gmail.com.</h6>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            {roles.map((role) => {
              const Icon = role.icon;
              return (
                <div
                  key={role.id}
                  className="uon-card"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '24px',
                    padding: '30px 34px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '20px', maxWidth: '720px' }}>
                    <div style={{ color: '#2563eb', marginTop: '4px', flexShrink: 0 }}>
                      <Icon size={28} strokeWidth={1.6} />
                    </div>
                    <div>
                      <div style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', color: '#1e3a8a', marginBottom: '4px' }}>
                        {role.domain} · {role.type}
                      </div>
                      <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', color: '#0f172a', marginBottom: '6px' }}>
                        {role.title}
                      </h3>
                      <p style={{ fontSize: '14px', lineHeight: '24px' }}>{role.desc}</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="uon-coral-btn"
                    onClick={() => handleOpenModal(role)}
                  >
                    <span>Apply Now</span>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Direct Email Banner */}
          <div
            style={{
              marginTop: '56px',
              backgroundColor: '#1e3a8a',
              color: '#ffffff',
              padding: '44px 36px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '24px',
            }}
          >
            <div>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '28px', color: '#ffffff', marginBottom: '8px' }}>
                Prefer to send a direct email?
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.82)', fontSize: '14.5px' }}>
                Email your resume, portfolio, or proposal directly to our hiring desk.
              </p>
            </div>
            <a
              href="mailto:mystriotechnologies@gmail.com?subject=Direct%20Career%20Inquiry%20-%20MYSTRIO"
              className="uon-submit-white"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}
            >
              <Mail size={16} />
              <span>mystriotechnologies@gmail.com</span>
            </a>
          </div>
        </div>
      </section>

      {/* Application Modal */}
      {selectedRole && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 2500,
            backgroundColor: 'rgba(38, 45, 87, 0.8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
          }}
          onClick={handleCloseModal}
        >
          <div
            style={{
              backgroundColor: '#ffffff',
              maxWidth: '640px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              padding: '38px',
              position: 'relative',
              borderTop: '4px solid #2563eb',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={handleCloseModal}
              aria-label="Close application modal"
              style={{
                position: 'absolute',
                top: '18px',
                right: '18px',
                background: 'none',
                border: 'none',
                color: '#0f172a',
                cursor: 'pointer',
              }}
            >
              <X size={22} />
            </button>

            <div style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', color: '#1e3a8a', marginBottom: '6px' }}>
              {selectedRole.domain} · {selectedRole.type}
            </div>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '28px', color: '#2563eb', marginBottom: '24px' }}>
              {selectedRole.title}
            </h3>

            {submissionSuccess ? (
              <div style={{ textAlign: 'center', padding: '16px 0' }}>
                <CheckCircle2 size={46} color="#2ca549" style={{ margin: '0 auto 16px' }} />
                <h4 style={{ fontSize: '22px', fontWeight: 700, color: '#0f172a', marginBottom: '10px' }}>
                  Application Submitted!
                </h4>
                <p style={{ marginBottom: '24px' }}>
                  Thank you <strong>{formData.name}</strong>! Your application for{' '}
                  <strong>{selectedRole.title}</strong> has been routed to{' '}
                  <strong>mystriotechnologies@gmail.com</strong>.
                </p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
                  <a href={generateMailtoUri()} className="uon-outline-btn" style={{ height: '44px', padding: '0 20px' }}>
                    <ExternalLink size={15} />
                    <span>Open Email Backup</span>
                  </a>
                  <button type="button" onClick={handleCloseModal} className="uon-coral-btn" style={{ height: '44px', padding: '0 24px' }}>
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                {errorMessage && (
                  <div
                    style={{
                      padding: '14px 16px',
                      backgroundColor: 'rgba(241, 41, 60, 0.08)',
                      border: '1px solid #f1293c',
                      color: '#b91c1c',
                      fontSize: '13.5px',
                      marginBottom: '18px',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                      <AlertCircle size={18} style={{ flexShrink: 0 }} />
                      <span>{errorMessage}</span>
                    </div>
                    <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                      <a
                        href={generateMailtoUri()}
                        className="uon-outline-btn"
                        style={{ height: '38px', padding: '0 14px', fontSize: '12px' }}
                      >
                        <Mail size={14} />
                        <span>Send via Email App</span>
                      </a>
                      <a
                        href={buildWhatsAppLink(
                          `Hi MYSTRIO, I'm applying for ${selectedRole.title}.\nName: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone || 'N/A'}\nPortfolio: ${formData.portfolio}\nResume: ${formData.resumeLink || 'N/A'}`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="uon-coral-btn"
                        style={{ height: '38px', padding: '0 14px', fontSize: '12px', backgroundColor: '#25d366', borderColor: '#25d366' }}
                      >
                        <span>Send via WhatsApp</span>
                      </a>
                    </div>
                  </div>
                )}

                <div className="uon-form-row-2">
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Full Name *"
                    className="uon-input"
                    value={formData.name}
                    onChange={handleInputChange}
                  />
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="Email Address *"
                    className="uon-input"
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="uon-form-row-2">
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    className="uon-input"
                    value={formData.phone}
                    onChange={handleInputChange}
                  />
                  <select
                    name="experience"
                    className="uon-select"
                    value={formData.experience}
                    onChange={handleInputChange}
                  >
                    <option value="Student / Intern">Student / Intern</option>
                    <option value="0-1 years">0-1 years</option>
                    <option value="1-3 years">1-3 years</option>
                    <option value="3-5 years">3-5 years</option>
                    <option value="5+ years">5+ years</option>
                  </select>
                </div>

                <div style={{ marginBottom: '18px' }}>
                  <input
                    type="url"
                    name="portfolio"
                    required
                    placeholder="Portfolio / GitHub / LinkedIn URL *"
                    className="uon-input"
                    value={formData.portfolio}
                    onChange={handleInputChange}
                  />
                </div>

                <div style={{ marginBottom: '18px' }}>
                  <input
                    type="url"
                    name="resumeLink"
                    placeholder="Resume / CV Link (Google Drive, Dropbox, etc.)"
                    className="uon-input"
                    value={formData.resumeLink}
                    onChange={handleInputChange}
                  />
                </div>

                <div style={{ marginBottom: '22px' }}>
                  <textarea
                    name="coverNote"
                    placeholder="Cover Note — tell us why you'd love to build with MYSTRIO..."
                    className="uon-textarea"
                    value={formData.coverNote}
                    onChange={handleInputChange}
                  />
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                  <button type="button" onClick={handleCloseModal} className="uon-outline-btn" disabled={isSubmitting}>
                    Cancel
                  </button>
                  <button type="submit" className="uon-coral-btn" disabled={isSubmitting}>
                    {isSubmitting ? <Loader2 size={16} /> : <Send size={15} />}
                    <span>{isSubmitting ? 'Submitting...' : 'Submit Application'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
};
