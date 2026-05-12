import { useState, useEffect, useLayoutEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { LoadingScreen } from './components/LoadingScreen';
import { Navigation, MenuOverlay } from './components/Navigation';
import { ContactDrawer } from './components/ContactDrawer';
import { Hero } from './sections/Hero';
import { ExperienceSection } from './sections/ExperienceSection';
import { FeaturedWorks } from './sections/FeaturedWorks';
import { ProcessSection } from './sections/ProcessSection';
import { TestimonialSection } from './sections/TestimonialSection';
import { CTASection } from './sections/CTASection';
import { Footer } from './sections/Footer';
import { Gallery } from './pages/Gallery';
import { Process } from './pages/Process';
import { Works } from './pages/Works';
import { ProjectDetail } from './pages/ProjectDetail';

function ScrollToTop() {
  const { hash, pathname, search } = useLocation();

  useLayoutEffect(() => {
    if (hash) return;

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [hash, pathname, search]);

  return null;
}

function Home({ isMenuOpen, setIsMenuOpen }: { isMenuOpen: boolean, setIsMenuOpen: (b: boolean) => void }) {
  return (
    <>
      <Navigation onMenuOpen={() => setIsMenuOpen(true)} />
      <MenuOverlay isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

      <main>
        <Hero />
        <ExperienceSection />
        <FeaturedWorks />
        <ProcessSection />
        <TestimonialSection />
        <CTASection />
      </main>

      <Footer />
    </>
  );
}

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <LoadingScreen isLoading={isLoading} />
      {!isLoading && <ContactDrawer />}

      {!isLoading && (
        <Routes>
          <Route path="/" element={<Home isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />} />
          <Route path="/works" element={<Works />} />
          <Route path="/project/:slug" element={<ProjectDetail />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/process" element={<Process />} />
        </Routes>
      )}
    </BrowserRouter>
  );
}

export default App;
