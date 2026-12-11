/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AchievementsSection } from './components/AchievementsSection';
import { ContactSection } from './components/ContactSection';
import { CvModal } from './components/CvModal';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ExpertiseSection } from './components/ExpertiseSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PrinciplesSection } from './components/PrinciplesSection';
import { SkillsSection } from './components/SkillsSection';

const SECTION_IDS = [
  'home',
  'about',
  'expertise',
  'experience',
  'achievements',
  'education',
  'skills',
  'contact',
];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedOrg, setSelectedOrg] = useState<string>('all');
  const [isCvModalOpen, setIsCvModalOpen] = useState<boolean>(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      },
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleSelectOrgFromAbout = (orgId: string) => {
    setSelectedOrg(orgId);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F2] text-[#142B45]">
      <Navbar activeSection={activeSection} />

      <main className="flex-1">
        <HeroSection onOpenCvModal={() => setIsCvModalOpen(true)} />
        <AboutSection onSelectOrganization={handleSelectOrgFromAbout} />
        <ExpertiseSection />
        <ExperienceSection
          selectedOrg={selectedOrg}
          onSelectOrg={setSelectedOrg}
        />
        <AchievementsSection />
        <EducationSection />
        <SkillsSection />
        <PrinciplesSection />
        <ContactSection onOpenCvModal={() => setIsCvModalOpen(true)} />
      </main>

      <Footer />

      <CvModal
        isOpen={isCvModalOpen}
        onClose={() => setIsCvModalOpen(false)}
      />
    </div>
  );
}
