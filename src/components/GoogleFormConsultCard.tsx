import {useState} from 'react';
import {CheckCircle2, ExternalLink, Send} from 'lucide-react';
import {
  buildGoogleFormUrl,
  buildSmsUri,
  CLINIC_INFO,
  CONSULTATION_TOPIC_OPTIONS,
} from '../data/clinicData';

interface GoogleFormConsultCardProps {
  defaultTopic?: string;
  idPrefix?: string;
}

export function GoogleFormConsultCard({
  defaultTopic = '',
  idPrefix = 'gform',
}: GoogleFormConsultCardProps) {
  const [nickname, setNickname] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [selectedTopic, setSelectedTopic] = useState(defaultTopic);
  const [error, setError] = useState('');
  const [launchedUrl, setLaunchedUrl] = useState<string | null>(null);

  const validateFields = () => {
    const cleanNick = nickname.trim();
    const digits = phone.replace(/\D/g, '');
    if (cleanNick.length < 1) {
      setError('이름 또는 닉네임을 입력해 주세요.');
      return false;
    }
    if (digits.length < 8 || digits.length > 15) {
      setError('연락 가능한 휴대폰 번호(국가번호 포함 숫자 8~15자리)를 입력해 주세요.');
      return false;
    }
    setError('');
    return true;
  };

  const liveGoogleFormUrl = buildGoogleFormUrl({
    nickname,
    phone,
    email,
    topic: selectedTopic,
  });

  const handleDirectLaunchClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!validateFields()) {
      e.preventDefault();
      return;
    }
    window.setTimeout(() => {
      setLaunchedUrl(liveGoogleFormUrl);
    }, 80);
  };

  if (launchedUrl) {
    const smsFallbackHref = buildSmsUri(
      `[${CLINIC_INFO.name} 상담요청]\n닉네임: ${nickname.trim()}\n연락처: ${phone.trim()}\n상담내용: ${selectedTopic || '선택 안함 (일반 상담)'}`
    );

    return (
      <div className="space-y-4 py-2">
        <div className="flex items-start gap-3 pb-3 border-b border-[#E5E0D8]">
          <CheckCircle2 className="w-5 h-5 text-[#7C634B] shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-[#1C1B19]">
              구글폼 창이 입력 데이터와 함께 열렸습니다
            </p>
            <p className="mt-1 text-xs text-[#5C5750] leading-relaxed">
              열린 구글폼 화면에서 입력된 내용을 확인하신 뒤 마지막{' '}
              <strong className="text-[#1C1B19]">[제출]</strong> 버튼을 눌러주시면 접수가 완료됩니다.
            </p>
          </div>
        </div>

        <dl className="p-3.5 rounded-xl bg-[#FAF9F6] border border-[#E5E0D8] space-y-2 text-xs">
          <div className="flex items-center justify-between gap-2">
            <dt className="text-[#5C5750]">이름 · 닉네임</dt>
            <dd className="font-semibold text-[#1C1B19]">{nickname.trim()}</dd>
          </div>
          <div className="flex items-center justify-between gap-2">
            <dt className="text-[#5C5750]">휴대폰 번호</dt>
            <dd className="font-mono tabular-nums font-semibold text-[#1C1B19]">
              {phone.trim()}
            </dd>
          </div>
          {email.trim() && (
            <div className="flex items-center justify-between gap-2">
              <dt className="text-[#5C5750]">이메일</dt>
              <dd className="font-mono text-[#1C1B19]">{email.trim()}</dd>
            </div>
          )}
          <div className="flex items-center justify-between gap-2">
            <dt className="text-[#5C5750]">상담내용</dt>
            <dd className="font-medium text-[#C21875]">
              {selectedTopic || '선택 안함 (일반 상담)'}
            </dd>
          </div>
        </dl>

        <a
          href={launchedUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-sm font-semibold text-[#FAF9F6] bg-[#1C1B19] hover:bg-[#7C634B] rounded-lg transition-colors min-h-[44px]"
        >
          <span>구글폼 다시 열기</span>
          <ExternalLink className="w-4 h-4" />
        </a>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <a
            href={smsFallbackHref}
            className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs font-semibold text-[#FAF9F6] bg-[#7C634B] hover:bg-[#5F4A37] rounded-lg transition-colors"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{CLINIC_INFO.smsPhone} 문자 발송</span>
          </a>
          <button
            type="button"
            onClick={() => setLaunchedUrl(null)}
            className="py-2.5 px-3 text-xs font-medium text-[#1C1B19] border border-[#E5E0D8] hover:bg-[#F2EFE9] rounded-lg transition-colors cursor-pointer"
          >
            내용 수정하기
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="pb-3 border-b border-[#E5E0D8]">
        <p className="text-xs font-medium text-[#7C634B]">구글폼 1:1 상담 바로 연결</p>
        <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#1C1B19]">
          간편 상담 접수하기
        </h3>
        <p className="mt-1 text-xs text-[#5C5750]">
          이름(닉네임)과 휴대폰 번호만 입력하면 상담내용을 선택하지 않아도 구글폼으로 바로 연결됩니다.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="p-2.5 rounded-lg bg-[#FDF2F2] border border-[#E8C5C5] text-xs text-[#8B3A3A]"
        >
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label
            htmlFor={`${idPrefix}-nickname`}
            className="block text-xs font-semibold text-[#1C1B19] mb-1"
          >
            이름 또는 닉네임 *
          </label>
          <input
            id={`${idPrefix}-nickname`}
            type="text"
            required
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
            htmlFor={`${idPrefix}-phone`}
            className="block text-xs font-semibold text-[#1C1B19] mb-1"
          >
            휴대폰 번호 *
          </label>
          <input
            id={`${idPrefix}-phone`}
            type="tel"
            required
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (error) setError('');
            }}
            placeholder="010-0000-0000"
            className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#E5E0D8] rounded-lg focus:outline-none focus:border-[#7C634B] font-mono tabular-nums"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label
            htmlFor={`${idPrefix}-topic`}
            className="block text-xs font-semibold text-[#1C1B19] mb-1"
          >
            상담내용 선택 <span className="font-normal text-[#5C5750]">(선택사항)</span>
          </label>
          <select
            id={`${idPrefix}-topic`}
            value={selectedTopic}
            onChange={(e) => setSelectedTopic(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#E5E0D8] rounded-lg focus:outline-none focus:border-[#7C634B]"
          >
            <option value="">선택 안함 (바로 발송 가능)</option>
            {CONSULTATION_TOPIC_OPTIONS.map((topic) => (
              <option key={topic.value} value={topic.value}>
                {topic.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-email`}
            className="block text-xs font-semibold text-[#1C1B19] mb-1"
          >
            이메일 <span className="font-normal text-[#5C5750]">(해외 거주 시 선택)</span>
          </label>
          <input
            id={`${idPrefix}-email`}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#E5E0D8] rounded-lg focus:outline-none focus:border-[#7C634B]"
          />
        </div>
      </div>

      <a
        href={liveGoogleFormUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleDirectLaunchClick}
        className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-sm font-semibold text-[#FAF9F6] bg-[#1C1B19] hover:bg-[#7C634B] rounded-lg transition-colors min-h-[44px]"
      >
        <span>구글폼 열고 상담 내용 발송하기</span>
        <ExternalLink className="w-4 h-4" />
      </a>

      <p className="text-[11px] leading-relaxed text-[#5C5750]">
        버튼을 누르면 입력하신 정보가 자동으로 채워진 구글폼 새 창이 열리며, 열린 구글폼에서 [제출] 버튼을 누르면 바로 접수됩니다.
      </p>
    </div>
  );
}
