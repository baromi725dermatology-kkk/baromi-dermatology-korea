import {useEffect, useState} from 'react';
import {CheckCircle2, ExternalLink, Send, X} from 'lucide-react';
import {
  buildGoogleFormUrl,
  buildSmsUri,
  CLINIC_INFO,
  CONSULTATION_TOPIC_OPTIONS,
  normalizeConsultationTopic,
} from '../data/clinicData';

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
  const [nickname, setNickname] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(normalizeConsultationTopic(presetTreatment));
  const [errorMsg, setErrorMsg] = useState('');
  const [launchedUrl, setLaunchedUrl] = useState<string | null>(null);

  useEffect(() => {
    setTopic(normalizeConsultationTopic(presetTreatment));
  }, [presetTreatment]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLaunchedUrl(null);
        setErrorMsg('');
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const liveGoogleFormUrl = buildGoogleFormUrl({
    nickname,
    phone,
    email,
    topic,
  });

  const validateEnteredContact = () => {
    setErrorMsg('');
    const trimmedPhone = phone.trim();
    if (trimmedPhone.length > 0) {
      const digits = trimmedPhone.replace(/\D/g, '');
      if (digits.length < 8 || digits.length > 15) {
        setErrorMsg(
          '휴대폰 번호를 입력하셨다면 숫자 8~15자리로 확인해 주세요. (비워두시면 열린 폼·문자에서 직접 입력하실 수 있습니다.)'
        );
        return false;
      }
    }
    return true;
  };

  const handleLaunchClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!validateEnteredContact()) {
      e.preventDefault();
      return;
    }
    window.setTimeout(() => {
      setLaunchedUrl(liveGoogleFormUrl);
    }, 80);
  };

  const handleDirectSmsClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!validateEnteredContact()) {
      e.preventDefault();
    }
  };

  const resetAndClose = () => {
    setLaunchedUrl(null);
    setErrorMsg('');
    onClose();
  };

  const hasAnyInput = Boolean(
    nickname.trim() || phone.trim() || email.trim() || topic.trim()
  );

  const smsLines = [`[${CLINIC_INFO.name} 빠른 상담]`];
  if (nickname.trim()) smsLines.push(`닉네임: ${nickname.trim()}`);
  if (phone.trim()) smsLines.push(`연락처: ${phone.trim()}`);
  smsLines.push(`상담내용: ${topic || '선택 안함 (일반 상담)'}`);
  if (!nickname.trim() && !phone.trim()) {
    smsLines.push('1:1 상담 문의드립니다.');
  }
  const smsHref = buildSmsUri(smsLines.join('\n'));

  const hasPresetInOptions = CONSULTATION_TOPIC_OPTIONS.some(
    (opt) => opt.value === topic
  );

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
            <p className="text-[11px] font-medium text-[#7C634B]">바로미 피부과의원 청담</p>
            <h2 id="reservation-modal-title" className="font-serif text-xl font-semibold text-[#1C1B19]">
              1:1 상담신청하기
            </h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="상담 창 닫기"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-[#5C5750] hover:bg-[#F2EFE9] hover:text-[#1C1B19] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {launchedUrl ? (
            <div className="py-4 space-y-4">
              <div className="text-center space-y-2">
                <CheckCircle2 className="w-11 h-11 text-[#7C634B] mx-auto" />
                <h3 className="font-serif text-xl font-semibold text-[#1C1B19]">
                  {hasAnyInput
                    ? '상담신청 창이 입력 정보와 함께 열렸습니다'
                    : '상담신청 폼 새 창이 열렸습니다'}
                </h3>
                <p className="text-sm text-[#5C5750] leading-relaxed">
                  {hasAnyInput ? (
                    <>
                      열린 상담신청 화면에서 입력된 정보를 확인하시고 최종{' '}
                      <strong className="text-[#1C1B19]">[제출]</strong> 버튼을 눌러주시면 바로 접수됩니다.
                    </>
                  ) : (
                    <>
                      열린 상담신청 화면에 성함·연락처·상담내용을 직접 입력하신 뒤{' '}
                      <strong className="text-[#1C1B19]">[제출]</strong> 버튼을 눌러주시면 바로 접수됩니다.
                    </>
                  )}
                </p>
              </div>

              {hasAnyInput && (
                <dl className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E5E0D8] space-y-2 text-xs">
                  {nickname.trim() && (
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-[#5C5750]">이름 · 닉네임</dt>
                      <dd className="font-semibold text-[#1C1B19]">{nickname.trim()}</dd>
                    </div>
                  )}
                  {phone.trim() && (
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-[#5C5750]">휴대폰 번호</dt>
                      <dd className="font-mono tabular-nums font-semibold text-[#1C1B19]">
                        {phone.trim()}
                      </dd>
                    </div>
                  )}
                  {email.trim() && (
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-[#5C5750]">이메일</dt>
                      <dd className="font-mono text-[#1C1B19]">{email.trim()}</dd>
                    </div>
                  )}
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-[#5C5750]">상담내용</dt>
                    <dd className="font-medium text-[#C21875]">
                      {topic || '선택 안함 (일반 상담)'}
                    </dd>
                  </div>
                </dl>
              )}

              <a
                href={launchedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#FFFFFF] bg-[#C21875] hover:bg-[#9E135F] rounded-lg transition-colors"
              >
                <span>상담신청하기 다시 열기</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5">
                <a
                  href={smsHref}
                  className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] bg-[#0E7490] hover:bg-[#0891B2] rounded-lg transition-colors"
                >
                  <Send className="w-4 h-4" />
                  <span>{CLINIC_INFO.smsPhone} 문자로 전송</span>
                </a>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="w-full sm:w-auto px-5 py-2.5 text-sm font-medium text-[#1C1B19] border border-[#E5E0D8] hover:bg-[#F2EFE9] rounded-lg cursor-pointer"
                >
                  닫기
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {errorMsg && (
                <div
                  role="alert"
                  className="p-3 rounded-lg bg-[#FDF2F2] border border-[#E8C5C5] text-xs text-[#8B3A3A]"
                >
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="modal-nickname"
                    className="block text-xs font-semibold text-[#1C1B19] mb-1.5"
                  >
                    이름 또는 닉네임 <span className="font-normal text-[#5C5750]">(미입력 가능)</span>
                  </label>
                  <input
                    id="modal-nickname"
                    type="text"
                    value={nickname}
                    onChange={(e) => {
                      setNickname(e.target.value);
                      if (errorMsg) setErrorMsg('');
                    }}
                    placeholder="예: 청담수지"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#E5E0D8] rounded-lg focus:outline-none focus:border-[#7C634B]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="modal-phone"
                    className="block text-xs font-semibold text-[#1C1B19] mb-1.5"
                  >
                    휴대폰 번호 <span className="font-normal text-[#5C5750]">(미입력 가능)</span>
                  </label>
                  <input
                    id="modal-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errorMsg) setErrorMsg('');
                    }}
                    placeholder="010-0000-0000"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#E5E0D8] rounded-lg focus:outline-none focus:border-[#7C634B] font-mono tabular-nums"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="modal-topic"
                  className="block text-xs font-semibold text-[#1C1B19] mb-1.5"
                >
                  상담내용 선택 <span className="font-normal text-[#5C5750]">(선택사항 · 미선택 가능)</span>
                </label>
                <select
                  id="modal-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#E5E0D8] rounded-lg focus:outline-none focus:border-[#7C634B]"
                >
                  <option value="">선택 안함 (일반 상담으로 바로 발송)</option>
                  {topic && !hasPresetInOptions && (
                    <option value={topic}>{topic}</option>
                  )}
                  {CONSULTATION_TOPIC_OPTIONS.map((item) => (
                    <option key={item.value} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="modal-email"
                  className="block text-xs font-semibold text-[#1C1B19] mb-1.5"
                >
                  이메일 <span className="font-normal text-[#5C5750]">(해외 거주 시 선택 입력)</span>
                </label>
                <input
                  id="modal-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#E5E0D8] rounded-lg focus:outline-none focus:border-[#7C634B]"
                />
              </div>

              <div className="space-y-2.5">
                <a
                  href={liveGoogleFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleLaunchClick}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 text-sm font-semibold text-[#FFFFFF] bg-[#C21875] hover:bg-[#9E135F] rounded-lg transition-colors min-h-[44px]"
                >
                  <span>상담신청하기</span>
                  <ExternalLink className="w-4 h-4" />
                </a>

                <a
                  href={smsHref}
                  onClick={handleDirectSmsClick}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-semibold text-[#0E7490] bg-[#E8F4FC] border border-[#BDE0F5] hover:bg-[#0E7490] hover:text-[#FFFFFF] rounded-lg transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{CLINIC_INFO.smsPhone} 휴대폰 문자로 바로 상담하기</span>
                </a>
              </div>

              <p className="text-[11px] text-[#5C5750] leading-relaxed">
                입력 없이 바로 버튼을 눌러 열린 창에서 작성하시거나, 미리 입력하고 누르시면 입력 내용이 자동으로 채워져 연결됩니다.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
