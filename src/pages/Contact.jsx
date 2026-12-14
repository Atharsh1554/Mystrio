import React, { useState } from 'react';
import { SEOHead } from '../components/SEOHead';
import { PageHeader } from '../components/PageHeader';
import { Send, CheckCircle2, AlertCircle, Mail, Loader2, ExternalLink, MapPin, Clock } from 'lucide-react';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [formStatus, setFormStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const generateMailtoUri = () => {
    const subject = encodeURIComponent(`MYSTRIO Contact: ${formData.subject || 'General Inquiry'}`);
    const bodyText = encodeURIComponent(
`Full Name: ${formData.name}
Email Address: ${formData.email}
Subject: ${formData.subject}

Message:
${formData.message}
`
    );
    return `mailto:mystriotechnologies@gmail.com?subject=${subject}&body=${bodyText}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setFormStatus('error');
      setErrorMessage('Please fill in all required fields to submit your message.');
      return;
    }

    setFormStatus('loading');
    setErrorMessage('');

    const payload = {
      _subject: `Website Contact Form: ${formData.subject} - ${formData.name}`,
      _replyto: formData.email,
      _captcha: 'false',
      'Full Name': formData.name,
      'Email Address': formData.email,
      'Subject': formData.subject,
      'Message': formData.message,
      '_template': 'table'
    };

    try {
      const res = await fetch('https://formsubmit.co/ajax/mystriotechnologies@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (res.ok && (data.success === 'true' || data.success === true)) {
        setFormStatus('success');
      } else {
        setErrorMessage(data.message || 'Form submission could not be delivered. Please check your network or email us directly.');
        setFormStatus('error');
      }
    } catch (err) {
      console.warn('Network alert sending contact form:', err);
      setErrorMessage('Could not connect to the mail service. Please send an email directly to mystriotechnologies@gmail.com.');
      setFormStatus('error');
    }
  };

  return (
    <>
      <SEOHead
        title="Contact MYSTRIO | Technology & Innovation"
        description="Get in touch with MYSTRIO. Reach out for partnerships, investment, collaboration, or general enquiries at mystriotechnologies@gmail.com."
        canonical="/contact"
        jsonLd={[{
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: 'Contact MYSTRIO',
          url: 'https://mystrio.vercel.app/contact',
          description: 'Get in touch with MYSTRIO for partnerships, investment, collaboration, or general enquiries at mystriotechnologies@gmail.com.',
          isPartOf: { '@type': 'WebSite', name: 'MYSTRIO', url: 'https://mystrio.vercel.app/' }
        }]}
      />

      <PageHeader
        title="CONTACT"
        subtitle="Reach out for partnerships, product demos, investment discussions, or direct inquiries."
        breadcrumbs={[{ label: 'Contact' }]}
      />

      {/* 01 Say Hello! — Office & Direct Desk Info */}
      <section className="uon-section">
        <div className="uon-container">
          <div className="uon-section-title">
            <span className="uon-num">01</span>
            <h2>say hello !</h2>
            <h6>Connect directly with our founding team and engineering desk.</h6>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px', marginBottom: '56px' }}>
            <div className="uon-card">
              <Mail size={26} color="#2563eb" style={{ marginBottom: '14px' }} />
              <h4 style={{ fontSize: '13px', fontWeight: 800, letterSpacing: '1px', textTransform: 'uppercase', color: '#0f172a', marginBottom: '8px' }}>
                OFFICIAL EMAIL
              </h4>
              <p style={{ marginBottom: '8px' }}>Direct inbox for partnerships and product inquiries.</p>
              <a href="mailto:mystriotechnologies@gmail.com" style={{ fontWeight: 700, color: '#2563eb' }}>
                mystriotechnologies@gmail.com
              </a>
            </div>

            <div className="uon-card">
              <MapPin size={26} color="#2563eb" style={{ marginBottom: '14px' }} />
              <h4 style={{ fontSize: '13px', fontWeight: 800, letterSpacing: '1px', textTransform: 'uppercase', color: '#0f172a', marginBottom: '8px' }}>
                HEADQUARTERS
              </h4>
              <p>MYSTRIO Technologies, Innovation Hub, India — Building digital platforms globally.</p>
            </div>

            <div className="uon-card">
              <Clock size={26} color="#2563eb" style={{ marginBottom: '14px' }} />
              <h4 style={{ fontSize: '13px', fontWeight: 800, letterSpacing: '1px', textTransform: 'uppercase', color: '#0f172a', marginBottom: '8px' }}>
                RESPONSE HOURS
              </h4>
              <p>Monday – Friday: 09:00 – 19:00 IST<br />Saturday: 10:00 – 16:00 IST</p>
            </div>
          </div>

          {/* Contact Form Card */}
          <div style={{ backgroundColor: '#f8fafc', padding: '48px 40px', border: '1px solid var(--uon-border)' }}>
            <div className="uon-section-title" style={{ marginBottom: '32px' }}>
              <span className="uon-num">02</span>
              <h2>send a message</h2>
            </div>

            {formStatus === 'success' ? (
              <div style={{ textAlign: 'center', padding: '24px 0' }}>
                <CheckCircle2 size={48} color="#2ca549" style={{ margin: '0 auto 16px' }} />
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '28px', color: '#0f172a', marginBottom: '10px' }}>
                  Message Delivered!
                </h3>
                <p style={{ maxWidth: '520px', margin: '0 auto 24px' }}>
                  Thank you <strong>{formData.name}</strong> for reaching out to MYSTRIO. Your message
                  has been sent to <strong>mystriotechnologies@gmail.com</strong>.
                </p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
                  <a href={generateMailtoUri()} className="uon-outline-btn">
                    <ExternalLink size={15} />
                    <span>Open in Email App</span>
                  </a>
                  <button
                    type="button"
                    className="uon-coral-btn"
                    onClick={() => {
                      setFormData({ name: '', email: '', subject: '', message: '' });
                      setFormStatus('idle');
                    }}
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                {formStatus === 'error' && errorMessage && (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '14px 18px',
                      backgroundColor: 'rgba(241, 41, 60, 0.08)',
                      border: '1px solid #f1293c',
                      color: '#f1293c',
                      fontSize: '14px',
                      marginBottom: '20px',
                    }}
                  >
                    <AlertCircle size={18} />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="uon-form-row-2">
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Your Name *"
                    className="uon-input"
                    value={formData.name}
                    onChange={handleChange}
                  />
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="Your Email *"
                    className="uon-input"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>

                <div style={{ marginBottom: '18px' }}>
                  <input
                    type="text"
                    name="subject"
                    required
                    placeholder="Subject (e.g., Partnership, Demo, Inquiry) *"
                    className="uon-input"
                    value={formData.subject}
                    onChange={handleChange}
                  />
                </div>

                <div style={{ marginBottom: '24px' }}>
                  <textarea
                    name="message"
                    required
                    placeholder="Tell us about your project, partnership idea, or inquiry *"
                    className="uon-textarea"
                    value={formData.message}
                    onChange={handleChange}
                  />
                </div>

                <button
                  type="submit"
                  className="uon-coral-btn"
                  disabled={formStatus === 'loading'}
                >
                  {formStatus === 'loading' ? <Loader2 size={16} /> : <Send size={15} />}
                  <span>
                    {formStatus === 'loading'
                      ? 'Sending Message...'
                      : 'Send Message to mystriotechnologies@gmail.com'}
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
};
