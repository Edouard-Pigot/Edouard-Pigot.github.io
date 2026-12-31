import styles from './HeroSection.module.scss'

import Section from '@components/Section/Section';
import { VolumetricContainer } from '../VolumetricContainer/VolumetricContainer';
import TankModel from '../TankModel/TankModel';

import { useTranslation } from 'react-i18next';

function HeroSection() {
  const { t } = useTranslation();

  let chevronSVG = (
    <svg className={styles.chevron} width="100%" height="100%" viewBox="0 0 200 100" xmlns="http://www.w3.org/2000/svg">
      <path d="M 0 0 L 100 100 L 200 0" fill='none' />
    </svg>
  )

  return (
    <>
      <VolumetricContainer className={styles.backgroundCanvas}>
        <TankModel />
      </VolumetricContainer>
      <Section className={styles.heroSection} index="home">
        <div id={styles.title}>
          <h1>EDOUARD PIGOT</h1>
          <div><span/><span/><span/><span/></div>
          <h2>{t('home.subtitle')}</h2>
          <div id={styles.homeActions}>
            <a className={styles.primaryAction} href={t("contact.resume_link")} download={t("contact.resume_name")}>
                <span>{t("contact.resume")}</span>
                <svg xmlns="http://www.w3.org/2000/svg" height="18px" viewBox="0 -960 960 960" width="24px" aria-hidden="true">
                  <path d="M480-320 280-520l56-58 104 104v-326h80v326l104-104 56 58-200 200ZM240-160q-33 0-56.5-23.5T160-240v-120h80v120h480v-120h80v120q0 33-23.5 56.5T720-160H240Z"/>
                </svg>
            </a>
            <a className={styles.secondaryAction} href="https://www.linkedin.com/in/edouard-pigot/" target="_blank" rel="noopener noreferrer">
                <span>LinkedIn</span>
                <svg xmlns="http://www.w3.org/2000/svg" height="18px" viewBox="0 -960 960 960" width="24px" aria-hidden="true">
                  <path d="M200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h280v80H200v560h560v-280h80v280q0 33-23.5 56.5T760-120H200Zm188-212-56-56 372-372H560v-80h280v280h-80v-144L388-332Z"/>
                </svg>
            </a>
          </div>
        </div>
        <div id={styles.chevronsContainer}>
          <div id={styles.chevrons}>
            {chevronSVG}
            {chevronSVG}
            {chevronSVG}
          </div>
        </div>
      </Section>
    </>
  )
}

export default HeroSection
