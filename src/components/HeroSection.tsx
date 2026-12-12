import {ArrowRight} from 'lucide-react';
import {CLINIC_IMAGES, CLINIC_INFO} from '../data/clinicData';
import {ClinicImage} from './ClinicImage';

interface HeroSectionProps {
  onOpenBooking: (presetTreatment?: string) => void;
}

const HOURS_BARS = [
  {
    day: '화 야간',
    barClass: 'left-[4.5%] w-[95.5%] bg-[#C21875]',
    endLabel: '10:30-21시',
    isClosed: false,
  },
  {
    day: '월목금',
    barClass: 'left-[4.5%] w-[77.3%] bg-[#7C634B]',
    endLabel: '10:30-19시',
    isClosed: false,
  },
  {
    day: '토요일',
    barClass: 'left-0 w-[45.5%] bg-[#1C1B19]',
    endLabel: '10:00-15시',
    isClosed: false,
  },
  {
    day: '수 · 일',
    barClass: '',
    endLabel: '휴진',
    isClosed: true,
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
    label: '화요일 야간진료 운영',
    value: '10:30 - 21:00',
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
                서울 강남구 청담동 · {CLINIC_INFO.englishName}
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
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm sm:text-[15px] font-medium text-[#FAF9F6] bg-[#1C1B19] hover:bg-[#7C634B] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
              >
                <span>1:1 맞춤 진료예약</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#matcher"
                className="inline-flex items-center px-5 py-3.5 text-sm sm:text-[15px] font-medium text-[#1C1B19] border border-[#E5E0D8] bg-[#FFFFFF] hover:bg-[#F2EFE9] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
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
                  className="mt-2.5 space-y-1.5"
                  aria-label="요일별 진료 가능 시간 그래프: 화요일 야간 10:30~21시, 월·목·금 10:30~19시, 토요일 10:00~15시, 수·일 휴진"
                >
                  {HOURS_BARS.map((row) => (
                    <div key={row.day} className="grid grid-cols-[44px_1fr_54px] items-center gap-2 text-[11px]">
                      <span
                        className={`font-medium whitespace-nowrap ${
                          row.isClosed ? 'text-[#A39B90]' : 'text-[#1C1B19]'
                        }`}
                      >
                        {row.day}
                      </span>
                      <div className="relative h-2 rounded-full bg-[#F2EFE9] overflow-hidden">
                        {!row.isClosed && (
                          <span
                            className={`absolute inset-y-0 rounded-full ${row.barClass}`}
                          />
                        )}
                      </div>
                      <span
                        className={`text-right font-mono tabular-nums text-[10px] whitespace-nowrap ${
                          row.isClosed ? 'text-[#A39B90] font-medium' : 'text-[#5C5750]'
                        }`}
                      >
                        {row.endLabel}
                      </span>
                    </div>
                  ))}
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
