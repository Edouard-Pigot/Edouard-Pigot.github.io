import './App.module.scss';

import MainDecorator from '@components/MainDecorator/MainDecorator';

import { HashRouter, Routes, Route, useParams, Navigate, Outlet } from 'react-router-dom';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Helmet } from 'react-helmet';

function LanguageWrapper() {
  const { lang } = useParams();
  const { i18n } = useTranslation();

  useEffect(() => {
    if (lang === 'en' || lang === 'fr') {
      i18n.changeLanguage(lang);
    }
  }, [lang, i18n]);

  if (lang !== 'en' && lang !== 'fr') {
    return <Navigate to="/en" replace />;
  }

  const metaDescription = lang === 'fr' 
    ? "Le site portfolio d'Edouard PIGOT, développeur logiciel."
    : "The portfolio website of Edouard PIGOT, software developer.";
  const metaKeywords = lang === 'fr' 
    ? "Edouard, Pigot, portfolio, ingénieur, développeur, site, personnel, projets, web, c++, informatique"
    : "Edouard, Pigot, portfolio, engineer, developer, site, personal, projects, web, c++, computer science";

  return (
    <>
      <Helmet>
        <html lang={lang} />
        <title>{lang === 'fr' ? 'Edouard Pigot — Développeur logiciel | Portfolio' : 'Edouard Pigot — Software developer | Portfolio'}</title>
        <meta name="description" content={metaDescription}/>
        <meta name="keywords" content={metaKeywords}/>
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://edouard-pigot.github.io/" />
        <link rel="alternate" hrefLang="fr" href="https://edouard-pigot.github.io/#/fr" />
        <link rel="alternate" hrefLang="en" href="https://edouard-pigot.github.io/#/en" />
        <link rel="alternate" hrefLang="x-default" href="https://edouard-pigot.github.io/" />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content={lang === 'fr' ? 'fr_FR' : 'en_US'} />
        <meta property="og:title" content={lang === 'fr' ? 'Edouard Pigot — Développeur logiciel' : 'Edouard Pigot — Software developer'} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:url" content="https://edouard-pigot.github.io/" />
        <meta property="og:site_name" content="Edouard Pigot — Portfolio" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={lang === 'fr' ? 'Edouard Pigot — Développeur logiciel' : 'Edouard Pigot — Software developer'} />
        <meta name="twitter:description" content={metaDescription} />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: 'Edouard Pigot',
            url: 'https://edouard-pigot.github.io/',
            jobTitle: lang === 'fr'
              ? 'Développeur logiciel full-stack, C++ et 3D'
              : 'Full-stack, C++ and 3D software developer',
            sameAs: ['https://www.linkedin.com/in/edouard-pigot/']
          })}
        </script>
      </Helmet>
      <Outlet />
    </>
  );
}

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/fr" replace />} />
        <Route path="/:lang" element={<LanguageWrapper />}>
          <Route index element={<MainDecorator />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}

export default App
