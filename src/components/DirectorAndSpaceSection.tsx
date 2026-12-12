import {useState} from 'react';
import {CLINIC_IMAGES, CLINIC_INFO, CLINIC_SPACES} from '../data/clinicData';
import {ClinicImage} from './ClinicImage';

export function DirectorAndSpaceSection() {
  const [activeSpaceId, setActiveSpaceId] = useState<string>(CLINIC_SPACES[0].id);
  const activeSpace =
    CLINIC_SPACES.find((space) => space.id === activeSpaceId) || CLINIC_SPACES[0];

  return (
    <section id="director" className="py-16 sm:py-24 border-t border-[#E5E0D8] bg-[#F2EFE9]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Part 1: Director Profile & Philosophy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-5">
            <div className="h-[300px] sm:h-[380px] lg:h-full lg:min-h-[440px] rounded-2xl overflow-hidden border border-[#E5E0D8] bg-[#EBE6DD] relative">
              <ClinicImage
                src={CLINIC_IMAGES.consultationSuite}
                alt="바로미 피부과의원 유재욱 대표원장 1:1 정밀 상담실"
                fallbackTitle="1:1 정밀 상담실"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6 text-[#FAF9F6]">
                <p className="text-xs text-[#E5D5C3] font-medium">
                  {CLINIC_INFO.director.role}
                </p>
                <p className="mt-1 font-serif text-xl sm:text-2xl font-semibold">
                  {CLINIC_INFO.director.name} 대표원장
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-[#7C634B] mb-2">
                의료진 철학 · 통증 케어 전문성
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#1C1B19]">
                대한필러학회 회장을 역임한 전문의의 섬세한 1:1 시술
              </h2>
              <p className="mt-4 text-sm sm:text-[15px] leading-[1.7] text-[#5C5750]">
                {CLINIC_INFO.director.bio}
              </p>

              {/* Credentials */}
              <div className="mt-6 pt-6 border-t border-[#E5E0D8]">
                <h3 className="text-xs font-semibold text-[#1C1B19] mb-3">
                  주요 약력 및 학술 활동
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-[#1C1B19]">
                  {CLINIC_INFO.director.credentials.map((cred) => (
                    <li key={cred} className="flex items-start gap-2">
                      <span aria-hidden="true" className="text-[#7C634B] mt-0.5">
                        ·
                      </span>
                      <span>{cred}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 3 Clinical Principles */}
            <div className="mt-8 pt-6 border-t border-[#E5E0D8] grid grid-cols-1 sm:grid-cols-3 gap-5">
              {CLINIC_INFO.director.principles.map((principle) => (
                <div key={principle.title}>
                  <h4 className="text-sm font-semibold text-[#1C1B19]">{principle.title}</h4>
                  <p className="mt-2 text-xs leading-[1.65] text-[#5C5750]">
                    {principle.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Part 2: Clinic Interior & Space Gallery */}
        <div id="spaces" className="pt-12 border-t border-[#E5E0D8]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-medium text-[#7C634B] mb-2">
                청담 바로미 피부과의원 원내 공간
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1B19]">
                프라이빗하고 안락한 원내 환경
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#5C5750]">
              라운지부터 1인 회복실, 무균 조제실까지 동선을 분리해 프라이버시를 지킵니다.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Featured Large Space Preview */}
            <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E5E0D8] rounded-2xl overflow-hidden flex flex-col">
              <div className="relative h-[260px] sm:h-[360px] lg:h-[400px] bg-[#EBE6DD]">
                <ClinicImage
                  src={activeSpace.image}
                  alt={activeSpace.title}
                  fallbackTitle={activeSpace.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-mono text-[#7C634B]">{activeSpace.zone}</p>
                  <h3 className="mt-1 font-serif text-xl font-semibold text-[#1C1B19]">
                    {activeSpace.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#5C5750] leading-relaxed">
                    {activeSpace.description}
                  </p>
                </div>
              </div>
            </div>

            {/* 6-Space Interactive Thumbnail Selector Grid */}
            <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-3">
              {CLINIC_SPACES.map((space) => {
                const isSelected = space.id === activeSpaceId;
                return (
                  <button
                    key={space.id}
                    type="button"
                    onClick={() => setActiveSpaceId(space.id)}
                    className={`group text-left rounded-xl overflow-hidden border transition-colors cursor-pointer flex flex-col bg-[#FFFFFF] ${
                      isSelected
                        ? 'border-[#1C1B19] ring-1 ring-[#1C1B19]'
                        : 'border-[#E5E0D8] hover:border-[#7C634B]'
                    }`}
                  >
                    <div className="h-24 sm:h-28 w-full overflow-hidden bg-[#EBE6DD]">
                      <ClinicImage
                        src={space.image}
                        alt={space.title}
                        fallbackTitle={space.title}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                      />
                    </div>
                    <div className="p-3">
                      <p className="text-[11px] font-mono text-[#7C634B] truncate">
                        {space.zone}
                      </p>
                      <p className="mt-0.5 text-xs sm:text-sm font-semibold text-[#1C1B19] truncate">
                        {space.title}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
