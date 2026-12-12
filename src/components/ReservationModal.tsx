import {FormEvent, useEffect, useState} from 'react';
import {CheckCircle2, X} from 'lucide-react';
import {CLINIC_INFO, TREATMENTS} from '../data/clinicData';

interface ReservationModalProps {
  isOpen: boolean;
  presetTreatment?: string;
  onClose: () => void;
}

export function ReservationModal({
  isOpen,
  presetTreatment,
  onClose,
}: ReservationModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [treatment, setTreatment] = useState(presetTreatment || TREATMENTS[0].name);
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('오전 (10:30 - 12:30)');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (presetTreatment) {
      setTreatment(presetTreatment);
    }
  }, [presetTreatment]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isClosedDay = (dateStr: string) => {
    if (!dateStr) return false;
    const day = new Date(dateStr).getDay();
    return day === 0 || day === 3;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanName = name.trim();
    const digits = phone.replace(/\D/g, '');
    if (cleanName.length < 2) {
      setErrorMsg('성함을 2자 이상 입력해 주세요.');
      return;
    }
    if (digits.length < 9 || digits.length > 11) {
      setErrorMsg('올바른 휴대폰 번호를 입력해 주세요.');
      return;
    }
    if (preferredDate && isClosedDay(preferredDate)) {
      setErrorMsg('수요일과 일요일은 정기 휴진입니다. 다른 날짜를 선택해 주세요.');
      return;
    }
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setErrorMsg('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reservation-modal-title"
      onClick={resetAndClose}
    >
      <div
        className="w-full max-w-lg bg-[#FFFFFF] border border-[#E5E0D8] rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 bg-[#FAF9F6] border-b border-[#E5E0D8]">
          <div>
            <p className="text-[11px] font-medium text-[#7C634B]">바로미의원 청담</p>
            <h2 id="reservation-modal-title" className="font-serif text-xl font-semibold text-[#1C1B19]">
              1:1 맞춤 진료 예약
            </h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="예약 창 닫기"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-[#5C5750] hover:bg-[#F2EFE9] hover:text-[#1C1B19] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="py-6 text-center space-y-4">
              <CheckCircle2 className="w-11 h-11 text-[#7C634B] mx-auto" />
              <h3 className="font-serif text-xl font-semibold text-[#1C1B19]">
                예약 신청이 완료되었습니다
              </h3>
              <p className="text-sm text-[#5C5750] leading-relaxed">
                <strong className="text-[#1C1B19]">{name}</strong>님의{' '}
                <strong className="text-[#1C1B19]">{treatment}</strong> 상담 요청이 접수되었습니다.
                <br />
                빠른 확정 안내를 원하시면 {CLINIC_INFO.phone}으로 전화 문의도 가능합니다.
              </p>
              <button
                type="button"
                onClick={resetAndClose}
                className="px-6 py-2.5 text-sm font-medium text-[#FAF9F6] bg-[#1C1B19] hover:bg-[#7C634B] rounded-lg cursor-pointer"
              >
                확인
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {errorMsg && (
                <div
                  role="alert"
                  className="p-3 rounded-lg bg-[#FDF2F2] border border-[#E8C5C5] text-xs text-[#8B3A3A]"
                >
                  {errorMsg}
                </div>
              )}

              <div>
                <label
                  htmlFor="modal-treatment"
                  className="block text-xs font-semibold text-[#1C1B19] mb-1.5"
                >
                  선택 시술 · 프로토콜
                </label>
                <input
                  id="modal-treatment"
                  type="text"
                  value={treatment}
                  onChange={(e) => setTreatment(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#E5E0D8] rounded-lg focus:outline-none focus:border-[#7C634B]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="modal-name"
                    className="block text-xs font-semibold text-[#1C1B19] mb-1.5"
                  >
                    성함 *
                  </label>
                  <input
                    id="modal-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="성함 입력"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#E5E0D8] rounded-lg focus:outline-none focus:border-[#7C634B]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="modal-phone"
                    className="block text-xs font-semibold text-[#1C1B19] mb-1.5"
                  >
                    연락처 *
                  </label>
                  <input
                    id="modal-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="010-0000-0000"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#E5E0D8] rounded-lg focus:outline-none focus:border-[#7C634B] font-mono tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="modal-date"
                    className="block text-xs font-semibold text-[#1C1B19] mb-1.5"
                  >
                    희망 날짜 (수·일 휴진)
                  </label>
                  <input
                    id="modal-date"
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#E5E0D8] rounded-lg focus:outline-none focus:border-[#7C634B] font-mono tabular-nums"
                  />
                </div>
                <div>
                  <label
                    htmlFor="modal-time"
                    className="block text-xs font-semibold text-[#1C1B19] mb-1.5"
                  >
                    희망 시간대
                  </label>
                  <select
                    id="modal-time"
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#E5E0D8] rounded-lg focus:outline-none focus:border-[#7C634B]"
                  >
                    <option value="오전 (10:30 - 12:30)">오전 (10:30 - 12:30)</option>
                    <option value="오후 (13:30 - 16:30)">오후 (13:30 - 16:30)</option>
                    <option value="늦은 오후 (16:30 - 19:00)">늦은 오후 (16:30 - 19:00)</option>
                    <option value="화요일 야간 (19:00 - 21:00)">화요일 야간 (19:00 - 21:00)</option>
                    <option value="토요일 (10:00 - 15:00)">토요일 (10:00 - 15:00)</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 text-sm font-medium text-[#FAF9F6] bg-[#1C1B19] hover:bg-[#7C634B] rounded-lg transition-colors cursor-pointer min-h-[44px]"
              >
                예약 신청 완료하기
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
