import { Users, UsersRound } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolioData';

export function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="bg-[#142B45] text-white py-16 md:py-20"
    >
      <div className="max-w-6xl mx-auto px-6 flex flex-col gap-8">
        <div className="flex flex-col gap-1.5 max-w-2xl">
          <span className="text-xs font-semibold tracking-wider text-[#C6A66B]">
            Impact &amp; Recognition
          </span>
          <h2 className="font-headline text-2xl md:text-[32px] md:leading-[40px] font-semibold text-white">
            Key Achievements &amp; Recognition
          </h2>
          <p className="text-[15px] leading-[24px] text-[#EAF1FF]">
            Measurable milestones, institutional recognition, and organizational leadership across 15+ years of service.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {ACHIEVEMENTS.map((item) => {
            const valueColor =
              item.tone === 'tertiary'
                ? 'text-[#745A27]'
                : item.tone === 'secondary'
                  ? 'text-[#006A67]'
                  : 'text-[#142B45]';

            return (
              <article
                key={item.value}
                className="h-full bg-white text-[#142B45] rounded-lg p-6 flex flex-col gap-2"
              >
                <span
                  className={`font-display text-[28px] leading-[36px] md:text-[40px] md:leading-[48px] font-semibold tabular-nums ${valueColor}`}
                >
                  {item.value}
                </span>
                <p className="text-[15px] leading-[24px] text-[#43474D]">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* Leadership Contributions */}
        <div className="bg-white text-[#142B45] rounded-xl p-6 md:p-8 flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-semibold tracking-wider text-[#745A27]">
              Organizational Leadership
            </span>
            <h3 className="font-headline text-2xl font-semibold text-[#142B45]">
              Leadership &amp; Inclusive Governance
            </h3>
            <p className="text-[15px] leading-[24px] text-[#43474D] max-w-prose">
              Committed to advancing gender equality, constructive staff engagement, and inclusive organizational practices alongside technical programme delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border border-[#C4C6CE] rounded-lg p-4 flex items-center gap-4 bg-[#F8F7F2]">
              <div className="w-10 h-10 rounded bg-[#FFEFD7] text-[#261900] flex items-center justify-center shrink-0">
                <Users className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="flex flex-col">
                <span className="font-title text-base font-semibold text-[#142B45]">
                  Convenor, Oxfam Bangladesh Women’s Forum
                </span>
                <span className="text-[13px] text-[#43474D]">
                  Advancing gender equality and women’s leadership
                </span>
              </div>
            </div>

            <div className="border border-[#C4C6CE] rounded-lg p-4 flex items-center gap-4 bg-[#F8F7F2]">
              <div className="w-10 h-10 rounded bg-[#E0F4F3] text-[#00201F] flex items-center justify-center shrink-0">
                <UsersRound className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="flex flex-col">
                <span className="font-title text-base font-semibold text-[#142B45]">
                  Member, Oxfam Staff Association Board (OSAB)
                </span>
                <span className="text-[13px] text-[#43474D]">
                  Championing staff engagement and inclusive practices
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
