import {useState} from 'react';
import {
  ArrowUp,
  CalendarCheck,
  ChevronRight,
  Clock,
  MapPin,
  MessageSquare,
  MessageSquareText,
  Phone,
  Sparkles,
  X,
} from 'lucide-react';
import {CLINIC_INFO} from '../data/clinicData';

interface FloatingSidebarProps {
  onOpenBooking: (presetTreatment?: string) => void;
  onOpenSmsConsult: () => void;
}

export function FloatingSidebar({
  onOpenBooking,
  onOpenSmsConsult,
}: FloatingSidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [showHoursPopover, setShowHoursPopover] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(false);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(CLINIC_INFO.phone);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2200);
    } catch {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2200);
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
    setMobileExpanded(false);
  };

  const scrollToTop = () => {
    window.scrollTo({top: 0, behavior: 'smooth'});
    setMobileExpanded(false);
  };

  return (
    <>
      {/* Desktop Floating Sidebar (lg+) */}
      <aside
        aria-label="빠른 상담 플로팅 사이드바"
        className="hidden lg:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-2"
      >
        {showHoursPopover && !collapsed && (
          <div className="mb-1 w-72 bg-[#FFFFFF]/10 backdrop-blur-[2px] border border-[#1C1B19]/15 rounded-xl shadow-lg p-4 text-left [text-shadow:0_1px_2px_rgba(255,255,255,0.85)]">
            <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-[#1C1B19]/10">
              <span className="text-sm font-semibold text-[#1C1B19]">
                바로미 피부과의원 진료시간
              </span>
              <button
                type="button"
                onClick={() => setShowHoursPopover(false)}
                aria-label="진료시간 창 닫기"
                className="text-[#5C5750] hover:text-[#1C1B19] p-1 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <dl className="space-y-2 text-xs">
              {CLINIC_INFO.hours.map((row) => (
                <div key={row.day} className="flex items-center justify-between gap-2">
                  <dt className="text-[#5C5750] font-medium">{row.day}</dt>
                  <dd className="font-mono tabular-nums text-[#1C1B19] font-medium">{row.time}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 pt-2.5 border-t border-[#1C1B19]/10 text-[11px] font-medium text-[#7C634B]">
              화요일 21:00 야간진료 · 수/일 휴진
            </p>
          </div>
        )}

        <div className="bg-[#FFFFFF]/10 backdrop-blur-[2px] border border-[#1C1B19]/15 rounded-2xl shadow-lg overflow-hidden transition-transform duration-200">
          {/* Header / Collapse Control */}
          <div className="flex items-center justify-between px-3 py-2.5 bg-[#DFF0FB]/90 text-[#0F2942] border-b border-[#BDE0F5]">
            {!collapsed && (
              <span className="text-[11px] font-semibold tracking-wide whitespace-nowrap pr-2">
                QUICK MENU
              </span>
            )}
            <button
              type="button"
              onClick={() => {
                setCollapsed((prev) => !prev);
                setShowHoursPopover(false);
              }}
              aria-label={collapsed ? '플로팅 사이드바 펼치기' : '플로팅 사이드바 접기'}
              className="p-1 rounded hover:bg-[#0891B2]/15 transition-colors cursor-pointer mx-auto"
            >
              <ChevronRight
                className={`w-4 h-4 text-[#0E7490] transition-transform duration-200 ${collapsed ? 'rotate-180' : ''}`}
              />
            </button>
          </div>

          {/* Floating Dock Actions */}
          <div className="flex flex-col divide-y divide-[#1C1B19]/10 [text-shadow:0_1px_2px_rgba(255,255,255,0.85)]">
            <button
              type="button"
              onClick={onOpenSmsConsult}
              title={`휴대폰 문자상담 (${CLINIC_INFO.smsPhone})`}
              className="group flex items-center gap-3 px-3.5 py-3 text-left hover:bg-[#FFFFFF]/25 transition-colors cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 text-[#0891B2] shrink-0" />
              {!collapsed && (
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-[#0E7490] whitespace-nowrap">
                    문자상담
                  </div>
                  <div className="text-[11px] font-mono tabular-nums text-[#0891B2]">
                    {CLINIC_INFO.smsPhone}
                  </div>
                </div>
              )}
            </button>

            <button
              type="button"
              onClick={() => onOpenBooking()}
              title="상담신청 제출"
              className="group flex items-center gap-3 px-3.5 py-3 text-left hover:bg-[#FFFFFF]/25 transition-colors cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4 text-[#C21875] shrink-0" />
              {!collapsed && (
                <span className="text-xs font-semibold text-[#C21875] whitespace-nowrap">
                  상담신청 제출
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={handleCopyPhone}
              title={`대표전화 ${CLINIC_INFO.phone} 복사`}
              className="group flex items-center gap-3 px-3.5 py-3 text-left hover:bg-[#FFFFFF]/25 transition-colors cursor-pointer"
            >
              <Phone className="w-4 h-4 text-[#1C1B19] shrink-0" />
              {!collapsed && (
                <div className="min-w-0">
                  <div className="text-xs font-medium text-[#1C1B19] whitespace-nowrap">
                    {copiedPhone ? '번호 복사됨' : '전화상담'}
                  </div>
                  <div className="text-[11px] font-mono tabular-nums text-[#5C5750]">
                    {CLINIC_INFO.phone}
                  </div>
                </div>
              )}
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('matcher')}
              title="고민별 맞춤 시술 찾기"
              className="group flex items-center gap-3 px-3.5 py-3 text-left hover:bg-[#FFFFFF]/25 transition-colors cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-[#1C1B19] shrink-0" />
              {!collapsed && (
                <span className="text-xs font-medium text-[#1C1B19] whitespace-nowrap">
                  맞춤시술
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setShowHoursPopover((prev) => !prev)}
              title="진료시간 안내"
              aria-expanded={showHoursPopover}
              className={`group flex items-center gap-3 px-3.5 py-3 text-left transition-colors cursor-pointer ${
                showHoursPopover ? 'bg-[#FFFFFF]/25' : 'hover:bg-[#FFFFFF]/25'
              }`}
            >
              <Clock className="w-4 h-4 text-[#1C1B19] shrink-0" />
              {!collapsed && (
                <span className="text-xs font-medium text-[#1C1B19] whitespace-nowrap">
                  진료시간
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('location')}
              title="청담역 오시는길"
              className="group flex items-center gap-3 px-3.5 py-3 text-left hover:bg-[#FFFFFF]/25 transition-colors cursor-pointer"
            >
              <MapPin className="w-4 h-4 text-[#1C1B19] shrink-0" />
              {!collapsed && (
                <span className="text-xs font-medium text-[#1C1B19] whitespace-nowrap">
                  오시는길
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={scrollToTop}
              title="맨 위로 이동"
              className="flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-[#5C5750] hover:text-[#1C1B19] hover:bg-[#FFFFFF]/25 transition-colors cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5 shrink-0" />
              {!collapsed && <span className="text-[11px] font-medium">TOP</span>}
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Compact Floating Action Cluster (< lg, stays strictly < 15% mobile viewport height) */}
      <div className="lg:hidden fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2">
        {mobileExpanded && (
          <div className="bg-[#FFFFFF]/10 backdrop-blur-[2px] border border-[#1C1B19]/15 rounded-xl shadow-xl p-2 flex flex-col gap-1 min-w-[205px] [text-shadow:0_1px_2px_rgba(255,255,255,0.85)]">
            <button
              type="button"
              onClick={() => {
                setMobileExpanded(false);
                onOpenSmsConsult();
              }}
              className="flex items-center gap-2.5 px-3 py-2.5 text-sm font-semibold text-[#7C634B] hover:bg-[#FFFFFF]/25 rounded-lg cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 text-[#7C634B]" />
              <span>문자상담 ({CLINIC_INFO.smsPhone})</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileExpanded(false);
                onOpenBooking();
              }}
              className="flex items-center gap-2.5 px-3 py-2.5 text-sm font-semibold text-[#1C1B19] hover:bg-[#FFFFFF]/25 rounded-lg cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4 text-[#1C1B19] shrink-0" />
              <span className="whitespace-nowrap">상담신청 제출</span>
            </button>
            <a
              href={`tel:${CLINIC_INFO.phone}`}
              onClick={() => setMobileExpanded(false)}
              className="flex items-center gap-2.5 px-3 py-2.5 text-sm font-medium text-[#1C1B19] hover:bg-[#FFFFFF]/25 rounded-lg"
            >
              <Phone className="w-4 h-4 text-[#1C1B19]" />
              <span>전화연결 ({CLINIC_INFO.phone})</span>
            </a>
            <button
              type="button"
              onClick={() => scrollToSection('location')}
              className="flex items-center gap-2.5 px-3 py-2.5 text-sm font-medium text-[#1C1B19] hover:bg-[#FFFFFF]/25 rounded-lg cursor-pointer"
            >
              <MapPin className="w-4 h-4 text-[#1C1B19]" />
              <span>청담역 오시는길</span>
            </button>
          </div>
        )}

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="맨 위로 이동"
            className="w-11 h-11 rounded-full bg-[#FFFFFF]/10 backdrop-blur-[2px] border border-[#1C1B19]/15 shadow-md flex items-center justify-center text-[#1C1B19] hover:bg-[#FFFFFF]/25 transition-colors cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setMobileExpanded((prev) => !prev)}
            aria-label={mobileExpanded ? '상담 메뉴 닫기' : '상담신청 제출 메뉴 열기'}
            aria-expanded={mobileExpanded}
            className="h-11 px-4 rounded-full bg-[#C21875] text-[#FFFFFF] shadow-lg flex items-center gap-2 text-sm font-semibold hover:bg-[#9E135F] transition-colors cursor-pointer whitespace-nowrap"
          >
            {mobileExpanded ? (
              <>
                <X className="w-4 h-4" />
                <span>닫기</span>
              </>
            ) : (
              <>
                <MessageSquareText className="w-4 h-4" />
                <span>상담신청 제출</span>
              </>
            )}
          </button>
        </div>
      </div>
    </>
  );
}
