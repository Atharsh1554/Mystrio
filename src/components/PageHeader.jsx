import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Printer } from 'lucide-react';

export const PageHeader = ({ title, subtitle, breadcrumbs = [] }) => {
  return (
    <section className="uon-page-header">
      <div className="uon-container uon-page-header-inner">
        <div>
          <nav className="uon-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            {breadcrumbs.map((crumb, index) => (
              <React.Fragment key={index}>
                <ChevronRight size={13} />
                {crumb.to ? (
                  <Link to={crumb.to}>{crumb.label}</Link>
                ) : (
                  <span style={{ color: 'rgba(255,255,255,0.75)' }}>{crumb.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>

          <h1>{title}</h1>
          {subtitle && <p>{subtitle}</p>}
        </div>

        <button
          type="button"
          className="uon-print-btn"
          onClick={() => window.print()}
        >
          <Printer size={15} />
          <span>Print Page</span>
        </button>
      </div>
    </section>
  );
};
