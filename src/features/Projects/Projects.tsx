import { useState, useEffect } from 'react';
import { PROJECTS_DATA } from '../../data/portfolioData';
import type { Project } from '../../data/portfolioData';
import './Projects.css';

export const Projects = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Имитация динамической подгрузки данных
  useEffect(() => {
    const timer = setTimeout(() => {
      setProjects(PROJECTS_DATA);
      setLoading(false);
    }, 500); // Небольшая задержка для демо подгрузки

    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="projects"
      className="projects-section"
    >
      <div className="section-container">
        <h2 className="section-title">Мои проекты</h2>

        {loading ? (
          <div className="projects-loading">Загрузка проектов...</div>
        ) : (
          <div className="projects-grid">
            {projects.map((project) => (
              <div
                key={project.id}
                className="project-card"
              >
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>
                <div className="project-tech">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="tech-badge"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    Исходный код (GitHub) &rarr;
                  </a>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
