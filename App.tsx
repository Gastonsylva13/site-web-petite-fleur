

import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import InformationPage from './pages/InformationPage';
import BlogPage from './pages/BlogPage';
import { Page } from './types';
import PreschoolPage from './pages/programs/PreschoolPage';
import ElementaryPage from './pages/programs/ElementaryPage';
import MiddleSchoolPage from './pages/programs/MiddleSchoolPage';
import HighSchoolPage from './pages/programs/HighSchoolPage';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const navigate = useCallback((page: Page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={navigate} />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      case 'information':
        return <InformationPage />;
      case 'blog':
        return <BlogPage />;
      case 'program-preschool':
        return <PreschoolPage onNavigate={navigate} />;
      case 'program-elementary':
        return <ElementaryPage onNavigate={navigate} />;
      case 'program-middle':
        return <MiddleSchoolPage onNavigate={navigate} />;
      case 'program-secondary':
        return <HighSchoolPage onNavigate={navigate} />;
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header currentPage={currentPage} onNavigate={navigate} />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer onNavigate={navigate} />
    </div>
  );
};

export default App;