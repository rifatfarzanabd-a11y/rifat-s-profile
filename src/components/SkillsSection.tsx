import { BarChart2, FileSpreadsheet, Languages as LanguagesIcon, Map, Tablet } from 'lucide-react';
import { LANGUAGES, SKILL_GROUPS, type SkillGroup } from '../data/portfolioData';

function SkillIcon({ icon }: { icon: SkillGroup['icon'] }) {
  const className = 'w-5 h-5 text-[#006A67] shrink-0';
  switch (icon) {
    case 'tablet':
      return <Tablet className={className} aria-hidden="true" />;
    case 'chart':
      return <BarChart2 className={className} aria-hidden="true" />;
    case 'document':
      return <FileSpreadsheet className={className} aria-hidden="true" />;
    case 'map':
      return <Map className={className} aria-hidden="true" />;
  }
}

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="bg-white border-b border-[#C4C6CE] py-16 md:py-20"
    >
      <div className="max-w-6xl mx-auto px-6 flex flex-col gap-8">
        <div className="flex flex-col gap-1 max-w-2xl">
          <span className="text-xs font-semibold tracking-wider text-[#006A67]">
            Tools &amp; Communication
          </span>
          <h2 className="font-headline text-2xl md:text-[32px] md:leading-[40px] font-semibold text-[#142B45]">
            Technical Skills, Digital Tools &amp; Languages
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {SKILL_GROUPS.map((group) => (
            <article
              key={group.title}
              className="h-full bg-[#F8F7F2] border border-[#C4C6CE] rounded-lg p-6 flex flex-col gap-4"
            >
              <div className="flex items-center gap-2">
                <SkillIcon icon={group.icon} />
                <h3 className="font-title text-base font-semibold text-[#142B45]">
                  {group.title}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1.5 rounded bg-white border border-[#C4C6CE] text-xs font-semibold text-[#142B45]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Languages */}
        <div className="bg-[#E9EDF0] border border-[#C4C6CE] rounded-xl p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <LanguagesIcon className="w-6 h-6 text-[#142B45]" aria-hidden="true" />
            <h3 className="font-headline text-2xl font-semibold text-[#142B45]">
              Languages
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 flex-1 md:max-w-2xl">
            {LANGUAGES.map((lang) => (
              <div
                key={lang.name}
                className="bg-white border border-[#C4C6CE] rounded-lg px-4 py-3 flex items-center justify-between gap-2"
              >
                <span className="font-title text-base font-semibold text-[#142B45]">
                  {lang.name}
                </span>
                <span
                  className={`text-xs font-semibold ${
                    lang.highlight ? 'text-[#006A67]' : 'text-[#43474D]'
                  }`}
                >
                  {lang.level}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
