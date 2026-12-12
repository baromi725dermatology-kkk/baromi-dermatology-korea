import {useEffect, useMemo, useState} from 'react';
import {
  Calendar,
  CalendarPlus,
  CheckCircle2,
  Clock,
  Info,
  Send,
  ShieldCheck,
  SlidersHorizontal,
  Users,
  X,
} from 'lucide-react';
import {
  buildGoogleCalendarAddUrl,
  buildSmsUri,
  CALENDAR_BOOKING_CONFIG,
  CLINIC_INFO,
  ClinicScheduleOptions,
  CONSULTATION_TOPIC_OPTIONS,
  DEFAULT_CLINIC_SCHEDULE_OPTIONS,
  getClinicCalendarDays,
  normalizeConsultationTopic,
} from '../data/clinicData';

interface ClinicBookingModalProps {
  isOpen: boolean;
  presetTreatment?: string;
  onClose: () => void;
  onSwitchToConsultForm?: () => void;
}

interface ConfirmedBookingRecord {
  bookingCode: string;
  dateKey: string;
  dateLabel: string;
  slotStart: string;
  patientName: string;
  phone: string;
  email: string;
  topic: string;
  calendarUrl: string;
}

const STORAGE_SLOTS_KEY = 'varomi_preview_slot_counts_v1';
const STORAGE_CAPACITY_KEY = 'varomi_preview_hourly_capacity_v1';
const STORAGE_SCHEDULE_KEY = 'varomi_preview_schedule_options_v1';

function readStoredCapacity(): number {
  try {
    const raw = window.localStorage.getItem(STORAGE_CAPACITY_KEY);
    const parsed = raw ? Number(raw) : NaN;
    if (Number.isFinite(parsed) && parsed >= 1 && parsed <= 50) {
      return parsed;
    }
  } catch {
    // Ignore storage unavailability
  }
  return CALENDAR_BOOKING_CONFIG.defaultHourlyCapacity;
}

function readStoredSlotCounts(): Record<string, number> {
  try {
    const raw = window.localStorage.getItem(STORAGE_SLOTS_KEY);
    if (raw) {
      return JSON.parse(raw) as Record<string, number>;
    }
  } catch {
    // Ignore storage unavailability
  }
  return {};
}

function readStoredScheduleOptions(): ClinicScheduleOptions {
  try {
    const raw = window.localStorage.getItem(STORAGE_SCHEDULE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<ClinicScheduleOptions>;
      return {
        openWednesday: Boolean(parsed.openWednesday),
        openSunday: Boolean(parsed.openSunday),
      };
    }
  } catch {
    // Ignore storage unavailability
  }
  return DEFAULT_CLINIC_SCHEDULE_OPTIONS;
}

export function ClinicBookingModal({
  isOpen,
  presetTreatment,
  onClose,
  onSwitchToConsultForm,
}: ClinicBookingModalProps) {
  const [scheduleOptions, setScheduleOptions] = useState<ClinicScheduleOptions>(
    readStoredScheduleOptions
  );
  const upcomingDays = useMemo(
    () => getClinicCalendarDays(scheduleOptions),
    [scheduleOptions]
  );
  const firstOpenDay = useMemo(
    () => upcomingDays.find((d) => !d.isPast && !d.isClosed) ?? upcomingDays[0],
    [upcomingDays]
  );

  const [activeTab, setActiveTab] = useState<'customer' | 'architecture'>('customer');
  const [selectedDateKey, setSelectedDateKey] = useState<string>(firstOpenDay.dateKey);
  const [selectedSlot, setSelectedSlot] = useState<string>(firstOpenDay.slots[0] ?? '');
  const [topic, setTopic] = useState<string>(normalizeConsultationTopic(presetTreatment));
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const [hourlyCapacity, setHourlyCapacity] = useState<number>(readStoredCapacity);
  const [slotCounts, setSlotCounts] = useState<Record<string, number>>(readStoredSlotCounts);
  const [confirmedBooking, setConfirmedBooking] = useState<ConfirmedBookingRecord | null>(null);

  useEffect(() => {
    setTopic(normalizeConsultationTopic(presetTreatment));
  }, [presetTreatment]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setConfirmedBooking(null);
        setErrorMsg('');
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const getBookedCount = (dateKey: string, slot: string) =>
    slotCounts[`${dateKey}|${slot}`] ?? 0;

  const isSlotFull = (dateKey: string, slot: string) =>
    getBookedCount(dateKey, slot) >= hourlyCapacity;

  const isDayFull = (day: (typeof upcomingDays)[number]) =>
    !day.isPast &&
    !day.isClosed &&
    day.slots.length > 0 &&
    day.slots.every((slot) => isSlotFull(day.dateKey, slot));

  const requestedDay =
    upcomingDays.find((d) => d.dateKey === selectedDateKey && !d.isPast && !d.isClosed) ??
    firstOpenDay;

  const activeDay = !isDayFull(requestedDay)
    ? requestedDay
    : upcomingDays.find((d) => !d.isPast && !d.isClosed && !isDayFull(d)) ?? requestedDay;

  const activeSelectedSlot =
    activeDay.slots.includes(selectedSlot) && !isSlotFull(activeDay.dateKey, selectedSlot)
      ? selectedSlot
      : activeDay.slots.find((slot) => !isSlotFull(activeDay.dateKey, slot)) ?? '';

  const handleSelectDate = (day: (typeof upcomingDays)[number]) => {
    if (day.isPast || day.isClosed || isDayFull(day)) return;
    setSelectedDateKey(day.dateKey);
    const nextOpenSlot =
      day.slots.includes(selectedSlot) && !isSlotFull(day.dateKey, selectedSlot)
        ? selectedSlot
        : day.slots.find((slot) => !isSlotFull(day.dateKey, slot)) ?? '';
    setSelectedSlot(nextOpenSlot);
    setErrorMsg('');
  };

  const handleToggleScheduleOption = (key: keyof ClinicScheduleOptions) => {
    const nextOptions: ClinicScheduleOptions = {
      ...scheduleOptions,
      [key]: !scheduleOptions[key],
    };
    setScheduleOptions(nextOptions);
    setErrorMsg('');
    try {
      window.localStorage.setItem(STORAGE_SCHEDULE_KEY, JSON.stringify(nextOptions));
    } catch {
      // Ignore storage errors
    }
  };

  const handleCapacityChange = (nextCapacity: number) => {
    const safeCapacity = Math.max(1, Math.min(50, Math.round(nextCapacity)));
    setHourlyCapacity(safeCapacity);
    try {
      window.localStorage.setItem(STORAGE_CAPACITY_KEY, String(safeCapacity));
    } catch {
      // Ignore storage errors
    }
  };

  const handleResetDemoCounts = () => {
    setSlotCounts({});
    try {
      window.localStorage.removeItem(STORAGE_SLOTS_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const handlePreviewSlotSoldOut = () => {
    const firstSlot = activeDay.slots[0];
    if (!firstSlot) return;
    const slotKey = `${activeDay.dateKey}|${firstSlot}`;
    const updated = {
      ...slotCounts,
      [slotKey]: hourlyCapacity,
    };
    setSlotCounts(updated);
    try {
      window.localStorage.setItem(STORAGE_SLOTS_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage errors
    }
  };

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanName = patientName.trim();
    const digits = phone.replace(/\D/g, '');
    if (!activeSelectedSlot || isSlotFull(activeDay.dateKey, activeSelectedSlot)) {
      return;
    }
    const currentCount = getBookedCount(activeDay.dateKey, activeSelectedSlot);
    if (cleanName.length < 1) {
      setErrorMsg('예약자 성함을 입력해 주세요.');
      return;
    }
    if (digits.length < 8 || digits.length > 15) {
      setErrorMsg('연락 가능한 휴대폰 번호(숫자 8~15자리)를 입력해 주세요.');
      return;
    }

    const slotKey = `${activeDay.dateKey}|${activeSelectedSlot}`;
    const updatedCounts = {
      ...slotCounts,
      [slotKey]: currentCount + 1,
    };
    setSlotCounts(updatedCounts);
    try {
      window.localStorage.setItem(STORAGE_SLOTS_KEY, JSON.stringify(updatedCounts));
    } catch {
      // Ignore storage errors
    }

    const calendarUrl = buildGoogleCalendarAddUrl({
      dateKey: activeDay.dateKey,
      slotStart: activeSelectedSlot,
      patientName: cleanName,
      phone: phone.trim(),
      topic,
    });

    const randomSuffix = String(100 + ((currentCount + 1) * 17) % 899);
    setConfirmedBooking({
      bookingCode: `VR-${activeDay.dateKey.replace(/-/g, '').slice(2)}-${randomSuffix}`,
      dateKey: activeDay.dateKey,
      dateLabel: `${activeDay.monthDayLabel} (${activeDay.weekdayLabel})`,
      slotStart: activeSelectedSlot,
      patientName: cleanName,
      phone: phone.trim(),
      email: email.trim(),
      topic,
      calendarUrl,
    });
  };

  const handleClose = () => {
    setConfirmedBooking(null);
    setErrorMsg('');
    onClose();
  };

  const hasPresetInOptions = CONSULTATION_TOPIC_OPTIONS.some((opt) => opt.value === topic);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="clinic-booking-modal-title"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-2xl max-h-[92vh] flex flex-col bg-[#FFFFFF] border border-[#E5E0D8] rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 sm:px-6 pt-4 pb-3 bg-[#FAF9F6] border-b border-[#E5E0D8] shrink-0">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-medium text-[#7C634B]">
                바로미 피부과의원 · Google Calendar 연동 진료예약
              </p>
              <h2
                id="clinic-booking-modal-title"
                className="font-serif text-xl font-semibold text-[#1C1B19]"
              >
                실시간 진료예약
              </h2>
            </div>
            <button
              type="button"
              onClick={handleClose}
              aria-label="진료예약 창 닫기"
              className="w-9 h-9 rounded-lg flex items-center justify-center text-[#5C5750] hover:bg-[#F2EFE9] hover:text-[#1C1B19] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* 2-Tab Switcher: Customer View vs Architecture/Admin Guide */}
          <div
            role="tablist"
            aria-label="예약창 화면 전환"
            className="mt-3 grid grid-cols-2 gap-1 p-1 bg-[#F2EFE9] border border-[#E5E0D8] rounded-xl"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'customer'}
              onClick={() => setActiveTab('customer')}
              className={`py-2 px-3 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'customer'
                  ? 'bg-[#FFFFFF] text-[#1C1B19] shadow-xs'
                  : 'text-[#5C5750] hover:text-[#1C1B19]'
              }`}
            >
              진료예약 (고객 화면)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'architecture'}
              onClick={() => setActiveTab('architecture')}
              className={`py-2 px-3 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'architecture'
                  ? 'bg-[#FFFFFF] text-[#1C1B19] shadow-xs'
                  : 'text-[#5C5750] hover:text-[#1C1B19]'
              }`}
            >
              예약 구조 · 관리자 정원 안내
            </button>
          </div>
        </div>

        {/* Scrollable Content Body */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1">
          {activeTab === 'customer' ? (
            confirmedBooking ? (
              <div className="space-y-4">
                <div className="text-center space-y-2 pb-2">
                  <CheckCircle2 className="w-11 h-11 text-[#7C634B] mx-auto" />
                  <p className="text-xs font-mono text-[#7C634B]">
                    예약번호 {confirmedBooking.bookingCode}
                  </p>
                  <h3 className="font-serif text-xl font-semibold text-[#1C1B19]">
                    진료예약 일정이 접수되었습니다
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5C5750] leading-relaxed">
                    아래 <strong>Google 캘린더 등록</strong> 버튼을 누르시면 내 구글 캘린더와 병원 캘린더({CALENDAR_BOOKING_CONFIG.clinicEmail})에 일정이 바로 연결됩니다.
                  </p>
                </div>

                <dl className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E5E0D8] space-y-2 text-xs sm:text-sm">
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-[#5C5750]">진료 일시</dt>
                    <dd className="font-semibold text-[#1C1B19] font-mono tabular-nums">
                      {confirmedBooking.dateLabel} · {confirmedBooking.slotStart}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-[#5C5750]">예약자 / 연락처</dt>
                    <dd className="font-semibold text-[#1C1B19]">
                      {confirmedBooking.patientName} ({confirmedBooking.phone})
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-[#5C5750]">진료 항목</dt>
                    <dd className="font-medium text-[#C21875]">
                      {confirmedBooking.topic || '초진 상담 및 맞춤 진료'}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-[#5C5750]">오시는길</dt>
                    <dd className="text-xs text-[#1C1B19] text-right">{CLINIC_INFO.address}</dd>
                  </div>
                </dl>

                <a
                  href={confirmedBooking.calendarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#FFFFFF] bg-[#C21875] hover:bg-[#9E135F] rounded-lg transition-colors min-h-[44px]"
                >
                  <CalendarPlus className="w-4 h-4" />
                  <span>Google 캘린더에 내 일정 등록하기</span>
                </a>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <a
                    href={buildSmsUri(
                      `[${CLINIC_INFO.name} 진료예약 확인]\n예약번호: ${confirmedBooking.bookingCode}\n일시: ${confirmedBooking.dateLabel} ${confirmedBooking.slotStart}\n성함: ${confirmedBooking.patientName}\n연락처: ${confirmedBooking.phone}\n항목: ${confirmedBooking.topic || '초진 맞춤 진료'}`
                    )}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-[#FFFFFF] bg-[#0E7490] hover:bg-[#0891B2] rounded-lg transition-colors"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{CLINIC_INFO.smsPhone} 문자 알림 보내기</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setConfirmedBooking(null)}
                    className="px-4 py-2.5 text-xs font-medium text-[#1C1B19] border border-[#E5E0D8] hover:bg-[#F2EFE9] rounded-lg cursor-pointer"
                  >
                    다른 시간대 추가 예약
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleConfirmBooking} className="space-y-5">
                {errorMsg && (
                  <div
                    role="alert"
                    className="p-3 rounded-lg bg-[#FDF2F2] border border-[#E8C5C5] text-xs text-[#8B3A3A]"
                  >
                    {errorMsg}
                  </div>
                )}

                {/* Step 1: Date Picker strictly ordered 월 화 수 목 금 토 (일 optional) */}
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1C1B19]">
                      <Calendar className="w-3.5 h-3.5 text-[#7C634B]" />
                      <span>01. 진료 날짜 선택</span>
                    </span>
                    <span className="text-[11px] text-[#5C5750]">
                      {scheduleOptions.openWednesday ? '수요일 정상진료' : '수요일 휴진'} · 화요일 21:00 야간진료
                      {scheduleOptions.openSunday ? ' · 일요일 15:00' : ' · 일요일 제외'}
                    </span>
                  </div>

                  {/* Weekday Column Header: 월 화 수 목 금 토 (+ 일 if enabled) */}
                  <div
                    className={`grid gap-1.5 sm:gap-2 mb-1.5 text-center text-[11px] font-semibold ${
                      scheduleOptions.openSunday ? 'grid-cols-7' : 'grid-cols-6'
                    }`}
                  >
                    {(scheduleOptions.openSunday
                      ? ['월', '화', '수', '목', '금', '토', '일']
                      : ['월', '화', '수', '목', '금', '토']
                    ).map((wd) => (
                      <div
                        key={wd}
                        className={`py-1 rounded-md ${
                          wd === '수' && !scheduleOptions.openWednesday
                            ? 'text-[#8E877E] bg-[#F2EFE9]'
                            : wd === '화'
                              ? 'text-[#C21875]'
                              : 'text-[#5C5750]'
                        }`}
                      >
                        {wd}
                      </div>
                    ))}
                  </div>

                  <div
                    className={`grid gap-1.5 sm:gap-2 ${
                      scheduleOptions.openSunday ? 'grid-cols-7' : 'grid-cols-6'
                    }`}
                  >
                    {upcomingDays.map((day) => {
                      const dayFull = isDayFull(day);
                      const isDisabled = day.isPast || day.isClosed || dayFull;
                      const isSelected = !isDisabled && day.dateKey === activeDay.dateKey;
                      return (
                        <button
                          key={day.dateKey}
                          type="button"
                          disabled={isDisabled}
                          aria-disabled={isDisabled}
                          tabIndex={isDisabled ? -1 : 0}
                          onClick={() => handleSelectDate(day)}
                          className={`p-1.5 sm:p-2 rounded-xl border text-center transition-colors ${
                            day.isPast
                              ? 'bg-[#F8F6F2] border-[#ECE8E1] text-[#B8B1A7] cursor-not-allowed pointer-events-none select-none'
                              : dayFull
                                ? 'bg-[#FDF7FA] border-[#C21875]/35 text-[#8A7D75] cursor-not-allowed pointer-events-none select-none'
                                : day.isClosed
                                  ? 'bg-[#E8E5DF] border-[#D5CFC6] text-[#7F7970] cursor-not-allowed pointer-events-none select-none'
                                  : isSelected
                                    ? 'bg-[#0E7490] text-[#FFFFFF] border-[#0E7490] cursor-pointer'
                                    : 'bg-[#FAF9F6] text-[#1C1B19] border-[#E5E0D8] hover:border-[#0891B2] cursor-pointer'
                          }`}
                        >
                          <div className="text-xs sm:text-sm font-mono tabular-nums font-semibold">
                            {day.monthDayLabel}
                          </div>
                          <div
                            className={`mt-0.5 text-[10px] ${
                              dayFull
                                ? 'font-bold text-[#C21875]'
                                : day.isClosed && !day.isPast
                                  ? 'font-semibold text-[#7F7970]'
                                  : day.isNightClinic && !day.isPast
                                    ? isSelected
                                      ? 'text-[#FCE7F3] font-semibold'
                                      : 'text-[#C21875] font-semibold'
                                    : ''
                            }`}
                          >
                            {day.isPast
                              ? '지난날'
                              : dayFull
                                ? '마감'
                                : day.isClosed
                                  ? '휴진'
                                  : day.isNightClinic
                                    ? '야간'
                                    : '진료'}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2: Hourly Slot Picker active only for working hours */}
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1C1B19]">
                      <Clock className="w-3.5 h-3.5 text-[#7C634B]" />
                      <span>
                        02. 근무시간 예약 가능 시간 ({activeDay.monthDayLabel} {activeDay.weekdayLabel} ·{' '}
                        {activeDay.hoursLabel})
                      </span>
                    </span>
                    <span className="text-[11px] font-medium text-[#7C634B]">
                      시간당 정원 {hourlyCapacity}명 기준
                    </span>
                  </div>

                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                    {activeDay.slots.map((slot) => {
                      const booked = getBookedCount(activeDay.dateKey, slot);
                      const remaining = Math.max(0, hourlyCapacity - booked);
                      const isFull = remaining === 0;
                      const isSelected = !isFull && activeSelectedSlot === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          disabled={isFull}
                          aria-disabled={isFull}
                          tabIndex={isFull ? -1 : 0}
                          onClick={() => {
                            if (isFull) return;
                            setSelectedSlot(slot);
                            setErrorMsg('');
                          }}
                          className={`py-2 px-2.5 rounded-lg border text-center transition-colors ${
                            isFull
                              ? 'bg-[#FDF7FA] border-[#C21875]/35 text-[#8A7D75] cursor-not-allowed pointer-events-none select-none'
                              : isSelected
                                ? 'bg-[#0891B2] text-[#FFFFFF] border-[#0891B2] cursor-pointer'
                                : 'bg-[#FFFFFF] text-[#1C1B19] border-[#E5E0D8] hover:border-[#0891B2] cursor-pointer'
                          }`}
                        >
                          <div
                            className={`text-xs sm:text-sm font-mono tabular-nums font-semibold ${
                              isFull ? 'line-through decoration-[#C21875]/55' : ''
                            }`}
                          >
                            {slot}
                          </div>
                          <div
                            className={`mt-0.5 font-mono tabular-nums ${
                              isFull
                                ? 'text-[11px] font-bold text-[#C21875]'
                                : isSelected
                                  ? 'text-[10px] text-[#FAF9F6]/90'
                                  : 'text-[10px] text-[#5C5750]'
                            }`}
                          >
                            {isFull ? '마감' : `잔여 ${remaining}/${hourlyCapacity}`}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 3: Patient Info */}
                <div className="pt-3 border-t border-[#E5E0D8] space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-xs font-semibold text-[#1C1B19] mb-1"
                      >
                        예약자 성함 *
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        value={patientName}
                        onChange={(e) => setPatientName(e.target.value)}
                        placeholder="예: 김바로"
                        className="w-full px-3.5 py-2 text-sm bg-[#FAF9F6] border border-[#E5E0D8] rounded-lg focus:outline-none focus:border-[#7C634B]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-xs font-semibold text-[#1C1B19] mb-1"
                      >
                        휴대폰 번호 *
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="010-0000-0000"
                        className="w-full px-3.5 py-2 text-sm bg-[#FAF9F6] border border-[#E5E0D8] rounded-lg focus:outline-none focus:border-[#7C634B] font-mono tabular-nums"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="booking-topic"
                        className="block text-xs font-semibold text-[#1C1B19] mb-1"
                      >
                        진료 · 시술 항목 <span className="font-normal text-[#5C5750]">(선택)</span>
                      </label>
                      <select
                        id="booking-topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="w-full px-3.5 py-2 text-sm bg-[#FAF9F6] border border-[#E5E0D8] rounded-lg focus:outline-none focus:border-[#7C634B]"
                      >
                        <option value="">초진 상담 및 피부 정밀 진단</option>
                        {topic && !hasPresetInOptions && <option value={topic}>{topic}</option>}
                        {CONSULTATION_TOPIC_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="booking-email"
                        className="block text-xs font-semibold text-[#1C1B19] mb-1"
                      >
                        이메일 <span className="font-normal text-[#5C5750]">(캘린더 알림용 · 선택)</span>
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full px-3.5 py-2 text-sm bg-[#FAF9F6] border border-[#E5E0D8] rounded-lg focus:outline-none focus:border-[#7C634B]"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2 pt-1">
                  <button
                    type="submit"
                    disabled={!activeSelectedSlot}
                    className={`w-full py-3.5 px-6 text-sm font-semibold rounded-lg transition-colors min-h-[44px] ${
                      activeSelectedSlot
                        ? 'text-[#FFFFFF] bg-[#C21875] hover:bg-[#9E135F] cursor-pointer'
                        : 'text-[#8A7D75] bg-[#F2EFE9] border border-[#E5E0D8] cursor-not-allowed'
                    }`}
                  >
                    {activeSelectedSlot
                      ? `${activeDay.monthDayLabel} (${activeDay.weekdayLabel}) ${activeSelectedSlot} 진료예약 확정하기`
                      : '선택하신 날짜의 모든 시간대가 마감되었습니다'}
                  </button>

                  {onSwitchToConsultForm && (
                    <button
                      type="button"
                      onClick={onSwitchToConsultForm}
                      className="w-full py-2 text-xs text-[#5C5750] hover:text-[#1C1B19] underline cursor-pointer"
                    >
                      날짜 미정으로 간단히 시술 문의만 남기려면 → 상담신청하기 열기
                    </button>
                  )}
                </div>
              </form>
            )
          ) : (
            /* Tab 2: Architecture & Admin Hourly Capacity Guide */
            <div className="space-y-5 text-xs sm:text-sm">
              {/* 1. Customer vs Admin Screen Separation Plan */}
              <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E5E0D8] space-y-2.5">
                <div className="flex items-center gap-2 font-semibold text-[#1C1B19]">
                  <ShieldCheck className="w-4 h-4 text-[#7C634B] shrink-0" />
                  <span>고객 화면 · 관리자 화면 분리 운영 안내</span>
                </div>
                <p className="text-xs text-[#5C5750] leading-relaxed">
                  현재는 예약 흐름을 한눈에 확인하실 수 있도록 예약창 내 탭으로 함께 안내하고 있습니다.
                  차후 API·DB 정식 연동이 완료되면 <strong className="text-[#1C1B19]">고객 예약 화면</strong>과{' '}
                  <strong className="text-[#1C1B19]">원내 관리자 화면</strong>이 완전히 분리됩니다.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs">
                  <div className="p-3 rounded-lg bg-[#FFFFFF] border border-[#E5E0D8]">
                    <p className="font-semibold text-[#1C1B19]">고객 전용 화면</p>
                    <p className="mt-1 text-[#5C5750] leading-relaxed">
                      날짜·가능 시간대 선택, 예약 확정, Google 캘린더 일정 등록 및 알림 수신만 간결하게 노출
                    </p>
                  </div>
                  <div className="p-3 rounded-lg bg-[#FFFFFF] border border-[#E5E0D8]">
                    <p className="font-semibold text-[#7C634B]">관리자 전용 화면 (차후 분리)</p>
                    <p className="mt-1 text-[#5C5750] leading-relaxed">
                      병원 계정({CALENDAR_BOOKING_CONFIG.clinicEmail}) 로그인 후 시간대별 정원 설정, 예약 확정·마감, 휴진 관리
                    </p>
                  </div>
                </div>
              </div>

              {/* 2. Hourly Capacity Control Simulation (10명 / 20명) */}
              <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E5E0D8] space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-semibold text-[#1C1B19]">
                    <Users className="w-4 h-4 text-[#7C634B] shrink-0" />
                    <span>시간대별(1시간) 예약 인원 정원 설정 안내</span>
                  </div>
                  <span className="text-[11px] font-mono text-[#C21875] font-semibold">
                    현재 {hourlyCapacity}명 / 시간
                  </span>
                </div>
                <p className="text-xs text-[#5C5750] leading-relaxed">
                  차후 관리자 화면에서는 <strong>1시간당 최대 예약 인원(예: 10명, 20명 등)</strong>을 요일·시간대별로 자유롭게 지정할 수 있습니다. 아래 숫자 버튼을 눌러 <em>진료예약</em> 탭의 시간대별 잔여 인원이 어떻게 변하는지 미리 테스트해 보세요.
                </p>

                <div className="flex flex-wrap items-center gap-2">
                  {CALENDAR_BOOKING_CONFIG.capacityPresets.map((preset) => {
                    const active = hourlyCapacity === preset;
                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => handleCapacityChange(preset)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#0E7490] text-[#FFFFFF] border-[#0E7490]'
                            : 'bg-[#FAF9F6] text-[#1C1B19] border-[#E5E0D8] hover:border-[#0891B2]'
                        }`}
                      >
                        시간당 {preset}명
                      </button>
                    );
                  })}
                  <div className="inline-flex items-center gap-1.5 ml-auto">
                    <SlidersHorizontal className="w-3.5 h-3.5 text-[#5C5750]" />
                    <label htmlFor="custom-hourly-capacity" className="text-xs text-[#5C5750]">
                      직접 입력
                    </label>
                    <input
                      id="custom-hourly-capacity"
                      type="number"
                      min={1}
                      max={50}
                      value={hourlyCapacity}
                      onChange={(e) => handleCapacityChange(Number(e.target.value) || 1)}
                      className="w-16 px-2 py-1 text-xs font-mono text-center bg-[#FAF9F6] border border-[#E5E0D8] rounded-md"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#E5E0D8] text-[11px] text-[#5C5750]">
                  <span>
                    ※ 현재 브라우저 임시 테스트 저장 방식이며, 차후 서버 DB 연동 시 전 기기에 실시간 동기화됩니다.
                  </span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        handlePreviewSlotSoldOut();
                        setActiveTab('customer');
                      }}
                      className="text-[#C21875] font-semibold hover:underline cursor-pointer"
                    >
                      첫 시간대 마감 미리보기
                    </button>
                    <button
                      type="button"
                      onClick={handleResetDemoCounts}
                      className="text-[#7C634B] font-medium hover:underline cursor-pointer"
                    >
                      테스트 예약수 초기화
                    </button>
                  </div>
                </div>
              </div>

              {/* 2-B. Configurable Wednesday & Sunday Schedule Architecture */}
              <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#E5E0D8] space-y-3">
                <div className="flex items-center gap-2 font-semibold text-[#1C1B19]">
                  <Calendar className="w-4 h-4 text-[#7C634B] shrink-0" />
                  <span>요일별 진료 · 휴진 확장 설정 (수요일 · 일요일 개방 구조)</span>
                </div>
                <p className="text-xs text-[#5C5750] leading-relaxed">
                  현재 <strong>수요일</strong>은 회색 &apos;휴진&apos; 비활성 상태로 표시되고 <strong>일요일</strong>은 고객 화면에서 숨겨져 있습니다.
                  차후 병원 운영 변경 시 관리자 설정에서 아래처럼 바로 진료를 열 수 있도록 구조화되어 있습니다.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleToggleScheduleOption('openWednesday')}
                    className={`p-3 rounded-lg border text-left transition-colors cursor-pointer ${
                      scheduleOptions.openWednesday
                        ? 'bg-[#0E7490] text-[#FFFFFF] border-[#0E7490]'
                        : 'bg-[#FAF9F6] text-[#1C1B19] border-[#E5E0D8] hover:border-[#0891B2]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                      <span>수요일 진료 설정</span>
                      <span>{scheduleOptions.openWednesday ? '진료 열림' : '휴진 (회색)'}</span>
                    </div>
                    <p
                      className={`mt-1 text-[11px] ${
                        scheduleOptions.openWednesday ? 'text-[#E0F2FE]' : 'text-[#5C5750]'
                      }`}
                    >
                      {scheduleOptions.openWednesday
                        ? '10:30 - 19:00 예약 활성화 중 (클릭 시 휴진)'
                        : '클릭해 수요일 예약 활성화 미리보기'}
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleToggleScheduleOption('openSunday')}
                    className={`p-3 rounded-lg border text-left transition-colors cursor-pointer ${
                      scheduleOptions.openSunday
                        ? 'bg-[#0E7490] text-[#FFFFFF] border-[#0E7490]'
                        : 'bg-[#FAF9F6] text-[#1C1B19] border-[#E5E0D8] hover:border-[#0891B2]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                      <span>일요일 예약창 설정</span>
                      <span>{scheduleOptions.openSunday ? '열림 (월~일)' : '숨김 (월~토)'}</span>
                    </div>
                    <p
                      className={`mt-1 text-[11px] ${
                        scheduleOptions.openSunday ? 'text-[#E0F2FE]' : 'text-[#5C5750]'
                      }`}
                    >
                      {scheduleOptions.openSunday
                        ? '10:00 - 15:00 일요 예약 노출 중 (클릭 시 숨김)'
                        : '클릭해 일요일 예약창 열기 미리보기'}
                    </p>
                  </button>
                </div>
              </div>

              {/* 3. Google Calendar 2-Step Integration Roadmap */}
              <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E5E0D8] space-y-2.5">
                <div className="flex items-center gap-2 font-semibold text-[#1C1B19]">
                  <Info className="w-4 h-4 text-[#7C634B] shrink-0" />
                  <span>Google Calendar 연동 구조 (간편형 → 맞춤형 API)</span>
                </div>
                <ul className="space-y-2 text-xs text-[#5C5750] leading-relaxed">
                  <li>
                    <strong className="text-[#1C1B19]">1단계 · 간편형 (Appointment Schedule):</strong>{' '}
                    <span className="font-mono">{CALENDAR_BOOKING_CONFIG.clinicEmail}</span> 캘린더에 진료시간을 등록하면 기존 일정과 겹치지 않는 시간만 노출되고 자동 이메일 리마인더가 발송됩니다. (기본 1슬롯 1건 위주)
                  </li>
                  <li>
                    <strong className="text-[#1C1B19]">2단계 · 맞춤형 API + 시간당 정원 DB (권장):</strong>{' '}
                    1시간당 <strong>10명·20명 정원제</strong>를 운영할 때는 병원 DB가 시간대별 남은 인원을 계산해 마감 여부를 제어하고, 확정된 예약만 Google Calendar API로 원내 캘린더에 자동 등록합니다.
                  </li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
