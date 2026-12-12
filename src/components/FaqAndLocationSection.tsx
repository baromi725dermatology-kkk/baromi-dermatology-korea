import {FormEvent, useState} from 'react';
import {CheckCircle2, ChevronDown, Copy, MapPin, Phone} from 'lucide-react';
import {CLINIC_FAQS, CLINIC_INFO, TREATMENTS} from '../data/clinicData';

export function FaqAndLocationSection() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(0);
  const [copiedAddress, setCopiedAddress] = useState(false);

  // Inline Quick Consultation Form State
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [concern, setConcern] = useState(TREATMENTS[0].name);
  const [preferredDate, setPreferredDate] = useState('');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedData, setSubmittedData] = useState<{
    name: string;
    phone: string;
    concern: string;
    preferredDate: string;
  } | null>(null);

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

  const isClosedDay = (dateStr: string) => {
    if (!dateStr) return false;
    const day = new Date(dateStr).getDay();
    return day === 0 || day === 3; // Sunday (0) or Wednesday (3)
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanName = name.trim();
    const digits = phone.replace(/\D/g, '');
    if (cleanName.length < 2) {
      setErrorMsg('성함을 2자 이상 정확히 입력해 주세요.');
      return;
    }
    if (digits.length < 9 || digits.length > 11) {
      setErrorMsg('연락 가능한 휴대폰 번호(숫자 10-11자리)를 입력해 주세요.');
      return;
    }
    if (preferredDate && isClosedDay(preferredDate)) {
      setErrorMsg('선택하신 날짜는 정기 휴진일(수요일·일요일)입니다. 다른 요일을 선택해 주세요.');
      return;
    }

    setSubmittedData({
      name: cleanName,
      phone,
      concern,
      preferredDate: preferredDate || '상담 후 일정 조율',
    });
  };

  return (
    <section id="location" className="py-16 sm:py-24 border-t border-[#E5E0D8] bg-[#FAF9F6]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* FAQ & Post-Care Guide */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium text-[#7C634B] mb-2">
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
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.question} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <span className="text-base font-semibold text-[#1C1B19] group-hover:text-[#7C634B] transition-colors">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#5C5750] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm leading-[1.7] text-[#5C5750] pr-8">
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
          {/* Left: Map Schematic, Hours, Address */}
          <div className="lg:col-span-6 bg-[#FFFFFF] border border-[#E5E0D8] rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div>
              <p className="text-xs font-medium text-[#7C634B] mb-2">
                오시는길 · 진료시간
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1B19]">
                청담역 8번 출구 바로미의원
              </h2>

              <div className="mt-5 p-4 rounded-xl bg-[#FAF9F6] border border-[#E5E0D8] space-y-2.5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#7C634B] mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm font-semibold text-[#1C1B19]">
                        {CLINIC_INFO.address}
                      </p>
                      <p className="text-xs text-[#5C5750] mt-0.5">{CLINIC_INFO.subway}</p>
                      <p className="text-xs text-[#5C5750] mt-0.5">{CLINIC_INFO.parking}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#1C1B19] bg-[#FFFFFF] border border-[#E5E0D8] hover:bg-[#F2EFE9] rounded-md shrink-0 cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{copiedAddress ? '복사됨' : '주소복사'}</span>
                  </button>
                </div>
              </div>

              {/* Clean Architectural Subway Walking Schematic */}
              <div className="mt-5 rounded-xl border border-[#E5E0D8] bg-[#F8F6F1] p-4">
                <div className="flex items-center justify-between text-xs text-[#5C5750] mb-3">
                  <span className="font-medium text-[#1C1B19]">청담역 8번 출구 도보 약도</span>
                  <span className="font-mono tabular-nums">도보 약 2분 (135m)</span>
                </div>
                <svg
                  viewBox="0 0 460 130"
                  className="w-full h-auto"
                  role="img"
                  aria-label="지하철 7호선 청담역 8번 출구에서 삼성로 725 피제이빌딩 4층 바로미의원까지 도보 135m 이동 경로"
                >
                  {/* Main Road Samsung-ro */}
                  <rect x="16" y="46" width="428" height="32" rx="4" fill="#EAE4DA" />
                  <line
                    x1="24"
                    y1="62"
                    x2="436"
                    y2="62"
                    stroke="#FAF9F6"
                    strokeWidth="2"
                    strokeDasharray="6 6"
                  />
                  <text x="225" y="66" textAnchor="middle" fill="#7C634B" fontSize="10" fontWeight="600">
                    삼성로 (청담역 사거리 방면)
                  </text>

                  {/* Cheongdam Station Exit 8 */}
                  <rect x="28" y="88" width="128" height="32" rx="6" fill="#5C6E4E" />
                  <text x="92" y="108" textAnchor="middle" fill="#FAF9F6" fontSize="11" fontWeight="600">
                    7호선 청담역 8번 출구
                  </text>

                  {/* Walking path */}
                  <path
                    d="M 156 104 L 315 104 L 315 84"
                    fill="none"
                    stroke="#7C634B"
                    strokeWidth="2.5"
                    strokeDasharray="4 3"
                  />
                  <text x="235" y="118" textAnchor="middle" fill="#5C5750" fontSize="10">
                    직진 도보 약 135m
                  </text>

                  {/* PJ Building / Baromi Clinic */}
                  <rect x="275" y="10" width="160" height="34" rx="6" fill="#1C1B19" />
                  <text x="355" y="25" textAnchor="middle" fill="#FAF9F6" fontSize="11" fontWeight="600">
                    바로미의원 (피제이빌딩 4F)
                  </text>
                  <text x="355" y="38" textAnchor="middle" fill="#E5D5C3" fontSize="9.5">
                    삼성로 725 · 건물 내 주차 가능
                  </text>
                  <circle cx="315" cy="84" r="4" fill="#1C1B19" />
                </svg>
              </div>
            </div>

            {/* Hours Table */}
            <div className="pt-4 border-t border-[#E5E0D8]">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-[#1C1B19]">진료 시간 안내</span>
                <a
                  href={`tel:${CLINIC_INFO.phone}`}
                  className="inline-flex items-center gap-1.5 text-sm font-mono tabular-nums font-semibold text-[#7C634B] hover:underline"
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
                          row.time === '정기 휴진' ? 'text-[#8B3A3A]' : 'text-[#1C1B19]'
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

          {/* Right: Inline Consultation & Booking Form */}
          <div className="lg:col-span-6 bg-[#FFFFFF] border border-[#E5E0D8] rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            {submittedData ? (
              <div className="my-auto py-8 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-[#7C634B] mx-auto" />
                <h3 className="font-serif text-2xl font-semibold text-[#1C1B19]">
                  상담 예약 요청이 접수되었습니다
                </h3>
                <p className="text-sm text-[#5C5750] max-w-md mx-auto leading-relaxed">
                  {submittedData.name}님({submittedData.phone}), 선택하신{' '}
                  <strong className="text-[#1C1B19]">{submittedData.concern}</strong> 상담을 위해 진료시간 내 전담 코디네이터가 빠르게 연락드리겠습니다.
                </p>
                <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E5E0D8] max-w-sm mx-auto text-xs text-[#5C5750] space-y-1">
                  <p>희망 일정: {submittedData.preferredDate}</p>
                  <p className="font-mono tabular-nums">문의 대표번호: {CLINIC_INFO.phone}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedData(null);
                    setName('');
                    setPhone('');
                    setMessage('');
                  }}
                  className="mt-2 px-5 py-2.5 text-sm font-medium text-[#1C1B19] border border-[#E5E0D8] hover:bg-[#F2EFE9] rounded-lg transition-colors cursor-pointer"
                >
                  새 상담 신청하기
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <p className="text-xs font-medium text-[#7C634B] mb-2">
                    1:1 프라이빗 예약 · 상담 신청
                  </p>
                  <h3 className="font-serif text-2xl font-semibold text-[#1C1B19]">
                    빠른 진료 예약 남기기
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#5C5750]">
                    원하시는 시술이나 피부 고민을 남겨주시면 1:1 상담 일정을 안내해 드립니다.
                  </p>
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-lg bg-[#FDF2F2] border border-[#E8C5C5] text-xs sm:text-sm text-[#8B3A3A]"
                  >
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="inline-name"
                      className="block text-xs font-semibold text-[#1C1B19] mb-1.5"
                    >
                      성함 *
                    </label>
                    <input
                      id="inline-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="예: 김바로"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#E5E0D8] rounded-lg focus:outline-none focus:border-[#7C634B]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inline-phone"
                      className="block text-xs font-semibold text-[#1C1B19] mb-1.5"
                    >
                      연락처 *
                    </label>
                    <input
                      id="inline-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="010-0000-0000"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#E5E0D8] rounded-lg focus:outline-none focus:border-[#7C634B] font-mono tabular-nums"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="inline-concern"
                      className="block text-xs font-semibold text-[#1C1B19] mb-1.5"
                    >
                      관심 시술 분야
                    </label>
                    <select
                      id="inline-concern"
                      value={concern}
                      onChange={(e) => setConcern(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#E5E0D8] rounded-lg focus:outline-none focus:border-[#7C634B]"
                    >
                      {TREATMENTS.map((item) => (
                        <option key={item.id} value={item.name}>
                          {item.name}
                        </option>
                      ))}
                      <option value="원장님 상담 후 맞춤 결정">원장님 상담 후 맞춤 결정</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="inline-date"
                      className="block text-xs font-semibold text-[#1C1B19] mb-1.5"
                    >
                      희망 내원일 (수·일 휴진)
                    </label>
                    <input
                      id="inline-date"
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#E5E0D8] rounded-lg focus:outline-none focus:border-[#7C634B] font-mono tabular-nums"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inline-message"
                    className="block text-xs font-semibold text-[#1C1B19] mb-1.5"
                  >
                    피부 고민 및 문의 메모 (선택)
                  </label>
                  <textarea
                    id="inline-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="희망 시간대(예: 화요일 저녁 야간진료), 통증 걱정 여부, 궁금한 점을 남겨주세요."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#E5E0D8] rounded-lg focus:outline-none focus:border-[#7C634B] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 text-sm font-medium text-[#FAF9F6] bg-[#1C1B19] hover:bg-[#7C634B] rounded-lg transition-colors cursor-pointer min-h-[46px]"
                >
                  무료 상담 및 예약 신청하기
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
