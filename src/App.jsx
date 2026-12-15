import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import AboutSection from './components/AboutSection';
import AmbientBackground from './components/AmbientBackground';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import LeadershipDetail from './components/LeadershipDetail';
import Navbar from './components/Navbar';
import PortfolioSection from './components/PortfolioSection';
import ProjectDetail from './components/ProjectDetail';
import WelcomeScreen from './components/WelcomeScreen';
import { portfolioData } from './data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

function getProjectFromUrl() {
  const path = window.location.pathname;
  if (path.startsWith('/project/')) {
    const slug = decodeURIComponent(path.replace('/project/', ''));
    return portfolioData.projects.find((/** @type {any} */ p) => p.slug === slug) || null;
  }
  return null;
}

function getLeadershipFromUrl() {
  const path = window.location.pathname;
  if (path.startsWith('/leadership/')) {
    const slug = decodeURIComponent(path.replace('/leadership/', ''));
    return (
      portfolioData.leadership.find(
        (/** @type {any} */ item) => (item.slug || item.id) === slug
      ) || null
    );
  }
  return null;
}

export default function App() {
  const [activeSection, setActiveSection] = useState('Home');
  const [portfolioTab, setPortfolioTab] = useState('projects');
  const [selectedProject, setSelectedProject] = useState(() => getProjectFromUrl());
  const [selectedLeadership, setSelectedLeadership] = useState(() =>
    getLeadershipFromUrl()
  );
  /** @type {any} */
  const lenisRef = useRef(null);

  const hasDetailOpen = Boolean(selectedProject || selectedLeadership);

  // Smooth scrolling via Lenis
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.05,
      easing: (/** @type {number} */ t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      autoResize: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    /** @type {number} */
    let rafId;
    /** @param {number} time */
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const resizeObserver = new ResizeObserver(() => {
      lenis.resize();
      ScrollTrigger.refresh();
    });
    resizeObserver.observe(document.body);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Browser back/forward button support for /project/:slug and /leadership/:slug
  useEffect(() => {
    const onPopState = () => {
      setSelectedProject(getProjectFromUrl());
      setSelectedLeadership(getLeadershipFromUrl());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Track active section on scroll
  useEffect(() => {
    if (hasDetailOpen) return undefined;

    const sectionIds = ['Home', 'About', 'Portofolio', 'Contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0.05 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [hasDetailOpen]);

  // GSAP scroll-reveal animations
  useEffect(() => {
    if (hasDetailOpen) return undefined;

    const ctx = gsap.context(() => {
      const blocks = gsap.utils.toArray('.gs-reveal');
      blocks.forEach((/** @type {any} */ block) => {
        gsap.fromTo(
          block,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: block,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });
    });

    return () => ctx.revert();
  }, [hasDetailOpen]);

  const handleNavigate = useCallback(
    (/** @type {string} */ sectionId) => {
      if (hasDetailOpen) {
        window.history.pushState({}, '', '/');
        setSelectedProject(null);
        setSelectedLeadership(null);
        setTimeout(() => {
          const target = document.getElementById(sectionId);
          if (target) target.scrollIntoView({ behavior: 'smooth' });
        }, 80);
        return;
      }

      const target = document.getElementById(sectionId);
      if (target) {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(target, { offset: -20 });
        } else {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    },
    [hasDetailOpen]
  );

  const handleOpenProject = useCallback((/** @type {any} */ project) => {
    window.history.pushState({}, '', `/project/${encodeURIComponent(project.slug)}`);
    setSelectedLeadership(null);
    setSelectedProject(project);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleBackFromProject = useCallback(() => {
    window.history.pushState({}, '', '/');
    setSelectedProject(null);
    setTimeout(() => {
      const target = document.getElementById('Portofolio');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  }, []);

  const handleOpenLeadership = useCallback((/** @type {any} */ item) => {
    const slug = item.slug || item.id;
    window.history.pushState({}, '', `/leadership/${encodeURIComponent(slug)}`);
    setSelectedProject(null);
    setSelectedLeadership(item);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleBackFromLeadership = useCallback(() => {
    window.history.pushState({}, '', '/');
    setSelectedLeadership(null);
    setPortfolioTab('leadership');
    setTimeout(() => {
      const target = document.getElementById('Portofolio');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  }, []);

  const handleWelcomeFinish = useCallback(() => {
    setTimeout(() => {
      lenisRef.current?.resize();
      ScrollTrigger.refresh();
    }, 100);
  }, []);

  return (
    <div className="home-page-container">
      <WelcomeScreen onFinish={handleWelcomeFinish} />
      <AmbientBackground />

      <div className="main-content-wrapper">
        <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

        {selectedProject ? (
          <ProjectDetail project={selectedProject} onBack={handleBackFromProject} />
        ) : selectedLeadership ? (
          <LeadershipDetail
            item={selectedLeadership}
            onBack={handleBackFromLeadership}
          />
        ) : (
          <main className="home-ui-scale">
            <HeroSection onNavigate={handleNavigate} />
            <AboutSection
              onNavigate={handleNavigate}
              onSelectPortfolioTab={setPortfolioTab}
            />
            <PortfolioSection
              activeTab={portfolioTab}
              onTabChange={setPortfolioTab}
              onOpenProject={handleOpenProject}
              onOpenLeadership={handleOpenLeadership}
            />
            <ContactSection />
          </main>
        )}

        <Footer onNavigate={handleNavigate} />
      </div>
    </div>
  );
}