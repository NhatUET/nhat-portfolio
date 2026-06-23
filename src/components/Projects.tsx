import { ArrowRight, X } from "lucide-react";
import { useEffect, useState } from "react";
import Section from "./Section";
import { useLanguage } from "../context/LanguageContext";
import { copy, projects, type Project } from "../data";

export default function Projects() {
  const { language } = useLanguage();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    if (!selectedProject) {
      return undefined;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProject]);

  return (
    <Section
      id="projects"
      eyebrow={copy.projects.eyebrow[language]}
      title={copy.projects.title[language]}
    >
      <div className="projectsGrid">
        {projects.map((project) => {
          const Icon = project.icon;

          return (
            <button
              className="projectCard"
              key={project.title.en}
              type="button"
              onClick={() => setSelectedProject(project)}
              aria-label={`${copy.projects.openDetails[language]}: ${project.title[language]}`}
            >
              <div className={`projectVisual ${project.imageClass}`}>
                <Icon size={40} />
                <span>{project.metric}</span>
              </div>
              <div className="projectBody">
                <div className="projectTitleRow">
                  <h3>{project.title[language]}</h3>
                  <ArrowRight size={18} />
                </div>
                <p>{project.description[language]}</p>
                <div className="techStack">
                  {project.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
                <span className="projectDetailsCta">
                  {copy.projects.openDetails[language]}
                  <ArrowRight size={16} />
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {selectedProject ? (
        <div
          className="projectModalOverlay"
          role="presentation"
          onMouseDown={() => setSelectedProject(null)}
        >
          <article
            className="projectModal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <button
              className="modalCloseButton"
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label={copy.projects.closeLabel[language]}
              title={copy.projects.closeLabel[language]}
            >
              <X size={20} />
            </button>

            <div className={`projectModalVisual ${selectedProject.imageClass}`}>
              <selectedProject.icon size={44} />
              <span>{selectedProject.metric}</span>
            </div>

            <div className="projectModalContent">
              <h3 id="project-modal-title">{selectedProject.title[language]}</h3>
              <p>{selectedProject.description[language]}</p>

              <div className="projectModalSection">
                <strong>{copy.projects.roleLabel[language]}</strong>
                <p>{selectedProject.role[language]}</p>
              </div>

              <div className="projectModalSection">
                <strong>{copy.projects.workLabel[language]}</strong>
                <ul>
                  {selectedProject.highlights.map((highlight) => (
                    <li key={highlight.en}>{highlight[language]}</li>
                  ))}
                </ul>
              </div>

              <div className="projectModalSection">
                <strong>{copy.projects.outcomeLabel[language]}</strong>
                <p>{selectedProject.outcome[language]}</p>
              </div>

              <div className="projectModalSection">
                <strong>{copy.projects.stackLabel[language]}</strong>
                <div className="techStack">
                  {selectedProject.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        </div>
      ) : null}
    </Section>
  );
}
