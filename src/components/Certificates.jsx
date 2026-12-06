import React, { useState } from 'react';
import Section from './shared/Section';
import Carousel from './shared/Carousel';
import DetailModal from './shared/DetailModal';
import './Certificates.css';

export default function Certificates({ certificateList, onJumpToProject }) {
  const [selectedCert, setSelectedCert] = useState(null);

  const handleSolutionJump = (event, projectId, fromModal = false) => {
    event.preventDefault();
    if (fromModal) {
      setSelectedCert(null);
      // Wait for <dialog>.close() focus restoration before scrolling to #projects
      setTimeout(() => {
        onJumpToProject?.(projectId);
      }, 60);
      return;
    }
    onJumpToProject?.(projectId);
  };

  return (
    <Section title="Certificates">
      <Carousel
        items={certificateList}
        label="Certificates and achievements"
        itemNoun="certificate"
        getItemKey={(cert) => cert.id}
        renderItem={(cert) => (
          <article className="certificate-card">
            <button
              type="button"
              className="certificate-preview-btn"
              onClick={() => setSelectedCert(cert)}
              aria-label={`Open certificate details for ${cert.title}`}
            >
              <img
                src={cert.image}
                alt={`${cert.title} certificate`}
                className="certificate-thumbnail"
                loading="lazy"
              />
            </button>

            <header className="certificate-header">
              <div className="certificate-meta">
                <span className="certificate-badge">{cert.type}</span>
                <span className="certificate-date">{cert.date}</span>
              </div>
              <h4>{cert.title}</h4>
              <p className="certificate-issuer">{cert.issuer}</p>
            </header>

            <div className="certificate-summary">
              <p className="certificate-description">{cert.description}</p>
              <button
                type="button"
                className="card-read-more"
                onClick={() => setSelectedCert(cert)}
                aria-label={`Read more about ${cert.title}`}
              >
                Read more
              </button>
            </div>

            <footer className="certificate-actions">
              {cert.solutionProject && (
                <a
                  href={`#project-${cert.solutionProject.id}`}
                  className="certificate-solution-link"
                  onClick={(e) => handleSolutionJump(e, cert.solutionProject.id)}
                >
                  Solution App: {cert.solutionProject.name} →
                </a>
              )}
              <button
                type="button"
                className="certificate-zoom-btn"
                onClick={() => setSelectedCert(cert)}
                aria-label={`View certificate image for ${cert.title}`}
              >
                View Certificate
              </button>
            </footer>
          </article>
        )}
      />

      <DetailModal
        isOpen={Boolean(selectedCert)}
        onClose={() => setSelectedCert(null)}
        titleId="cert-dialog-title"
        title={selectedCert?.title ?? ''}
        meta={selectedCert ? `${selectedCert.type} · ${selectedCert.date}` : ''}
      >
        {selectedCert && (
          <>
            <img
              src={selectedCert.image}
              alt={`${selectedCert.title} certificate full view`}
              className="detail-dialog-image detail-dialog-image--contain"
            />
            <p className="detail-dialog-subtitle">{selectedCert.issuer}</p>
            <p className="detail-dialog-description">{selectedCert.description}</p>

            {selectedCert.solutionProject && (
              <div className="detail-dialog-footer">
                <a
                  href={`#project-${selectedCert.solutionProject.id}`}
                  className="certificate-solution-link"
                  onClick={(e) => handleSolutionJump(e, selectedCert.solutionProject.id, true)}
                >
                  Go to Solution App: {selectedCert.solutionProject.name} →
                </a>
              </div>
            )}
          </>
        )}
      </DetailModal>
    </Section>
  );
}
