import { PRINCIPLES } from '../data/portfolioData';

export function PrinciplesSection() {
  return (
    <section className="bg-[#F8F7F2] border-b border-[#C4C6CE] py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-6 flex flex-col gap-8">
        <div className="flex flex-col gap-1 max-w-2xl">
          <span className="text-xs font-semibold tracking-wider text-[#006A67]">
            Professional Approach
          </span>
          <h2 className="font-headline text-2xl md:text-[32px] md:leading-[40px] font-semibold text-[#142B45]">
            What Drives My Work
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {PRINCIPLES.map((principle) => (
            <article
              key={principle.numeral}
              className="h-full bg-white border border-[#C4C6CE] rounded-lg p-6 flex flex-col gap-2"
            >
              <span className="text-xs font-semibold text-[#745A27]">
                {principle.numeral}
              </span>
              <h3 className="font-headline text-xl font-semibold text-[#142B45]">
                {principle.title}
              </h3>
              <p className="text-[15px] leading-[24px] text-[#43474D] text-pretty">
                {principle.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
