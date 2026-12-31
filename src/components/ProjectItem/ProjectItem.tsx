import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { type Project } from '@data/projects';

import styles from './ProjectItem.module.scss';

gsap.registerPlugin(ScrollTrigger);

interface ProjectItemProps {
  project: Project;
  onSelect: (project: Project) => void;
}

function ProjectItem({ project, onSelect }: ProjectItemProps) {
  const { t } = useTranslation();
  const cardRef = useRef<HTMLButtonElement>(null);
  const title = t(project.title);
  const thumbnail = project.media[0];
  const date = project.dates.end.year === -1
    ? t('projects.work_in_progress')
    : project.dates.start.year === project.dates.end.year
      ? `${project.dates.end.year}`
      : `${project.dates.start.year}-${project.dates.end.year}`;

  useGSAP(() => {
    const card = cardRef.current;
    if (!card) return;

    const columnIndex = Array.from(card.parentElement?.children ?? [])
      .filter(sibling =>
        sibling instanceof HTMLElement &&
        sibling.offsetTop === card.offsetTop &&
        sibling.offsetLeft < card.offsetLeft
      )
      .length;

    gsap.from(card, {
      opacity: 0,
      delay: columnIndex * 0.15,
      duration: 1,
      ease: 'power1.out',
      scrollTrigger: {
        trigger: card,
        start: 'top 90%'
      }
    });
  }, { scope: cardRef });

  return (
    <button
      className={styles['project-card']}
      type="button"
      ref={cardRef}
      onClick={() => onSelect(project)}
      aria-label={`${title} — ${t('projects.open_project')}`}
    >
      <img
        className={styles['project-thumbnail']}
        src={thumbnail.poster ?? thumbnail.url}
        alt=""
        loading="lazy"
      />
      <span className={styles['project-overlay']}>
        <span className={styles['project-title']}>{title}</span>
        <span className={styles['project-date']}>{date}</span>
      </span>
    </button>
  );
}

export default ProjectItem;
