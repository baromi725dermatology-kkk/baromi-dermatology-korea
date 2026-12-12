import {useState} from 'react';
import {Menu, X} from 'lucide-react';

interface HeaderProps {
  onOpenBooking: (presetTreatment?: string) => void;
}

const NAV_LINKS = [
  {href: '#video-analysis', label: '영상분석'},
  {href: '#treatments', label: '시술안내'},
  {href: '#equipment', label: '보유장비'},
  {href: '#director', label: '의료진·공간'},
  {href: '#location', label: '오시는길'},
];

export function Header({onOpenBooking}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#E5E0D8]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-8">
          {/* Zone 1: Single clean wordmark */}
          <a
            href="#top"
            className="font-serif text-lg sm:text-[21px] font-semibold tracking-tight text-[#1C1B19] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7C634B]"
          >
            바로미 피부과의원
          </a>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav
            aria-label="주요 메뉴"
            className="hidden md:flex items-center gap-7 lg:gap-9 text-[15px] font-medium text-[#5C5750]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#1C1B19] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#0891B2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0891B2]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary CTA + mobile menu toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="px-4 sm:px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] bg-[#C21875] hover:bg-[#9E135F] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C21875]"
            >
              진료예약
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#E5E0D8] text-[#1C1B19] hover:bg-[#F2EFE9] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer (90% transparent background so page content stays clearly visible) */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute inset-x-0 top-full border-b border-[#1C1B19]/15 bg-[#FFFFFF]/10 backdrop-blur-[2px] shadow-lg px-4 py-4 space-y-1 [text-shadow:0_1px_2px_rgba(255,255,255,0.85)]">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-3 text-base font-semibold text-[#1C1B19] hover:bg-[#FFFFFF]/25 rounded-lg transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
