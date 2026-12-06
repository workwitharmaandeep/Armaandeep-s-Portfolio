import React, { useState } from 'react';
import Section from './shared/Section';
import ProjectCard from './shared/ProjectCard';
import ProjectDetailModal from './shared/ProjectDetailModal';
import Carousel from './shared/Carousel';
import './Projects.css';

export default function Projects({
  projectList,
  highlightedProjectId,
  projectJumpRequest,
}) {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <Section title="Projects">
      <Carousel
        items={projectList}
        label="Featured projects"
        itemNoun="project"
        jumpRequest={projectJumpRequest}
        getItemKey={(project) => project.id || project.title}
        renderItem={(project) => (
          <ProjectCard
            project={project}
            isHighlighted={Boolean(project.id && highlightedProjectId === project.id)}
            onReadMore={setSelectedProject}
          />
        )}
      />

      <ProjectDetailModal
        project={selectedProject}
        titleId="project-dialog-title"
        onClose={() => setSelectedProject(null)}
      />
    </Section>
  );
}
