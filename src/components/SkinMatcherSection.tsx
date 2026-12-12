import {useState} from 'react';
import {ArrowRight, Check} from 'lucide-react';
import {SKIN_CONCERNS, TREATMENTS} from '../data/clinicData';

interface SkinMatcherSectionProps {
  onOpenBooking: (presetTreatment?: string) => void;
}

const DOWNTIME_OPTIONS = [
  {id: 'zero', label: '당일 일상복귀 필수 (다운타임 최소화)'},
  {id: 'mild', label: '1-2일 가벼운 회복 가능 (집중 재생)'},
] as const;

const PAIN_OPTIONS = [
  {id: 'gentle', label: '통증에 예민함 · 무통/쿨링 케어 우선'},
  {id: 'standard', label: '일반 연고마취로 충분함'},
] as const;

export function SkinMatcherSection({onOpenBooking}: SkinMatcherSectionProps) {
  const [selectedConcernId, setSelectedConcernId] = useState<string>(SKIN_CONCERNS[0].id);
  const [downtimePref, setDowntimePref] = useState<'zero' | 'mild'>('zero');
  const [painPref, setPainPref] = useState<'gentle' | 'standard'>('gentle');

  const activeConcern =
    SKIN_CONCERNS.find((item) => item.id === selectedConcernId) || SKIN_CONCERNS[0];
  const matchedTreatments = TREATMENTS.filter((t) =>
    activeConcern.recommendedIds.includes(t.id)
  );

  const anesthesiaAdvice =
    painPref === 'gentle'
      ? '마취통증의학과 전문의의 다중 쿨링 + 국소·수면 맞춤 통증 케어 우선 배정'
      : '고농도 연고 마취 + 장비 자체 쿨링(STC/ICD) 기반 표준 케어';

  const downtimeAdvice =
    downtimePref === 'zero'
      ? '비침습 리프팅 및 LDM 진정 마무리를 결합해 시술 직후 약속·출근 가능'
      : '진피 재생 효과를 극대화하는 스킨부스터·맨홀주사 집중 병행 권장';

  return (
    <section id="matcher" className="py-16 sm:py-24 border-t border-[#E5E0D8] bg-[#F2EFE9]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#7C634B] mb-2">
            인터랙티브 맞춤 시술 매칭
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#1C1B19]">
            피부 고민과 라이프스타일에 맞는 프로토콜 찾기
          </h2>
          <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#5C5750]">
            현재 가장 신경 쓰이는 피부 고민과 회복 일정, 통증 민감도를 선택하면 바로미 피부과의원의 대표 시술 조합을 바로 확인하실 수 있습니다.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Selector Panel */}
          <div className="lg:col-span-6 bg-[#FFFFFF] border border-[#E5E0D8] rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-7">
            <div>
              <h3 className="text-sm font-semibold text-[#1C1B19] mb-3">
                01. 가장 개선하고 싶은 피부 고민
              </h3>
              <div className="space-y-2.5">
                {SKIN_CONCERNS.map((concern) => {
                  const selected = concern.id === selectedConcernId;
                  return (
                    <button
                      key={concern.id}
                      type="button"
                      onClick={() => setSelectedConcernId(concern.id)}
                      className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#0E7490] text-[#FFFFFF] border-[#0E7490]'
                          : 'bg-[#FAF9F6] text-[#1C1B19] border-[#E5E0D8] hover:border-[#0891B2]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-sm sm:text-[15px] font-semibold">
                          {concern.label}
                        </span>
                        {selected && <Check className="w-4 h-4 shrink-0 text-[#E0F2FE]" />}
                      </div>
                      <p
                        className={`mt-1 text-xs leading-relaxed ${
                          selected ? 'text-[#E0F2FE]' : 'text-[#5C5750]'
                        }`}
                      >
                        {concern.detail}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4 border-t border-[#E5E0D8]">
              <div>
                <h3 className="text-xs font-semibold text-[#1C1B19] mb-2.5">
                  02. 희망 회복 기간
                </h3>
                <div className="space-y-2">
                  {DOWNTIME_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setDowntimePref(opt.id)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                        downtimePref === opt.id
                          ? 'bg-[#0891B2] text-[#FFFFFF] border-[#0891B2]'
                          : 'bg-[#FAF9F6] text-[#5C5750] border-[#E5E0D8] hover:text-[#0E7490] hover:border-[#0891B2]/50'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold text-[#1C1B19] mb-2.5">
                  03. 통증 케어 선호도
                </h3>
                <div className="space-y-2">
                  {PAIN_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setPainPref(opt.id)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                        painPref === opt.id
                          ? 'bg-[#0891B2] text-[#FFFFFF] border-[#0891B2]'
                          : 'bg-[#FAF9F6] text-[#5C5750] border-[#E5E0D8] hover:text-[#0E7490] hover:border-[#0891B2]/50'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Recommendation Output (Soft Sky Blue Surface + Cyan & Magenta Hierarchy) */}
          <div className="lg:col-span-6 bg-[#E8F4FC] text-[#0F2942] border border-[#BDE0F5] rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 text-xs text-[#0E7490] font-semibold">
                <span>바로미 맞춤 추천 프로토콜</span>
                <span className="font-mono">1:1 PROTOCOL</span>
              </div>

              <h3 className="mt-4 font-serif text-2xl sm:text-[26px] font-semibold leading-snug text-[#0F2942]">
                {activeConcern.protocolTitle}
              </h3>

              <p className="mt-3 text-sm sm:text-[15px] leading-[1.7] text-[#2C4A66]">
                {activeConcern.protocolSummary}
              </p>

              <div className="mt-6 pt-6 border-t border-[#BDE0F5] space-y-4 text-xs sm:text-sm">
                <div>
                  <p className="text-[#0E7490] font-semibold">통증 관리 방향</p>
                  <p className="mt-1 text-[#0F2942]">{anesthesiaAdvice}</p>
                </div>
                <div>
                  <p className="text-[#0E7490] font-semibold">일상복귀 가이드</p>
                  <p className="mt-1 text-[#0F2942]">{downtimeAdvice}</p>
                </div>
                <div>
                  <p className="text-[#C21875] font-semibold">기대 변화 시기</p>
                  <p className="mt-1 text-[#0F2942] font-medium tabular-nums">
                    {activeConcern.expectedTimeline}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-[#BDE0F5]">
                <p className="text-xs text-[#0E7490] font-semibold mb-3">포함 주요 시술</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {matchedTreatments.map((item) => (
                    <div
                      key={item.id}
                      className="p-3.5 rounded-xl bg-[#FFFFFF]/85 border border-[#BDE0F5]"
                    >
                      <p className="text-sm font-semibold text-[#0F2942]">{item.name}</p>
                      <p className="mt-1 text-xs text-[#3B5975] tabular-nums">
                        {item.duration} · {item.recovery}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-[#BDE0F5] flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-[#3B5975]">
                실제 시술은 원장님 피부 두께·탄력 정밀 진단 후 최종 결정됩니다.
              </p>
              <button
                type="button"
                onClick={() => onOpenBooking(activeConcern.protocolTitle)}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#FFFFFF] bg-[#C21875] hover:bg-[#9E135F] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
              >
                <span>이 프로토콜로 진료예약하기</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
