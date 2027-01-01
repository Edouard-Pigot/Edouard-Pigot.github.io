import styles from './ProjectsSection.module.scss';

import ProjectItem from '@/components/ProjectItem/ProjectItem';
import MediaCarousel from '@/components/MediaCarousel/MediaCarousel';
import TechStack from '@/components/TechStack/TechStack';
import Button from '@/components/Button/Button';

import { projects } from '@data/projects';
import { type Project } from '@data/projects';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

function ProjectDetails({ project, onClose }: { project: Project; onClose: () => void }) {
  const { t } = useTranslation();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = `project-title-${project.id}`;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const rootOverflow = document.documentElement.style.overflow;
    const bodyOverflow = document.body.style.overflow;

    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    if (!dialog.open) dialog.showModal();

    return () => {
      document.documentElement.style.overflow = rootOverflow;
      document.body.style.overflow = bodyOverflow;
    };
  }, []);

  const isWorkInProgress = project.dates.end.year === -1;
  const date = isWorkInProgress
    ? t('projects.work_in_progress')
    : project.dates.start.year === project.dates.end.year
      ? `${project.dates.end.year}`
      : `${project.dates.start.year}-${project.dates.end.year}`;

  return (
    <dialog
      className={styles['project-dialog']}
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={event => {
        if (event.target === event.currentTarget) dialogRef.current?.close();
      }}
    >
      <div className={styles['project-dialog-content']}>
        <div className={styles['project-dialog-media']}>
          <MediaCarousel media={project.media} />
        </div>
        <div className={styles['project-dialog-details']}>
          <div className={styles['project-dialog-header']}>
            <div>
              <h4 id={titleId}>{t(project.title)}</h4>
              <p className={styles['project-dialog-date']}>{date}</p>
            </div>
            <Button
              className={styles['project-dialog-close']}
              type="button"
              aria-label={t('projects.close_details')}
              autoFocus
              onClick={() => dialogRef.current?.close()}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 5l14 14M19 5L5 19" />
              </svg>
            </Button>
          </div>
          <p className={styles['project-dialog-description']}>{t(project.description)}</p>
          {project.techStack.length > 0 && <TechStack techStack={project.techStack} />}
          {project.link && (
            <Button className={styles['project-dialog-link']}>
              <a href={project.link} target="_blank" rel="noopener noreferrer">
                <p>{t('projects.details_button')}</p>
                <svg xmlns="http://www.w3.org/2000/svg" height="18px" viewBox="0 -960 960 960" width="24px" aria-hidden="true">
                  <path d="M200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h280v80H200v560h560v-280h80v280q0 33-23.5 56.5T760-120H200Zm188-212-56-56 372-372H560v-80h280v280h-80v-144L388-332Z"/>
                </svg>
              </a>
            </Button>
          )}
        </div>
      </div>
    </dialog>
  );
}

function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <>
      <div id={styles['projects-grid']}>
        {projects.slice().reverse().map(project => (
          <ProjectItem key={project.id} project={project} onSelect={setSelectedProject} />
        ))}
      </div>
      {selectedProject && (
        <ProjectDetails
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </>
  )
}

export default ProjectsSection;