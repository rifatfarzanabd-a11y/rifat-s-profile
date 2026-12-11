import { useState } from 'react';
import { Check, Copy, Download, Link2, Mail, MapPin, Phone, User } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';

interface ContactSectionProps {
  onOpenCvModal: () => void;
}

export function ContactSection({ onOpenCvModal }: ContactSectionProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2000);
    } catch {
      // Clipboard API unavailable in restricted iframe; mailto/tel links remain active
    }
  };

  return (
    <section id="contact" className="bg-white py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="bg-[#F8F7F2] border border-[#C4C6CE] rounded-xl p-6 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <span className="text-xs font-semibold tracking-wider text-[#006A67]">
              Get in Touch
            </span>
            <h2 className="font-headline text-2xl md:text-[32px] md:leading-[40px] font-semibold text-[#142B45] text-balance">
              Let’s Connect and Create Meaningful Impact
            </h2>
            <p className="text-[17px] leading-[28px] text-[#43474D] max-w-prose text-pretty">
              I welcome opportunities to collaborate, exchange knowledge and contribute to initiatives that strengthen humanitarian response, programme quality, accountability and sustainable development.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-[#142B45] text-white text-sm font-semibold transition-colors duration-150 hover:bg-[#006A67] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006A67] focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Send an Email</span>
              </a>

              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded border border-[#142B45] bg-white text-[#142B45] text-sm font-semibold transition-colors duration-150 hover:bg-[#EAF1FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#142B45] focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call Me</span>
              </a>

              <button
                type="button"
                onClick={onOpenCvModal}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-[#006A67] text-white text-sm font-semibold transition-colors duration-150 hover:bg-[#142B45] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006A67] focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download My CV</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-[#C4C6CE] rounded-lg p-6 flex flex-col gap-4">
            <div className="flex items-center gap-4 pb-3 border-b border-[#C4C6CE]">
              <User className="w-5 h-5 text-[#006A67] shrink-0" aria-hidden="true" />
              <div className="flex flex-col">
                <span className="text-xs font-semibold text-[#43474D]">Name</span>
                <span className="font-title text-base font-semibold text-[#142B45]">
                  {CONTACT_INFO.name}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#C4C6CE]">
              <div className="flex items-center gap-4 min-w-0">
                <Mail className="w-5 h-5 text-[#006A67] shrink-0" aria-hidden="true" />
                <div className="flex flex-col min-w-0">
                  <span className="text-xs font-semibold text-[#43474D]">Email</span>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="text-[15px] text-[#142B45] hover:text-[#006A67] transition-colors duration-150 truncate"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(CONTACT_INFO.email, 'email')}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-[#C4C6CE] text-xs font-semibold text-[#43474D] hover:bg-[#E9EDF0] hover:text-[#142B45] transition-colors shrink-0"
              >
                {copiedField === 'email' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#006A67]" aria-hidden="true" />
                    <span className="text-[#006A67]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#C4C6CE]">
              <div className="flex items-center gap-4 min-w-0">
                <Phone className="w-5 h-5 text-[#006A67] shrink-0" aria-hidden="true" />
                <div className="flex flex-col min-w-0">
                  <span className="text-xs font-semibold text-[#43474D]">Phone</span>
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="text-[15px] text-[#142B45] hover:text-[#006A67] transition-colors duration-150 tabular-nums"
                  >
                    {CONTACT_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(CONTACT_INFO.phoneDisplay, 'phone')}
                aria-label="Copy phone number"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-[#C4C6CE] text-xs font-semibold text-[#43474D] hover:bg-[#E9EDF0] hover:text-[#142B45] transition-colors shrink-0"
              >
                {copiedField === 'phone' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#006A67]" aria-hidden="true" />
                    <span className="text-[#006A67]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center gap-4 pb-3 border-b border-[#C4C6CE]">
              <MapPin className="w-5 h-5 text-[#006A67] shrink-0" aria-hidden="true" />
              <div className="flex flex-col">
                <span className="text-xs font-semibold text-[#43474D]">Location</span>
                <span className="text-[15px] text-[#142B45]">
                  {CONTACT_INFO.location}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Link2 className="w-5 h-5 text-[#43474D] shrink-0" aria-hidden="true" />
              <div className="flex flex-col">
                <span className="text-xs font-semibold text-[#43474D]">
                  LinkedIn (Optional)
                </span>
                <span className="text-[13px] text-[#43474D]">
                  {CONTACT_INFO.linkedinNote}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
