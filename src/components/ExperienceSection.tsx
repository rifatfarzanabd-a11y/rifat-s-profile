import { Award, CheckCircle2, TrendingUp } from 'lucide-react';
import { EXPERIENCE_ROLES } from '../data/portfolioData';

interface ExperienceSectionProps {
  selectedOrg: string;
  onSelectOrg: (orgId: string) => void;
}

export function ExperienceSection({
  selectedOrg,
  onSelectOrg,
}: ExperienceSectionProps) {
  const visibleRoles =
    selectedOrg === 'all'
      ? EXPERIENCE_ROLES
      : EXPERIENCE_ROLES.filter((r) => r.id === selectedOrg);

  return (
    <section
      id="experience"
      className="bg-white border-b border-[#C4C6CE] py-16 md:py-20"
    >
      <div className="max-w-6xl mx-auto px-6 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="flex flex-col gap-1.5 max-w-2xl">
            <span className="text-xs font-semibold tracking-wider text-[#006A67]">
              Career History
            </span>
            <h2 className="font-headline text-2xl md:text-[32px] md:leading-[40px] font-semibold text-[#142B45]">
              Professional Experience
            </h2>
            <p className="text-[15px] leading-[24px] text-[#43474D]">
              Over 15 years of progressive responsibility across international NGOs, Red Crescent operations, and bilateral development cooperation.
            </p>
          </div>

          {/* Interactive organization filter */}
          <div
            role="tablist"
            aria-label="Filter experience by organization"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#E9EDF0] rounded-lg self-start"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedOrg === 'all'}
              onClick={() => onSelectOrg('all')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 ${
                selectedOrg === 'all'
                  ? 'bg-white text-[#142B45] shadow-sm'
                  : 'text-[#43474D] hover:text-[#142B45]'
              }`}
            >
              All ({EXPERIENCE_ROLES.length})
            </button>
            {EXPERIENCE_ROLES.map((role) => (
              <button
                key={role.id}
                type="button"
                role="tab"
                aria-selected={selectedOrg === role.id}
                onClick={() => onSelectOrg(role.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  selectedOrg === role.id
                    ? 'bg-white text-[#142B45] shadow-sm'
                    : 'text-[#43474D] hover:text-[#142B45]'
                }`}
              >
                {role.shortName}
              </button>
            ))}
          </div>
        </div>

        <div className="relative flex flex-col gap-6 pl-6 md:pl-8 border-l-2 border-[#C4C6CE]">
          {visibleRoles.map((role) => (
            <article
              key={role.id}
              id={`role-${role.id}`}
              className="relative bg-[#F8F7F2] border border-[#C4C6CE] rounded-xl p-6 md:p-8 flex flex-col gap-4"
            >
              <span
                className={`absolute -left-[33px] md:-left-[41px] top-8 w-4 h-4 rounded-full ring-4 ring-white ${
                  role.isCurrent ? 'bg-[#168C89]' : 'bg-[#142B45]'
                }`}
                aria-hidden="true"
              />

              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 border-b border-[#C4C6CE] pb-4">
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-semibold tracking-wider text-[#006A67]">
                    {role.organization}
                  </span>
                  <h3 className="font-headline text-2xl font-semibold text-[#142B45]">
                    {role.role}
                  </h3>
                  <p className="text-[13px] leading-5 text-[#43474D]">
                    {role.subtitle}
                  </p>
                </div>

                <span
                  className={`inline-flex items-center px-3.5 py-1.5 rounded text-xs font-semibold tabular-nums shrink-0 self-start whitespace-nowrap ${
                    role.isCurrent
                      ? 'bg-[#EAF1FF] text-[#031C36]'
                      : 'bg-[#E9EDF0] text-[#142B45]'
                  }`}
                >
                  {role.period}
                </span>
              </div>

              <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2.5 text-[15px] leading-[24px] text-[#43474D]">
                {role.responsibilities.map((item, idx) => (
                  <li
                    key={idx}
                    className={`flex items-start gap-2.5 ${
                      role.responsibilities.length % 2 === 1 &&
                      idx === role.responsibilities.length - 1
                        ? 'md:col-span-2'
                        : ''
                    }`}
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-[#006A67] mt-1 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {role.highlight && (
                <div className="pt-2 flex items-center">
                  <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded bg-[#FFEFD7] text-[#261900] text-xs font-semibold">
                    {role.highlight.type === 'award' ? (
                      <Award className="w-4 h-4 text-[#745A27] shrink-0" aria-hidden="true" />
                    ) : (
                      <TrendingUp className="w-4 h-4 text-[#745A27] shrink-0" aria-hidden="true" />
                    )}
                    <span>{role.highlight.text}</span>
                  </span>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
