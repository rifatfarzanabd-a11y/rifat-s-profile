import { CAREER_SUMMARY } from '../data/portfolioData';

interface AboutSectionProps {
  onSelectOrganization?: (orgId: string) => void;
}

export function AboutSection({ onSelectOrganization }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="bg-white border-b border-[#C4C6CE] py-16 md:py-20"
    >
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-semibold tracking-wider text-[#006A67]">
              Professional Profile
            </span>
            <h2 className="font-headline text-2xl md:text-[32px] md:leading-[40px] font-semibold text-[#142B45]">
              About Me
            </h2>
          </div>

          <div className="flex flex-col gap-4 max-w-prose">
            <p className="font-body text-[16px] leading-[26px] text-[#43474D] text-pretty">
              I am a development professional with over 15 years of experience working across humanitarian and development programmes in Bangladesh. My professional journey spans sponsorship information management, supporter communications, monitoring, evaluation, accountability and learning (MEAL), programme quality, partnership development and organizational learning.
            </p>
            <p className="font-body text-[16px] leading-[26px] text-[#43474D] text-pretty">
              Throughout my career with organizations including Oxfam, ActionAid Bangladesh, Bangladesh Red Crescent Society, Concern Worldwide and KOICA, I have contributed to strengthening programme systems, improving information quality, enhancing partner capacities and promoting accountability to communities and stakeholders.
            </p>
            <p className="font-body text-[16px] leading-[26px] text-[#43474D] text-pretty">
              I am passionate about using evidence, learning and effective information management to improve programme performance and create meaningful, sustainable change.
            </p>
          </div>
        </div>

        {/* Career Journey Summary */}
        <div className="lg:col-span-5 bg-[#F8F7F2] border border-[#C4C6CE] rounded-xl p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-[#C4C6CE] pb-3">
            <h3 className="font-headline text-2xl font-semibold text-[#142B45]">
              Career Journey
            </h3>
            <span className="text-xs font-semibold text-[#006A67] tabular-nums">
              5 Organizations
            </span>
          </div>

          <ol className="flex flex-col gap-3">
            {CAREER_SUMMARY.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => {
                    onSelectOrganization?.(item.id);
                    window.requestAnimationFrame(() => {
                      const el =
                        document.getElementById(`role-${item.id}`) ||
                        document.getElementById('experience');
                      el?.scrollIntoView({ behavior: 'smooth' });
                    });
                  }}
                  className="w-full text-left flex items-start gap-4 p-2 -mx-2 rounded-lg hover:bg-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006A67]"
                >
                  <span
                    className={`w-2.5 h-2.5 mt-2 rounded-full shrink-0 ${
                      item.isCurrent ? 'bg-[#168C89]' : 'bg-[#142B45]'
                    }`}
                  />
                  <div className="flex flex-col">
                    <span
                      className={`text-xs font-semibold tabular-nums ${
                        item.isCurrent ? 'text-[#006A67]' : 'text-[#43474D]'
                      }`}
                    >
                      {item.period}
                    </span>
                    <span className="font-title text-base font-semibold text-[#142B45]">
                      {item.organization}
                    </span>
                    <span className="text-[13px] leading-5 text-[#43474D]">
                      {item.role}
                    </span>
                  </div>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
