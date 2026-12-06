import React, { useState, useEffect, useRef, useCallback } from 'react';
import { portfolioData } from './data';
import './App.css';

// Components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Education from './components/Education';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Certificates from './components/Certificates';
import Footer from './components/Footer';
import FadeInSection from './components/shared/FadeInSection';
import Funprojects from './components/Funprojects';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [highlightedProjectId, setHighlightedProjectId] = useState(null);
  const [projectJumpRequest, setProjectJumpRequest] = useState(null);
  const highlightTimerRef = useRef(null);

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [isDarkMode]);

  useEffect(() => {
    return () => {
      if (highlightTimerRef.current) {
        clearTimeout(highlightTimerRef.current);
      }
    };
  }, []);

  const toggleTheme = () => setIsDarkMode((prev) => !prev);

  const handleJumpToProject = useCallback((projectId) => {
    const projectIndex = portfolioData.projects.findIndex((p) => p.id === projectId);
    if (projectIndex >= 0) {
      setProjectJumpRequest({ index: projectIndex, nonce: Date.now() });
    }

    const projectsSection = document.getElementById('projects');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (projectsSection) {
      projectsSection.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }

    const focusDelay = prefersReducedMotion ? 50 : 380;
    setTimeout(() => {
      const targetTitle = document.getElementById(`project-title-${projectId}`);
      targetTitle?.focus({ preventScroll: true });
    }, focusDelay);

    setHighlightedProjectId(projectId);
    if (highlightTimerRef.current) {
      clearTimeout(highlightTimerRef.current);
    }
    highlightTimerRef.current = setTimeout(() => {
      setHighlightedProjectId(null);
    }, 2600);
  }, []);

  return (
    <>
      <Navbar isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
      <div className="portfolio-container">
        <main>
          <Hero data={portfolioData} />

          <div id="experience">
            <FadeInSection>
              <Education educationList={portfolioData.education} />
            </FadeInSection>
            <FadeInSection>
              <Experience experienceList={portfolioData.experience} />
            </FadeInSection>
          </div>

          <div id="skills">
            <FadeInSection>
              <Skills skillList={portfolioData.skills} />
            </FadeInSection>
          </div>

          <div id="projects">
            <FadeInSection>
              <Projects
                projectList={portfolioData.projects}
                highlightedProjectId={highlightedProjectId}
                projectJumpRequest={projectJumpRequest}
              />
            </FadeInSection>
          </div>

          <div>
            <FadeInSection>
              <Funprojects funprojectList={portfolioData.funprojects} />
            </FadeInSection>
          </div>

          <div id="certificates">
            <FadeInSection>
              <Certificates
                certificateList={portfolioData.certificates}
                onJumpToProject={handleJumpToProject}
              />
            </FadeInSection>
          </div>
        </main>

        <FadeInSection>
          <Footer email={portfolioData.contact.email} />
        </FadeInSection>
      </div>
    </>
  );
}

export default App;
