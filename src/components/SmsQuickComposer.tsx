import {useState} from 'react';
import {Check, Copy, MessageSquare, Send} from 'lucide-react';
import {buildSmsUri, CLINIC_INFO} from '../data/clinicData';

interface SmsQuickComposerProps {
  defaultTopic?: string;
  compact?: boolean;
}

const QUICK_TOPICS = [
  '입술필러 (볼륨 · 인중 비율 맞춤)',
  '힐로웨이브 (진피 수분 · 탄력 리모델링)',
  '래디어스 전문 (콜라겐 · 윤곽 지지)',
  '울쎄라 리프팅 (SMAS 근막 타이트닝)',
  '선택 안함 (일반 상담)',
];

export function SmsQuickComposer({
  defaultTopic = QUICK_TOPICS[0],
  compact = false,
}: SmsQuickComposerProps) {
  const [nickname, setNickname] = useState('');
  const [userPhone, setUserPhone] = useState('');
  const [topic, setTopic] = useState(defaultTopic);
  const [extraNote, setExtraNote] = useState('');
  const [error, setError] = useState('');
  const [copiedText, setCopiedText] = useState(false);

  const smsLines = [`[${CLINIC_INFO.name} 빠른 문자상담]`];
  if (nickname.trim()) smsLines.push(`닉네임: ${nickname.trim()}`);
  if (userPhone.trim()) smsLines.push(`연락처: ${userPhone.trim()}`);
  smsLines.push(`관심분야: ${topic}`);
  smsLines.push(extraNote.trim() ? `메모: ${extraNote.trim()}` : '1:1 맞춤 상담 문의드립니다.');
  const smsBody = smsLines.join('\n');

  const isValidEnteredPhone = () => {
    const trimmedPhone = userPhone.trim();
    if (trimmedPhone.length > 0) {
      const digits = trimmedPhone.replace(/\D/g, '');
      if (digits.length < 8 || digits.length > 15) {
        setError(
          '휴대폰 번호를 입력하셨다면 숫자 8~15자리로 확인해 주세요. (비워두시면 문자 앱에서 바로 작성 가능합니다.)'
        );
        return false;
      }
    }
    setError('');
    return true;
  };

  const handleOpenSmsApp = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!isValidEnteredPhone()) {
      e.preventDefault();
    }
  };

  const handleCopyMessage = async () => {
    if (!isValidEnteredPhone()) return;
    try {
      await navigator.clipboard.writeText(
        `받는 번호: ${CLINIC_INFO.smsPhone}\n\n${smsBody}`
      );
      setCopiedText(true);
      setTimeout(() => setCopiedText(false), 2400);
    } catch {
      setCopiedText(true);
      setTimeout(() => setCopiedText(false), 2400);
    }
  };

  const smsHref = buildSmsUri(smsBody);

  return (
    <div id="sms-consultation" className="space-y-4">
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E5E0D8]">
        <div>
          <p className="text-xs font-medium text-[#7C634B]">모바일 즉시 연결</p>
          <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#1C1B19]">
            휴대폰 문자 바로 상담
          </h3>
        </div>
        <div className="text-right">
          <p className="text-[11px] text-[#5C5750]">전용 상담번호</p>
          <p className="text-sm font-mono tabular-nums font-semibold text-[#1C1B19]">
            {CLINIC_INFO.smsPhone}
          </p>
        </div>
      </div>

      {/* Topic Selector */}
      <div>
        <p className="text-xs font-medium text-[#5C5750] mb-2">상담 주제 선택</p>
        <div className="flex flex-wrap gap-1.5">
          {QUICK_TOPICS.map((item) => {
            const active = topic === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setTopic(item)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#0E7490] text-[#FFFFFF] border-[#0E7490]'
                    : 'bg-[#FAF9F6] text-[#5C5750] border-[#E5E0D8] hover:text-[#0E7490] hover:border-[#0891B2]/50'
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      {/* Optional Fields: Nickname + Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label
            htmlFor="sms-nickname"
            className="block text-xs font-semibold text-[#1C1B19] mb-1"
          >
            닉네임 <span className="font-normal text-[#5C5750]">(미입력 가능)</span>
          </label>
          <input
            id="sms-nickname"
            type="text"
            value={nickname}
            onChange={(e) => {
              setNickname(e.target.value);
              if (error) setError('');
            }}
            placeholder="예: 청담수지"
            className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#E5E0D8] rounded-lg focus:outline-none focus:border-[#7C634B]"
          />
        </div>
        <div>
          <label
            htmlFor="sms-phone"
            className="block text-xs font-semibold text-[#1C1B19] mb-1"
          >
            휴대폰 번호 <span className="font-normal text-[#5C5750]">(미입력 가능)</span>
          </label>
          <input
            id="sms-phone"
            type="tel"
            value={userPhone}
            onChange={(e) => {
              setUserPhone(e.target.value);
              if (error) setError('');
            }}
            placeholder="010-0000-0000"
            className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#E5E0D8] rounded-lg focus:outline-none focus:border-[#7C634B] font-mono tabular-nums"
          />
        </div>
      </div>

      {!compact && (
        <div>
          <label
            htmlFor="sms-note"
            className="block text-xs font-semibold text-[#1C1B19] mb-1"
          >
            추가 문의 내용 (선택)
          </label>
          <input
            id="sms-note"
            type="text"
            value={extraNote}
            onChange={(e) => setExtraNote(e.target.value)}
            placeholder="예: 화요일 야간진료 가능 시간 문의"
            className="w-full px-3.5 py-2 text-sm bg-[#FAF9F6] border border-[#E5E0D8] rounded-lg focus:outline-none focus:border-[#7C634B]"
          />
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="p-2.5 rounded-lg bg-[#FDF2F2] border border-[#E8C5C5] text-xs text-[#8B3A3A]"
        >
          {error}
        </div>
      )}

      {/* Phone SMS Window Preview */}
      <div className="rounded-xl border border-[#BDE0F5] bg-[#F2F9FE] overflow-hidden">
        <div className="px-3.5 py-2 bg-[#DFF0FB] flex items-center justify-between text-[11px] text-[#2C4A66]">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#0F2942]">
            <MessageSquare className="w-3.5 h-3.5 text-[#0891B2]" />
            <span>휴대폰 문자 메시지 미리보기</span>
          </span>
          <span className="font-mono tabular-nums">받는사람 {CLINIC_INFO.smsPhone}</span>
        </div>
        <div className="p-3.5">
          <div className="ml-auto max-w-[92%] rounded-2xl rounded-tr-xs bg-[#E8F4FC] border border-[#BDE0F5] text-[#0F2942] px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line font-sans font-medium">
            {smsBody}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <a
          href={smsHref}
          onClick={handleOpenSmsApp}
          className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs sm:text-sm font-semibold text-[#FFFFFF] bg-[#C21875] hover:bg-[#9E135F] rounded-lg transition-colors min-h-[44px] whitespace-nowrap"
        >
          <Send className="w-4 h-4 shrink-0" />
          <span>{CLINIC_INFO.smsPhone} 문자 보내기</span>
        </a>
        <button
          type="button"
          onClick={handleCopyMessage}
          className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs sm:text-sm font-semibold text-[#0E7490] bg-[#E8F4FC] border border-[#BDE0F5] hover:bg-[#0E7490] hover:text-[#FFFFFF] hover:border-[#0E7490] rounded-lg transition-colors cursor-pointer min-h-[44px] whitespace-nowrap"
        >
          {copiedText ? (
            <>
              <Check className="w-4 h-4 text-[#7C634B] shrink-0" />
              <span>번호·문자 복사 완료</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 shrink-0" />
              <span>PC용 문자내용 복사</span>
            </>
          )}
        </button>
      </div>

      <p className="text-[11px] leading-relaxed text-[#5C5750]">
        입력 없이 바로 &apos;문자 보내기&apos;를 눌러 휴대폰 문자 앱({CLINIC_INFO.smsPhone})에서 작성하시거나, 미리 입력한 내용을 담아 전송·복사하실 수 있습니다.
      </p>
    </div>
  );
}
