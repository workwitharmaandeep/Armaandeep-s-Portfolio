import React from 'react';
import './ProjectCard.css';

export function ProjectActionLinks({ project }) {
  const hasSplitRepos = Boolean(project.github && project.backendGithub);

  return (
    <>
      {project.link && (
        <a
          href={project.link}
          className="project-link project-link--primary"
          target="_blank"
          rel="noreferrer"
          aria-label={`View live app for ${project.title}`}
        >
          Live App ↗
        </a>
      )}
      {project.github && (
        <a
          href={project.github}
          className="project-link"
          target="_blank"
          rel="noreferrer"
          aria-label={
            hasSplitRepos
              ? `View frontend GitHub repository for ${project.title}`
              : `View GitHub repository for ${project.title}`
          }
        >
          {hasSplitRepos ? 'Frontend Repo ↗' : 'GitHub ↗'}
        </a>
      )}
      {project.backendGithub && (
        <a
          href={project.backendGithub}
          className="project-link"
          target="_blank"
          rel="noreferrer"
          aria-label={`View backend GitHub repository for ${project.title}`}
        >
          Backend Repo ↗
        </a>
      )}
    </>
  );
}

export default function ProjectCard({
  project,
  isHighlighted = false,
  onReadMore,
}) {
  const visibleTech = project.tech?.slice(0, 4) ?? [];
  const extraTechCount = Math.max(0, (project.tech?.length ?? 0) - 4);

  return (
    <article
      id={project.id ? `project-${project.id}` : undefined}
      className={`project-card${isHighlighted ? ' is-highlighted' : ''}`}
    >
      {project.image && (
        <button
          type="button"
          className="project-preview-btn"
          onClick={() => onReadMore?.(project)}
          aria-label={`Open full details for ${project.title}`}
        >
          <img
            src={project.image}
            alt={`${project.title} preview`}
            className="project-thumbnail"
            loading="lazy"
          />
        </button>
      )}

      <h4
        id={project.id ? `project-title-${project.id}` : undefined}
        tabIndex={project.id ? -1 : undefined}
      >
        {project.title}
      </h4>

      <div className="project-body">
        <div className="project-summary">
          <p className="project-description">{project.description}</p>
          <button
            type="button"
            className="card-read-more"
            onClick={() => onReadMore?.(project)}
            aria-label={`Read more about ${project.title}`}
          >
            Read more
          </button>
        </div>

        {visibleTech.length > 0 && (
          <ul
            className="project-tech-list"
            role="list"
            aria-label={`${project.title} technologies`}
          >
            {visibleTech.map((item) => (
              <li key={item} className="project-tech-badge">
                {item}
              </li>
            ))}
            {extraTechCount > 0 && (
              <li className="project-tech-badge project-tech-badge--more">
                +{extraTechCount}
              </li>
            )}
          </ul>
        )}
      </div>

      <footer className="project-actions">
        <ProjectActionLinks project={project} />
      </footer>
    </article>
  );
}
