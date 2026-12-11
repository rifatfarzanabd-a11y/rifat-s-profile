import { useEffect } from 'react';
import { Mail, Printer, X } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CvModal({ isOpen, onClose }: CvModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrintPortfolio = () => {
    onClose();
    window.setTimeout(() => {
      window.print();
    }, 150);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="no-print fixed inset-0 z-50 bg-[#142B45]/60 backdrop-blur-[2px] flex items-center justify-center p-4"
    >
      <div className="bg-white border border-[#C4C6CE] rounded-xl max-w-lg w-full p-6 flex flex-col gap-4 shadow-xl">
        <div className="flex items-start justify-between gap-4 border-b border-[#C4C6CE] pb-3">
          <div className="flex flex-col gap-0.5">
            <span className="text-xs font-semibold tracking-wider text-[#006A67]">
              Curriculum Vitae
            </span>
            <h3
              id="cv-modal-title"
              className="font-headline text-2xl font-semibold text-[#142B45]"
            >
              Rifat Farzana Sumi
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close CV dialog"
            className="inline-flex items-center justify-center w-9 h-9 rounded border border-[#C4C6CE] text-[#142B45] hover:bg-[#E9EDF0] transition-colors"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <p className="text-[15px] leading-[24px] text-[#43474D] text-pretty">
          Save a print-formatted PDF copy of this complete portfolio profile directly from your browser, or request the official CV document via email.
        </p>

        <div className="bg-[#F8F7F2] border border-[#C4C6CE] rounded-lg p-4 flex flex-col gap-1">
          <span className="font-title text-base font-semibold text-[#142B45]">
            Profile Snapshot
          </span>
          <span className="text-[13px] text-[#43474D]">
            15+ Years · Oxfam in Bangladesh · BDRCS · ActionAid Bangladesh · Concern Worldwide · KOICA
          </span>
          <span className="text-[13px] text-[#43474D]">
            PGD in MEAL (ABP, 2023) · MSS &amp; BSS Sociology (University of Dhaka)
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded border border-[#C4C6CE] text-sm font-semibold text-[#142B45] hover:bg-[#E9EDF0] transition-colors"
          >
            Close
          </button>
          <button
            type="button"
            onClick={handlePrintPortfolio}
            className="inline-flex items-center gap-2 px-4 py-2 rounded border border-[#142B45] bg-white text-[#142B45] text-sm font-semibold hover:bg-[#EAF1FF] transition-colors"
          >
            <Printer className="w-4 h-4" aria-hidden="true" />
            <span>Save / Print PDF</span>
          </button>
          <a
            href={`mailto:${CONTACT_INFO.email}?subject=CV%20Request%20%E2%80%94%20Rifat%20Farzana%20Sumi`}
            className="inline-flex items-center gap-2 px-5 py-2 rounded bg-[#142B45] text-white text-sm font-semibold hover:bg-[#006A67] transition-colors"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            <span>Request PDF via Email</span>
          </a>
        </div>
      </div>
    </div>
  );
}
