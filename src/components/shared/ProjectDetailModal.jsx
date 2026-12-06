import React from 'react';
import DetailModal from './DetailModal';
import { ProjectActionLinks } from './ProjectCard';

export default function ProjectDetailModal({ project, titleId, onClose }) {
  return (
    <DetailModal
      isOpen={Boolean(project)}
      onClose={onClose}
      titleId={titleId}
      title={project?.title ?? ''}
      meta="Project Overview"
    >
      {project && (
        <>
          {project.image && (
            <img
              src={project.image}
              alt={`${project.title} full preview`}
              className="detail-dialog-image detail-dialog-image--cover"
            />
          )}

          <p className="detail-dialog-description" style={{ whiteSpace: 'pre-line' }}>
            {project.description}
          </p>

          {project.tech?.length > 0 && (
            <ul
              className="project-tech-list"
              role="list"
              aria-label={`${project.title} full tech stack`}
            >
              {project.tech.map((item) => (
                <li key={item} className="project-tech-badge">
                  {item}
                </li>
              ))}
            </ul>
          )}

          <div className="detail-dialog-footer">
            <ProjectActionLinks project={project} />
          </div>
        </>
      )}
    </DetailModal>
  );
}
