import React, { useCallback, useEffect, useRef, useState } from 'react';
import IntroCurtain from './components/IntroCurtain';
import ScrollBackgroundCanvas from './components/ScrollBackgroundCanvas';
import EldritchCursorCanvas from './components/EldritchCursorCanvas';
import Toast from './components/Toast';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import BentoBar from './components/BentoBar';
import KineticMarquee from './components/KineticMarquee';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import BusinessSection from './components/BusinessSection';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import ContactModal from './components/ContactModal';

export default function App() {
  const [introLifted, setIntroLifted] = useState(false);
  const [introHidden, setIntroHidden] = useState(false);

  const [activeSection, setActiveSection] = useState('hero');

  const [selectedProject, setSelectedProject] = useState(null);
  const [contactOpen, setContactOpen] = useState(false);

  const [toast, setToast] = useState({ message: '', visible: false });
  const toastTimerRef = useRef(null);

  const scrollBeamRef = useRef(null);
  const pageSweepRef = useRef(null);
  const shockwaveRef = useRef(null);

  const brandName = 'NUT CHAMROEUN';

  const showToast = useCallback((message) => {
    setToast({ message, visible: true });
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 2600);
  }, []);

  const handleSpotlightMove = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  }, []);

  const triggerPageSweep = useCallback(() => {
    const el = pageSweepRef.current;
    if (!el) return;
    el.classList.remove('active');
    void el.offsetWidth;
    el.classList.add('active');
  }, []);

  const handleNavigate = useCallback((e, href) => {
    if (!href || !href.startsWith('#') || href.length < 2) return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    triggerPageSweep();
    if (shockwaveRef.current) {
      shockwaveRef.current(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, false);
    }

    const prefersReducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const navOffset = href === '#hero' ? 0 : 84;
    const targetY = Math.max(0, target.getBoundingClientRect().top + window.scrollY - navOffset);

    if (prefersReducedMotion) {
      window.scrollTo(0, targetY);
      return;
    }

    const startY = window.scrollY;
    const distance = targetY - startY;
    const duration = Math.min(820, Math.max(460, Math.abs(distance) * 0.45));
    const startTime = performance.now();

    const easeInOutCubic = (t) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const step = (now) => {
      const progress = Math.min(1, (now - startTime) / duration);
      window.scrollTo(0, startY + distance * easeInOutCubic(progress));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [triggerPageSweep]);

  // Ensure page always starts at the top of Home on load/reload
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    setActiveSection('hero');
  }, []);

  const handleEnterPortfolio = useCallback((e) => {
    setIntroLifted((alreadyLifted) => {
      if (alreadyLifted) return alreadyLifted;

      // Always land at the top of the Home section when leaving the intro curtain
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      setActiveSection('hero');

      const cx = e && typeof e.clientX === 'number' && e.clientX > 0 ? e.clientX : window.innerWidth / 2;
      const cy = e && typeof e.clientY === 'number' && e.clientY > 0 ? e.clientY : window.innerHeight * 0.82;

      if (shockwaveRef.current) {
        shockwaveRef.current(cx, cy, true);
      }

      setTimeout(() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        document.body.classList.add('is-ready');
        triggerPageSweep();
      }, 120);

      setTimeout(() => {
        setIntroHidden(true);
      }, 1150);

      return true;
    });
  }, [triggerPageSweep]);

  // Lock page scroll while intro curtain is active
  useEffect(() => {
    if (!introLifted) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [introLifted]);

  // Escape key closes modals
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
        setContactOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Scroll Reveal Observer
  useEffect(() => {
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -60px 0px' }
      );
      revealEls.forEach((el) => obs.observe(el));
      return () => obs.disconnect();
    } else {
      revealEls.forEach((el) => el.classList.add('visible'));
    }
  }, []);

  // Magnetic button physics (desktop fine-pointer devices only)
  useEffect(() => {
    if (window.matchMedia && !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return;
    }
    const magneticEls = document.querySelectorAll('.magnetic');
    const handlers = [];
    magneticEls.forEach((el) => {
      const onMove = (e) => {
        const rect = el.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
        el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      };
      const onLeave = () => {
        el.style.transform = '';
      };
      el.addEventListener('pointermove', onMove);
      el.addEventListener('pointerleave', onLeave);
      handlers.push({ el, onMove, onLeave });
    });
    return () => {
      handlers.forEach(({ el, onMove, onLeave }) => {
        el.removeEventListener('pointermove', onMove);
        el.removeEventListener('pointerleave', onLeave);
      });
    };
  }, []);

  // Scroll Progress & Scrollspy
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.max(0, Math.min(100, (y / maxScroll) * 100));
      if (scrollBeamRef.current) {
        scrollBeamRef.current.style.width = `${pct.toFixed(2)}%`;
      }

      const sections = document.querySelectorAll('section[id]');
      let current = 'hero';
      sections.forEach((sec) => {
        if (y >= sec.offsetTop - 220) {
          current = sec.getAttribute('id') || 'hero';
        }
      });
      setActiveSection(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <>
      <IntroCurtain
        lifted={introLifted}
        hidden={introHidden}
        onContinue={handleEnterPortfolio}
      />

      <div className="scroll-progress-wrap" aria-hidden="true">
        <div ref={scrollBeamRef} className="scroll-progress-beam" />
      </div>

      <div ref={pageSweepRef} className="page-sweep" aria-hidden="true" />

      <ScrollBackgroundCanvas />

      <EldritchCursorCanvas shockwaveRef={shockwaveRef} />

      <Toast message={toast.message} visible={toast.visible} />

      <Navbar
        brandName={brandName}
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenContact={() => setContactOpen(true)}
      />

      <main className="homepage-stage">
        <HeroSection
          onNavigate={handleNavigate}
          onOpenContact={() => setContactOpen(true)}
        />

        <BentoBar onNavigate={handleNavigate} />

        <KineticMarquee />

        <AboutSection onSpotlightMove={handleSpotlightMove} />

        <SkillsSection onSpotlightMove={handleSpotlightMove} />

        <ProjectsSection
          onSelectProject={setSelectedProject}
          onSpotlightMove={handleSpotlightMove}
        />

        <BusinessSection onSpotlightMove={handleSpotlightMove} />
      </main>

      <Footer
        brandName={brandName}
        onNavigate={handleNavigate}
        onOpenContact={() => setContactOpen(true)}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
        onToast={showToast}
      />
    </>
  );
}
