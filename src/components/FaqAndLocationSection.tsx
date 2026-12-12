import {useState} from 'react';
import {ChevronDown, Copy, ExternalLink, MapPin, Phone} from 'lucide-react';
import pjBuildingExteriorImg from '../assets/images/pj_building_exterior_1797079385014.jpg';
import {buildSmsUri, CLINIC_FAQS, CLINIC_INFO} from '../data/clinicData';
import {ClinicImage} from './ClinicImage';
import {GoogleFormConsultCard} from './GoogleFormConsultCard';

export function FaqAndLocationSection() {
  const [openFaqIndices, setOpenFaqIndices] = useState<number[]>(() =>
    CLINIC_FAQS.map((_, idx) => idx)
  );
  const [copiedAddress, setCopiedAddress] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(CLINIC_INFO.address);
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2000);
    } catch {
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2000);
    }
  };

  return (
    <section id="location" className="py-16 sm:py-24 border-t border-[#E5E0D8] bg-[#FAF9F6]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* FAQ & Post-Care Guide */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold text-[#0E7490] mb-2">
              자주 묻는 질문 · 시술 안내
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1B19]">
              내원 전 궁금한 점을 미리 확인하세요
            </h2>
            <p className="mt-3 text-sm text-[#5C5750] leading-relaxed">
              통증 관리, 화요일 야간진료, 정품·정량 확인 및 시술 후 주의사항 등 고객님들이 가장 자주 문의하시는 안내입니다.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#E5E0D8] border-y border-[#E5E0D8]">
            {CLINIC_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndices.includes(idx);
              const toggleFaq = () => {
                setOpenFaqIndices((prev) =>
                  prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
                );
              };
              return (
                <div key={faq.question} className="py-4">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={toggleFaq}
                    className="w-full flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 sm:gap-4 text-left cursor-pointer group"
                  >
                    <span className="text-base font-semibold text-[#1C1B19] group-hover:text-[#0E7490] transition-colors">
                      {faq.question}
                    </span>
                    <span className="flex items-center gap-2 shrink-0 ml-auto">
                      <span
                        className={`text-xs sm:text-sm whitespace-nowrap ${
                          faq.highlightQuickAnswer
                            ? 'font-bold text-[#C21875]'
                            : 'font-semibold text-[#0E7490]'
                        }`}
                      >
                        {faq.quickAnswer}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#0891B2] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </span>
                  </button>
                  {isOpen && (
                    <p className="mt-2 text-sm leading-[1.6] text-[#5C5750] pr-6">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Directions, Schedule & Inline Consultation Form */}
        <div className="pt-12 border-t border-[#E5E0D8] grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Portrait North-Up Map + Side Orientation Details + Hours */}
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E5E0D8] rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div>
              <p className="text-xs font-semibold text-[#0E7490] mb-2">
                오시는길 · 방위 기준 약도 (북쪽 N 위쪽 고정)
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1B19]">
                청담역 8번 출구 바로미 피부과의원
              </h2>

              <div className="mt-5 p-4 rounded-xl bg-[#E8F4FC] border border-[#BDE0F5] space-y-2.5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#C21875] mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm font-semibold text-[#0F2942]">
                        {CLINIC_INFO.address}
                      </p>
                      <p className="text-xs text-[#2C4A66] mt-0.5">{CLINIC_INFO.subway}</p>
                      <p className="text-xs text-[#2C4A66] mt-0.5">{CLINIC_INFO.parking}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-[#0E7490] bg-[#FFFFFF] border border-[#BDE0F5] hover:bg-[#0E7490] hover:text-[#FFFFFF] rounded-md shrink-0 cursor-pointer transition-colors"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{copiedAddress ? '복사됨' : '주소복사'}</span>
                  </button>
                </div>
              </div>

              {/* Portrait North-Up Map (2/3 Left) + Directional Summary & Map App Links (1/3 Right) */}
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
                {/* Portrait North-Up Map Card (2/3 width) */}
                <div className="sm:col-span-8 rounded-xl border border-[#BDE0F5] bg-[#E8F4FC] p-3.5 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-[11px] mb-2">
                    <span className="font-bold text-[#0F2942]">정북(N↑) 세로 약도</span>
                    <span className="font-mono tabular-nums font-semibold text-[#C21875]">
                      북쪽 직진 135m
                    </span>
                  </div>

                  <svg
                    viewBox="0 0 320 380"
                    className="w-full h-auto rounded-lg bg-[#F5FAFE] border border-[#BDE0F5]"
                    role="img"
                    aria-label="북쪽을 위로 고정한 세로형 약도: 7호선 청담역 학동로·삼성로 사거리 북서쪽 8번 출구에서 삼성로 서측 보도를 따라 북쪽(청담사거리 방면)으로 135m 직진하면 바로미 피부과의원(삼성로 725 피제이빌딩 4층) 위치"
                  >
                    {/* Top North Compass Indicator */}
                    <rect x="48" y="8" width="224" height="22" rx="11" fill="#0E7490" />
                    <text
                      x="160"
                      y="22.5"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="10"
                      fontWeight="700"
                    >
                      ↑ N 북쪽 (청담사거리 · 도산대로)
                    </text>

                    {/* Vertical Avenue: 삼성로 (South <-> North) */}
                    <rect x="138" y="36" width="44" height="306" rx="4" fill="#DCECF8" />
                    <line
                      x1="160"
                      y1="42"
                      x2="160"
                      y2="336"
                      stroke="#FFFFFF"
                      strokeWidth="2"
                      strokeDasharray="6 6"
                    />
                    <text x="160" y="128" textAnchor="middle" fill="#0E7490" fontSize="10" fontWeight="700">
                      삼
                    </text>
                    <text x="160" y="142" textAnchor="middle" fill="#0E7490" fontSize="10" fontWeight="700">
                      성
                    </text>
                    <text x="160" y="156" textAnchor="middle" fill="#0E7490" fontSize="10" fontWeight="700">
                      로
                    </text>

                    {/* Horizontal Avenue: 학동로 + Subway Line 7 (West <-> East) */}
                    <rect x="8" y="238" width="304" height="40" rx="4" fill="#D5E7F5" />
                    <line
                      x1="14"
                      y1="258"
                      x2="306"
                      y2="258"
                      stroke="#4D7C5D"
                      strokeWidth="2.5"
                      strokeDasharray="5 4"
                    />
                    <text x="64" y="253" textAnchor="middle" fill="#2C4A66" fontSize="9" fontWeight="700">
                      ← W 서 (강남구청)
                    </text>
                    <text x="256" y="253" textAnchor="middle" fill="#2C4A66" fontSize="9" fontWeight="700">
                      동 E (영동대로) →
                    </text>
                    <rect x="122" y="249" width="76" height="18" rx="9" fill="#4D7C5D" />
                    <text x="160" y="261.5" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="700">
                      7호선 청담역
                    </text>

                    {/* 4 Corner Exits of Hakdong-ro x Samseong-ro */}
                    {/* NW: Exit 8 (Active Departure) */}
                    <rect x="54" y="206" width="70" height="24" rx="6" fill="#0E7490" />
                    <text x="89" y="221.5" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">
                      8번 출구
                    </text>

                    {/* NE: Exit 9 */}
                    <rect x="192" y="206" width="72" height="24" rx="6" fill="#FFFFFF" stroke="#B8D4EA" />
                    <text x="228" y="221.5" textAnchor="middle" fill="#3B5975" fontSize="9.5" fontWeight="600">
                      9번 출구
                    </text>

                    {/* SW: Exit 7 */}
                    <rect x="62" y="286" width="62" height="22" rx="6" fill="#FFFFFF" stroke="#B8D4EA" />
                    <text x="93" y="300.5" textAnchor="middle" fill="#3B5975" fontSize="9.5" fontWeight="600">
                      7번 출구
                    </text>

                    {/* SE: Exit 10 */}
                    <rect x="192" y="286" width="72" height="22" rx="6" fill="#FFFFFF" stroke="#B8D4EA" />
                    <text x="228" y="300.5" textAnchor="middle" fill="#3B5975" fontSize="9.5" fontWeight="600">
                      10번 출구
                    </text>

                    {/* Nearby Landmarks for Immediate Orientation */}
                    <rect x="14" y="158" width="98" height="24" rx="5" fill="#FFFFFF" stroke="#BDE0F5" />
                    <text x="63" y="173.5" textAnchor="middle" fill="#2C4A66" fontSize="8.5" fontWeight="600">
                      청담 우리들병원
                    </text>

                    <rect x="192" y="158" width="98" height="24" rx="5" fill="#FFFFFF" stroke="#BDE0F5" />
                    <text x="241" y="173.5" textAnchor="middle" fill="#2C4A66" fontSize="8.5" fontWeight="600">
                      청담동 성당 방면
                    </text>

                    {/* Walking Path straight NORTH from Exit 8 along West sidewalk */}
                    <line
                      x1="132"
                      y1="204"
                      x2="132"
                      y2="88"
                      stroke="#C21875"
                      strokeWidth="3"
                      strokeDasharray="4 3"
                    />
                    <polygon points="132,80 127,90 137,90" fill="#C21875" />

                    {/* Distance Pill */}
                    <rect x="14" y="116" width="108" height="30" rx="6" fill="#FDF7FA" stroke="#C21875" strokeWidth="1" />
                    <text x="68" y="129" textAnchor="middle" fill="#C21875" fontSize="9" fontWeight="700">
                      북쪽 직진 135m
                    </text>
                    <text x="68" y="140.5" textAnchor="middle" fill="#5C5750" fontSize="8">
                      도보 2분 · 횡단없음
                    </text>

                    {/* Destination Pin & Card: 바로미 피부과의원 (NW quadrant, West side of Samseong-ro) */}
                    <circle cx="132" cy="73" r="5" fill="#C21875" />
                    <rect x="12" y="46" width="112" height="54" rx="8" fill="#C21875" />
                    <text x="68" y="65" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700">
                      바로미 피부과의원
                    </text>
                    <text x="68" y="79" textAnchor="middle" fill="#FCE7F3" fontSize="8.5" fontWeight="600">
                      피제이빌딩 4층
                    </text>
                    <text x="68" y="92" textAnchor="middle" fill="#FCE7F3" fontSize="8">
                      삼성로 725 (서편)
                    </text>

                    {/* Bottom South Compass Indicator */}
                    <rect x="48" y="348" width="224" height="22" rx="11" fill="#DCECF8" />
                    <text
                      x="160"
                      y="362.5"
                      textAnchor="middle"
                      fill="#2C4A66"
                      fontSize="9.5"
                      fontWeight="600"
                    >
                      ↓ S 남쪽 (삼성중앙역 · 봉은사로)
                    </text>
                  </svg>
                </div>

                {/* Right Beside Portrait Map (1/3 width): Simplified Exit 8 Guide, Building Photo & Map App Links */}
                <div className="sm:col-span-4 flex flex-col justify-between space-y-3">
                  <div className="p-4 rounded-xl bg-[#FDF7FA] border border-[#C21875]/30">
                    <h3 className="text-base sm:text-lg font-bold text-[#C21875] leading-snug">
                      청담역 8번 출구
                    </h3>
                    <p className="mt-2 text-xs text-[#1C1B19] leading-relaxed">
                      7호선 8번 출구로 나오신 후 삼성로를 따라 북쪽 청담사거리 방향으로 135m 직진하시면 피제이빌딩이 보입니다.
                    </p>
                  </div>

                  {/* Nearby PJ Building Exterior Preview Card */}
                  <div className="rounded-xl overflow-hidden border border-[#BDE0F5] bg-[#FFFFFF]">
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#E8F4FC]">
                      <ClinicImage
                        src={pjBuildingExteriorImg}
                        alt="서울 강남구 삼성로 725 피제이빌딩 외관 전경 안내 이미지 (4층 바로미 피부과의원)"
                        fallbackTitle="피제이빌딩 (삼성로 725 · 4층)"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="px-3 py-2.5 bg-[#E8F4FC]/60 border-t border-[#BDE0F5] flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#0F2942] truncate">
                          피제이빌딩 (4층 진료)
                        </p>
                        <p className="text-[11px] text-[#2C4A66] truncate">
                          삼성로 725 · 외관 예시 이미지
                        </p>
                      </div>
                      <a
                        href="https://map.naver.com/p/search/%EC%84%9C%EC%9A%B8%20%EA%B0%95%EB%82%A8%EA%B5%AC%20%EC%82%BC%EC%84%B1%EB%A1%9C%20725"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0E7490] hover:text-[#C21875] whitespace-nowrap shrink-0 transition-colors"
                      >
                        <span>실사 보기</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-[11px] font-medium text-[#5C5750]">
                      실시간 지도 앱으로 길찾기
                    </p>
                    <div className="grid grid-cols-1 gap-2">
                      <a
                        href="https://map.naver.com/p/search/%EC%84%9C%EC%9A%B8%20%EA%B0%95%EB%82%A8%EA%B5%AC%20%EC%82%BC%EC%84%B1%EB%A1%9C%20725"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center px-3 py-2.5 text-xs font-semibold text-[#FFFFFF] bg-[#0E7490] hover:bg-[#0891B2] rounded-lg transition-colors text-center"
                      >
                        네이버 지도 열기
                      </a>
                      <a
                        href="https://www.google.com/maps/search/?api=1&query=%EC%84%9C%EC%9A%B8%ED%8A%B9%EB%B3%84%EC%8B%9C+%EA%B0%95%EB%82%A8%EA%B5%AC+%EC%82%BC%EC%84%B1%EB%A1%9C+725"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center px-3 py-2.5 text-xs font-semibold text-[#0E7490] bg-[#E8F4FC] border border-[#BDE0F5] hover:bg-[#0E7490] hover:text-[#FFFFFF] rounded-lg transition-colors text-center"
                      >
                        Google 지도 열기
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Hours Table */}
            <div className="pt-4 border-t border-[#E5E0D8]">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-[#1C1B19]">진료 시간 안내</span>
                <a
                  href={`tel:${CLINIC_INFO.phone}`}
                  className="inline-flex items-center gap-1.5 text-sm font-mono tabular-nums font-semibold text-[#0E7490] hover:underline"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{CLINIC_INFO.phone}</span>
                </a>
              </div>
              <dl className="divide-y divide-[#E5E0D8] text-sm">
                {CLINIC_INFO.hours.map((row) => (
                  <div
                    key={row.day}
                    className="py-2.5 flex flex-wrap items-center justify-between gap-2"
                  >
                    <dt className="font-medium text-[#1C1B19]">{row.day}</dt>
                    <dd className="flex items-center gap-3">
                      <span className="text-xs text-[#5C5750]">{row.note}</span>
                      <span
                        className={`font-mono tabular-nums font-semibold ${
                          row.time === '정기 휴진'
                            ? 'text-[#8B3A3A]'
                            : row.day.includes('화요일')
                              ? 'text-[#C21875]'
                              : 'text-[#1C1B19]'
                        }`}
                      >
                        {row.time}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Right: Inline Google Form & SMS Consultation Card */}
          <div className="lg:col-span-5 bg-[#FFFFFF] border border-[#E5E0D8] rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <GoogleFormConsultCard idPrefix="location-gform" />

            <div className="mt-6 pt-5 border-t border-[#E5E0D8] flex flex-wrap items-center justify-between gap-3 text-xs text-[#5C5750]">
              <span>모바일 문자로 바로 문의하려면</span>
              <a
                href={buildSmsUri(`[${CLINIC_INFO.name} 빠른 상담] 상담 문의드립니다.`)}
                className="font-mono tabular-nums font-semibold text-[#7C634B] hover:underline"
              >
                {CLINIC_INFO.smsPhone} 문자 연결 →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
