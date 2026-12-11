import {
  BarChart3,
  BadgeCheck,
  BookOpen,
  Database,
  FolderKanban,
  Globe,
  Handshake,
  ShieldCheck,
} from 'lucide-react';
import { EXPERTISE_AREAS, type ExpertiseItem } from '../data/portfolioData';

function ExpertiseIcon({ icon }: { icon: ExpertiseItem['icon'] }) {
  const className = 'w-5 h-5';
  switch (icon) {
    case 'folder':
      return <FolderKanban className={className} aria-hidden="true" />;
    case 'analytics':
      return <BarChart3 className={className} aria-hidden="true" />;
    case 'verified':
      return <BadgeCheck className={className} aria-hidden="true" />;
    case 'handshake':
      return <Handshake className={className} aria-hidden="true" />;
    case 'database':
      return <Database className={className} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'book':
      return <BookOpen className={className} aria-hidden="true" />;
    case 'globe':
      return <Globe className={className} aria-hidden="true" />;
  }
}

export function ExpertiseSection() {
  return (
    <section
      id="expertise"
      className="bg-[#F8F7F2] border-b border-[#C4C6CE] py-16 md:py-20"
    >
      <div className="max-w-6xl mx-auto px-6 flex flex-col gap-8">
        <div className="flex flex-col gap-1.5 max-w-2xl">
          <span className="text-xs font-semibold tracking-wider text-[#006A67]">
            Core Capabilities
          </span>
          <h2 className="font-headline text-2xl md:text-[32px] md:leading-[40px] font-semibold text-[#142B45]">
            Areas of Expertise
          </h2>
          <p className="text-[15px] leading-[24px] text-[#43474D]">
            Eight specialized practice areas built across humanitarian response, climate resilience, and long-term development programmes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {EXPERTISE_AREAS.map((area) => (
            <article
              key={area.id}
              className="h-full bg-white border border-[#C4C6CE] rounded-lg p-6 flex flex-col gap-4 transition-transform duration-150 hover:-translate-y-0.5"
            >
              <header className="flex flex-col gap-3">
                <div className="w-10 h-10 rounded bg-[#E0F4F3] text-[#00201F] flex items-center justify-center shrink-0">
                  <ExpertiseIcon icon={area.icon} />
                </div>
                <h3 className="font-title text-base font-semibold leading-6 text-[#142B45]">
                  {area.title}
                </h3>
              </header>
              <p className="text-[13px] leading-[20px] text-[#43474D] text-pretty">
                {area.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
