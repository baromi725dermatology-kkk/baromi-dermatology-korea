import {useState} from 'react';
import {ArrowUpRight} from 'lucide-react';
import {TREATMENTS, TREATMENT_CATEGORIES} from '../data/clinicData';

interface TreatmentSectionProps {
  onOpenBooking: (presetTreatment?: string) => void;
}

export function TreatmentSection({onOpenBooking}: TreatmentSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filteredTreatments =
    activeCategory === 'all'
      ? TREATMENTS
      : TREATMENTS.filter((item) => item.category === activeCategory);

  return (
    <section id="treatments" className="py-16 sm:py-24 border-t border-[#E5E0D8] bg-[#FAF9F6]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E5E0D8]">
          <div>
            <p className="text-xs font-medium text-[#7C634B] mb-2">
              시그니처 진료 프로그램
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#1C1B19]">
              바로미 피부과의원 핵심 클리닉 안내
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="시술 카테고리 선택"
            className="flex items-center gap-1.5 p-1 bg-[#F2EFE9] border border-[#E5E0D8] rounded-xl overflow-x-auto max-w-full"
          >
            {TREATMENT_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[38px] ${
                    isSelected
                      ? 'bg-[#FFFFFF] text-[#1C1B19] shadow-xs'
                      : 'text-[#5C5750] hover:text-[#1C1B19]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredTreatments.map((treatment, index) => (
            <article
              key={treatment.id}
              className={`bg-[#FFFFFF] border border-[#E5E0D8] rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-colors hover:border-[#7C634B]/60 ${
                index === 0 && filteredTreatments.length % 2 === 1 ? 'md:col-span-2' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-4 text-xs text-[#5C5750]">
                  <span className="font-medium text-[#7C634B]">{treatment.categoryLabel}</span>
                  <span className="font-mono">{treatment.englishName}</span>
                </div>

                <h3 className="mt-3 font-serif text-xl sm:text-2xl font-semibold text-[#1C1B19]">
                  {treatment.name}
                </h3>

                <p className="mt-3 text-sm sm:text-[15px] leading-[1.7] text-[#5C5750]">
                  {treatment.summary}
                </p>

                {/* Unboxed clinical highlights with clean typographic separation */}
                <div className="mt-5 pt-4 border-t border-[#E5E0D8] flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#1C1B19]">
                  {treatment.highlights.map((highlight, idx) => (
                    <span key={highlight} className="inline-flex items-center gap-3">
                      <span>{highlight}</span>
                      {idx < treatment.highlights.length - 1 && (
                        <span aria-hidden="true" className="text-[#7C634B]">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#E5E0D8]">
                <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div>
                    <dt className="text-[#5C5750]">적용 부위</dt>
                    <dd className="mt-1 font-medium text-[#1C1B19]">{treatment.target}</dd>
                  </div>
                  <div>
                    <dt className="text-[#5C5750]">소요 시간</dt>
                    <dd className="mt-1 font-medium text-[#1C1B19] tabular-nums">
                      {treatment.duration}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#5C5750]">통증 케어</dt>
                    <dd className="mt-1 font-medium text-[#1C1B19]">{treatment.anesthesia}</dd>
                  </div>
                  <div>
                    <dt className="text-[#5C5750]">회복·주기</dt>
                    <dd className="mt-1 font-medium text-[#1C1B19]">{treatment.recovery}</dd>
                  </div>
                </dl>

                <div className="mt-6 flex items-center justify-between gap-4">
                  <span className="text-xs text-[#5C5750] tabular-nums">
                    권장 주기: {treatment.cycle}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenBooking(treatment.name)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-[#0E7490] bg-[#E8F4FC] border border-[#BDE0F5] hover:bg-[#0E7490] hover:text-[#FFFFFF] hover:border-[#0E7490] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[38px]"
                  >
                    <span>이 시술 상담 예약</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
