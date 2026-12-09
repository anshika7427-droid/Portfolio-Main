import { useCallback, useRef, useState } from 'react';
import { SceneCanvas } from './components/3d/SceneCanvas';
import { Navbar } from './components/ui/Navbar';
import { HeroSection } from './components/ui/HeroSection';
import { ProjectsSection } from './components/ui/ProjectsSection';
import { SkillsSection } from './components/ui/SkillsSection';
import { CredentialsSection } from './components/ui/CredentialsSection';
import { ContactSection } from './components/ui/ContactSection';
import { ProjectModal } from './components/ui/ProjectModal';
import { Toast } from './components/ui/Toast';
import { PROFILE } from './data/profile';
import type { ProjectItem } from './data/projects';

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [hoveredProjectIndex, setHoveredProjectIndex] = useState<number | null>(
    null
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE.email;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setToastMessage('Email copied to clipboard!');
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 2500);
  }, []);

  return (
    <div className="relative min-h-screen text-[#4A4A48]">
      {/* Full-Viewport Fixed 3D WebGL Background Across Entire Website */}
      <SceneCanvas activeProjectIndex={hoveredProjectIndex} />

      <div className="relative z-10">
        <Navbar />

        <main>
          <HeroSection onCopyEmail={handleCopyEmail} />

          {/* Smooth transition from sharp Hero into frosted lower sections */}
          <div
            aria-hidden="true"
            className="h-10 bg-gradient-to-b from-transparent to-[#f6f1eb]/25 backdrop-blur-[2px]"
          />

          <div className="relative z-10 border-t border-[#8C8A85]/18 bg-[#f6f1eb]/35 backdrop-blur-[6px]">
            <ProjectsSection
              onSelectProject={setSelectedProject}
              onHoverProject={setHoveredProjectIndex}
            />
            <SkillsSection />
            <CredentialsSection />
          </div>
        </main>

        <ContactSection onCopyEmail={handleCopyEmail} />
      </div>

      {/* Interactive Project Architecture Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Floating Bottom-Right Toast Notification */}
      <Toast message={toastMessage} />
    </div>
  );
}

export default App;
