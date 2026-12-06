import React, { useState } from 'react';
import Section from './shared/Section';
import ProjectCard from './shared/ProjectCard';
import ProjectDetailModal from './shared/ProjectDetailModal';
import './Projects.css';

export default function Funprojects({ funprojectList }) {
  const [selectedProject, setSelectedProject] = useState(null);
  const isSingle = funprojectList.length === 1;

  return (
    <Section title="Funprojects">
      <div className={`funprojects-grid${isSingle ? ' funprojects-grid--single' : ''}`}>
        {funprojectList.map((funproject) => (
          <ProjectCard
            key={funproject.id || funproject.title}
            project={funproject}
            onReadMore={setSelectedProject}
          />
        ))}
      </div>

      <ProjectDetailModal
        project={selectedProject}
        titleId="funproject-dialog-title"
        onClose={() => setSelectedProject(null)}
      />
    </Section>
  );
}
