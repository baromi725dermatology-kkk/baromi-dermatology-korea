import {ArrowRight} from 'lucide-react';
import {CLINIC_IMAGES, CLINIC_INFO} from '../data/clinicData';
import {ClinicImage} from './ClinicImage';

interface HeroSectionProps {
  onOpenBooking: (presetTreatment?: string) => void;
}

const WEEKLY_TIMELINE = [
  {
    day: '일',
    type: 'closed' as const,
    startLabel: '휴진',
    endLabel: '휴진',
  },
  {
    day: '월',
    type: 'regular' as const,
    startLabel: '10:30',
    endLabel: '19시',
  },
  {
    day: '화',
    type: 'night' as const,
    startLabel: '10:30',
    endLabel: '21시',
  },
  {
    day: '수',
    type: 'closed' as const,
    startLabel: '휴진',
    endLabel: '휴진',
  },
  {
    day: '목',
    type: 'regular' as const,
    startLabel: '10:30',
    endLabel: '19시',
  },
  {
    day: '금',
    type: 'regular' as const,
    startLabel: '10:30',
    endLabel: '19시',
  },
  {
    day: '토',
    type: 'saturday' as const,
    startLabel: '10:00',
    endLabel: '15시',
  },
];

const KEY_FACTS = [
  {
    id: 'director',
    label: '대표원장 1:1 전담 진료',
    value: '마취통증의학과 전문의',
    detail: '통증을 줄이는 정밀 안전 프로토콜',
  },
  {
    id: 'location',
    label: '청담역 8번 출구 2분',
    value: '삼성로 725 피제이빌딩 4층',
    detail: '청담동 31-12 · 건물 내 주차 지원',
  },
  {
    id: 'hours',
    label: '진료시간 안내',
    value: '화요일 21시까지 야간진료',
    detail: '월·목·금 19시 / 토 15시 / 수·일 휴진',
  },
  {
    id: 'authentic',
    label: '정품·정량 눈앞 개봉',
    value: '100% 정품 팁 · 바이알',
    detail: '텐써마·텐테라·스컬트라·줄기세포',
  },
];

export function HeroSection({onOpenBooking}: HeroSectionProps) {
  return (
    <section id="top" className="pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* 2-Column Hero Split with matched heights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs sm:text-sm font-medium text-[#7C634B] tracking-wide mb-4">
                서울 강남구 청담동 (7호선 청담역) · 바로미 피부과 의원 {CLINIC_INFO.englishName}
              </p>

              <h1 className="font-serif text-[clamp(2.15rem,4vw,3.5rem)] font-semibold leading-[1.2] tracking-tight text-[#1C1B19]">
                통증은 덜고 본연의 탄력은 채우는 청담 맞춤 안티에이징
              </h1>

              <p className="mt-6 text-base sm:text-[17px] leading-[1.7] text-[#5C5750] max-w-[44ch]">
                마취통증의학과 전문의 유재욱 대표원장이 피부 층별 해부학을 바탕으로 텐써마·텐테라 리프팅, 스컬트라·제대혈 줄기세포, 모공·흉터 재생 치료를 1:1로 설계합니다.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E5E0D8] flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm sm:text-[15px] font-semibold text-[#FFFFFF] bg-[#C21875] hover:bg-[#9E135F] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
              >
                <span>1:1 맞춤 진료예약</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#matcher"
                className="inline-flex items-center px-5 py-3.5 text-sm sm:text-[15px] font-semibold text-[#0E7490] border border-[#0891B2]/40 bg-[#E8F4FC] hover:bg-[#0E7490] hover:text-[#FFFFFF] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
              >
                피부 고민별 프로토콜 찾기
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative h-[300px] sm:h-[420px] lg:h-full lg:min-h-[480px] rounded-2xl overflow-hidden border border-[#E5E0D8] bg-[#EBE6DD]">
              <ClinicImage
                src={CLINIC_IMAGES.heroInterior}
                alt="청담 바로미 피부과의원 트래버틴 라운지 및 리셉션 전경"
                fallbackTitle="청담 바로미 피부과의원 라운지"
                priority
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-5 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[#FAF9F6]">
                  <p className="text-sm sm:text-base font-medium">
                    청담동 프라이빗 1인 시술 · 정밀 진단 라운지
                  </p>
                  <p className="text-xs sm:text-sm font-mono tabular-nums text-[#FAF9F6]/85">
                    {CLINIC_INFO.phone} · 청담역 8번 출구
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Clinic Key-Fact Strip below the hero split */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#E5E0D8] rounded-2xl bg-[#FFFFFF] divide-y sm:divide-y-0 sm:divide-x divide-[#E5E0D8]">
          {KEY_FACTS.map((fact) => (
            <div key={fact.id} className="p-5 sm:p-6">
              <p className="text-xs font-medium text-[#7C634B]">{fact.label}</p>
              <p className="mt-1.5 text-base sm:text-[17px] font-semibold text-[#1C1B19] tabular-nums">
                {fact.value}
              </p>

              {fact.id === 'hours' ? (
                <div
                  className="mt-2.5"
                  aria-label="일월화수목금토 요일별 진료시간 그래프: 일·수 휴진, 월·목·금 10:30~19시, 화 10:30~21시(19시 이후 야간 마젠타), 토 10:00~15시"
                >
                  {/* Weekday Headers */}
                  <div className="grid grid-cols-[44px_1fr] gap-1.5 items-center mb-1">
                    <span className="text-[9px] text-[#8E877E] font-mono text-right">
                      시각
                    </span>
                    <div className="grid grid-cols-7 gap-1 items-center text-center text-[11px] font-semibold">
                      {WEEKLY_TIMELINE.map((col) => (
                        <span
                          key={col.day}
                          className={
                            col.type === 'closed'
                              ? 'text-[#8E877E]'
                              : col.type === 'night'
                                ? 'text-[#C21875] font-bold'
                                : 'text-[#1C1B19]'
                          }
                        >
                          {col.day}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Vertical Downward Bars */}
                  <div className="grid grid-cols-[44px_1fr] gap-1.5 items-stretch">
                    {/* Time Scale Axis (10:30 start for Mon-Fri -> 21:00 bottom) */}
                    <div className="relative h-[96px] text-[9px] font-mono tabular-nums text-[#8E877E] text-right select-none">
                      <span className="absolute top-[20%] right-0 leading-none whitespace-nowrap text-[#7C634B] font-semibold">
                        10시30분
                      </span>
                      <span className="absolute top-[50%] right-0 leading-none">15</span>
                      <span className="absolute top-[77%] right-0 leading-none">19</span>
                      <span className="absolute bottom-[3%] right-0 leading-none text-[#C21875] font-semibold">
                        21
                      </span>
                    </div>

                    {/* 7 Vertical Column Tracks */}
                    <div className="relative h-[96px] grid grid-cols-7 gap-1 px-1 rounded-lg bg-[#FAF9F6] border border-[#E5E0D8]/80">
                      {/* Horizontal reference lines: 10:00, 10:30, 19:00 */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-[16%] border-t border-dashed border-[#1C1B19]/15"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-[24%] border-t border-dashed border-[#7C634B]/20"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-[81%] border-t border-dashed border-[#C21875]/35"
                      />

                      {WEEKLY_TIMELINE.map((col) => (
                        <div key={col.day} className="relative h-full flex justify-center">
                          {col.type === 'closed' && (
                            <div className="relative w-3.5 sm:w-4 h-full">
                              <div className="absolute inset-x-0 top-[16%] h-[80%] rounded-sm bg-[#DFDCD6] flex flex-col items-center justify-center leading-none">
                                <span className="text-[9px] font-bold text-[#6E6860]">휴</span>
                                <span className="text-[9px] font-bold text-[#6E6860] mt-0.5">진</span>
                              </div>
                            </div>
                          )}

                          {col.type === 'regular' && (
                            <div className="relative w-3.5 sm:w-4 h-full">
                              <span className="absolute inset-x-0 top-[24%] h-[57%] rounded-sm bg-[#7C634B]" />
                            </div>
                          )}

                          {col.type === 'night' && (
                            <div className="relative w-3.5 sm:w-4 h-full">
                              {/* 10:30 - 19:00 regular segment */}
                              <span className="absolute inset-x-0 top-[24%] h-[57%] rounded-t-sm bg-[#7C634B]" />
                              {/* 19:00 - 21:00 night extension in magenta */}
                              <span className="absolute inset-x-0 top-[81%] h-[15%] rounded-b-sm bg-[#C21875]" />
                            </div>
                          )}

                          {col.type === 'saturday' && (
                            <div className="relative w-3.5 sm:w-4 h-full">
                              <span className="absolute top-[2%] left-1/2 -translate-x-1/2 text-[9px] font-mono tabular-nums font-bold text-[#C21875] leading-none whitespace-nowrap">
                                10시
                              </span>
                              {/* Starts higher right at 10:00 */}
                              <span className="absolute inset-x-0 top-[16%] h-[38%] rounded-sm bg-[#0891B2]" />
                              <span className="absolute top-[58%] left-1/2 -translate-x-1/2 text-[9px] font-mono tabular-nums font-semibold text-[#0E7490] leading-none whitespace-nowrap">
                                15시
                              </span>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Hour Footnotes */}
                  <div className="grid grid-cols-[44px_1fr] gap-1.5 items-center mt-1">
                    <span className="text-[9px] text-[#8E877E] text-right">종료</span>
                    <div className="grid grid-cols-7 gap-1 text-center text-[9px] font-mono tabular-nums leading-tight">
                      {WEEKLY_TIMELINE.map((col) => (
                        <span
                          key={col.day}
                          className={
                            col.type === 'closed'
                              ? 'text-[#8E877E]'
                              : col.type === 'night'
                                ? 'text-[#C21875] font-bold'
                                : col.type === 'saturday'
                                  ? 'text-[#0E7490] font-semibold'
                                  : 'text-[#5C5750]'
                          }
                        >
                          {col.endLabel}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <p className="mt-1 text-xs text-[#5C5750] leading-relaxed">{fact.detail}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
