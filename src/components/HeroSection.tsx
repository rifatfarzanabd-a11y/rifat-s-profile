import { useState } from 'react';
import { ArrowDown, ArrowRight, Award, FileText, MapPin } from 'lucide-react';
import { IMAGES } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenCvModal: () => void;
}

export function HeroSection({ onOpenCvModal }: HeroSectionProps) {
  const [backdropError, setBackdropError] = useState(false);
  const [portraitError, setPortraitError] = useState(false);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#F8F7F2] border-b border-[#C4C6CE]"
    >
      {!backdropError ? (
        <img
          src={IMAGES.heroBackdrop}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          onError={() => setBackdropError(true)}
          className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none opacity-30 bg-[radial-gradient(circle_at_top_right,#E0F4F3,transparent_55%),radial-gradient(circle_at_bottom_left,#FFEFD7,transparent_50%)]"
        />
      )}

      <div className="relative max-w-6xl mx-auto px-6 py-12 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Identity & CTAs */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-[#E0F4F3] text-[#00201F]">
              <MapPin className="w-3.5 h-3.5 text-[#006A67]" aria-hidden="true" />
              <span>Dhaka, Bangladesh</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-[#FFEFD7] text-[#261900] tabular-nums">
              <Award className="w-3.5 h-3.5 text-[#745A27]" aria-hidden="true" />
              <span>15+ Years Experience</span>
            </span>
          </div>

          <div className="flex flex-col gap-4">
            <h1 className="font-display text-[32px] leading-[40px] md:text-[52px] md:leading-[60px] tracking-[-0.5px] font-bold text-[#142B45] text-balance">
              Rifat Farzana Sumi
            </h1>

            <p className="font-title text-base md:text-lg font-semibold leading-relaxed text-[#006A67] text-balance">
              Development &amp; Humanitarian Professional | Sponsorship Information Management | MEAL | Programme Quality &amp; Accountability
            </p>

            <p className="font-body text-[17px] leading-[28px] text-[#43474D] max-w-prose text-pretty">
              “Strengthening programme quality, accountability and evidence-based decision-making through effective information management, monitoring, learning and partnership development.”
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <a
              href="#experience"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-[#142B45] text-white text-sm font-semibold transition-colors duration-150 hover:bg-[#006A67] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006A67] focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
            >
              <span>Explore My Experience</span>
              <ArrowDown className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onOpenCvModal}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded border border-[#142B45] bg-white text-[#142B45] text-sm font-semibold transition-colors duration-150 hover:bg-[#EAF1FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#142B45] focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
            >
              <FileText className="w-4 h-4" aria-hidden="true" />
              <span>Download My CV</span>
            </button>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded text-sm font-semibold text-[#006A67] hover:bg-[#E0F4F3] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006A67] whitespace-nowrap shrink-0"
            >
              <span>Contact Me</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right Column: Editorial Portrait Frame */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[320px]">
            <div className="rounded-xl border border-[#C6A66B] bg-white p-2 shadow-sm">
              <div className="overflow-hidden rounded-lg bg-[#E9EDF0] aspect-[3/5]">
                {!portraitError ? (
                  <img
                    src={IMAGES.portrait}
                    alt="Portrait of Rifat Farzana Sumi, Senior Development and Humanitarian Professional"
                    onError={() => setPortraitError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#142B45] to-[#006A67] text-white p-6 text-center">
                    <span className="w-20 h-20 rounded-full border border-[#C6A66B] flex items-center justify-center font-display text-3xl font-bold">
                      RF
                    </span>
                    <span className="font-headline text-lg font-semibold">Rifat Farzana Sumi</span>
                    <span className="text-xs text-[#E0F4F3]">Dhaka, Bangladesh</span>
                  </div>
                )}
              </div>

              <div className="pt-4 pb-1.5 px-2 flex items-center justify-between gap-2">
                <div className="flex flex-col">
                  <span className="font-title text-base font-semibold text-[#142B45]">
                    Rifat Farzana Sumi
                  </span>
                  <span className="text-[13px] text-[#43474D]">
                    MEAL &amp; Programme Quality
                  </span>
                </div>
                <span className="text-xs font-semibold text-[#745A27] bg-[#FFEFD7] px-2.5 py-1 rounded tabular-nums shrink-0">
                  2008 – 2026
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
