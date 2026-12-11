import { EDUCATION_LIST, TRAINING_LIST } from '../data/portfolioData';

export function EducationSection() {
  return (
    <section
      id="education"
      className="bg-[#F8F7F2] border-b border-[#C4C6CE] py-16 md:py-20"
    >
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Academic Qualifications */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-semibold tracking-wider text-[#006A67]">
              Academic Foundation
            </span>
            <h2 className="font-headline text-2xl md:text-[32px] md:leading-[40px] font-semibold text-[#142B45]">
              Education
            </h2>
          </div>

          <div className="flex flex-col gap-4">
            {EDUCATION_LIST.map((edu) => (
              <article
                key={edu.degree}
                className="bg-white border border-[#C4C6CE] rounded-lg p-6 flex flex-col gap-1"
              >
                <span className="text-xs font-semibold text-[#006A67] tabular-nums">
                  {edu.year}
                </span>
                <h3 className="font-title text-lg font-semibold text-[#142B45]">
                  {edu.degree}
                </h3>
                <p className="text-[15px] text-[#43474D]">{edu.institution}</p>
              </article>
            ))}
          </div>
        </div>

        {/* Professional Training & Development */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-semibold tracking-wider text-[#006A67]">
              Continuous Learning
            </span>
            <h2 className="font-headline text-2xl md:text-[32px] md:leading-[40px] font-semibold text-[#142B45]">
              Professional Training &amp; Development
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
            {TRAINING_LIST.map((training) => (
              <article
                key={training.title}
                className={`h-full bg-white border border-[#C4C6CE] rounded-lg p-4 flex flex-col justify-between gap-2 ${
                  training.spanFull ? 'md:col-span-2' : ''
                }`}
              >
                <h3 className="font-title text-base font-semibold text-[#142B45]">
                  {training.title}
                </h3>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[13px] text-[#43474D]">
                    {training.provider}
                  </span>
                  <span className="text-xs font-semibold text-[#006A67] tabular-nums shrink-0">
                    {training.year}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
