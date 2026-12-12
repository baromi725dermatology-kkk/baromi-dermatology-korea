import {useRef, useState} from 'react';
import {ArrowUpRight, PlayCircle} from 'lucide-react';
import {GoogleFormConsultCard} from './GoogleFormConsultCard';
import {SmsQuickComposer} from './SmsQuickComposer';

interface VideoAnalysisSectionProps {
  onOpenBooking: (presetTreatment?: string) => void;
  onOpenConsult?: (presetTreatment?: string) => void;
  consultTab?: 'gform' | 'sms';
  onChangeConsultTab?: (tab: 'gform' | 'sms') => void;
}

const MAGENTA_SPECIALTIES = [
  {
    title: '입술필러',
    desc: 'Lip Filler · 인중 비율',
    topic: '입술필러',
  },
  {
    title: '힐로웨이브',
    desc: 'HILO WAVE · 진피 탄력',
    topic: '힐로웨이브',
  },
  {
    title: '래디어스 전문',
    desc: 'Radiesse · 콜라겐 지지',
    topic: '래디어스',
  },
  {
    title: '울쎄라 리프팅',
    desc: 'Ultherapy · SMAS 근막',
    topic: '울쎄라 리프팅',
  },
];

const VIDEO_CHAPTERS = [
  {
    id: 'contour',
    timeLabel: '00:00',
    seconds: 0,
    title: '01. 전체 얼굴형 · 윤곽 슬림화',
    specialtyTag: '울쎄라 리프팅',
    summaryPrefix: '동그랗던 얼굴형에서 갸름한 달걀형 라인으로 변화하며, ',
    summarySuffix: '으로 SMAS 근막층과 불필요한 볼륨을 정교하게 정리하는 것이 변화의 출발점입니다.',
    relatedTreatment: '울쎄라 리프팅 · 써마지 · 인모드 맞춤 프로토콜',
  },
  {
    id: 'lips',
    timeLabel: '00:19',
    seconds: 19,
    title: '02. 입술 볼륨 & 시각적 인중 단축',
    specialtyTag: '입술필러',
    summaryPrefix: '윗입술·아랫입술 볼륨을 섬세하게 살리는 ',
    summarySuffix: ' 디자인을 통해 인중이 시각적으로 짧아 보이고 하안면 비율이 입체적으로 정돈됩니다.',
    relatedTreatment: '입술필러 · 커스텀 필러 · 보톡스 · GPC 윤곽주사',
  },
  {
    id: 'nose-chin',
    timeLabel: '00:37',
    seconds: 37,
    title: '03. 콧대·턱끝 라인과 자연스러운 콜라겐 지지',
    specialtyTag: '래디어스 전문',
    summaryPrefix: '과하게 뾰족하지 않으면서도 또렷한 턱끝·윤곽 지지에는 ',
    summarySuffix: ' 시술로 자가 콜라겐 생성과 탄탄한 측면 E-Line을 동시에 세워주는 것이 효과적입니다.',
    relatedTreatment: '래디어스 전문 · 스컬트라 · 엘란쎄 콜라겐',
  },
  {
    id: 'tzone',
    timeLabel: '00:53',
    seconds: 53,
    title: '04. 본연의 T-Zone 유지 & 진피 속광 탄력',
    specialtyTag: '힐로웨이브',
    summaryPrefix: '눈·코·입 고유의 T존 구조는 그대로 지키면서, ',
    summarySuffix: ' 케어로 진피 속 수분과 탄력 밀도를 채워 본래 얼굴의 장점을 극대화합니다.',
    relatedTreatment: '힐로웨이브 · 제대혈 줄기세포 · 엑소부스터',
  },
];

export function VideoAnalysisSection({
  onOpenBooking,
  onOpenConsult,
  consultTab: controlledConsultTab,
  onChangeConsultTab,
}: VideoAnalysisSectionProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [activeChapterId, setActiveChapterId] = useState<string>(VIDEO_CHAPTERS[0].id);
  const [internalConsultTab, setInternalConsultTab] = useState<'gform' | 'sms'>('gform');

  const consultTab = controlledConsultTab ?? internalConsultTab;
  const setConsultTab = (nextTab: 'gform' | 'sms') => {
    setInternalConsultTab(nextTab);
    onChangeConsultTab?.(nextTab);
  };

  const activeChapter =
    VIDEO_CHAPTERS.find((c) => c.id === activeChapterId) || VIDEO_CHAPTERS[0];

  const handleSeekChapter = (chapterId: string, seconds: number) => {
    setActiveChapterId(chapterId);
    if (videoRef.current) {
      videoRef.current.currentTime = seconds;
      void videoRef.current.play().catch(() => {
        // Ignore autoplay restrictions
      });
    }
  };

  return (
    <section
      id="video-analysis"
      className="py-16 sm:py-24 border-t border-[#E5E0D8] bg-[#F2EFE9]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-8 border-b border-[#E5E0D8]">
          <div>
            <p className="text-xs font-medium text-[#7C634B] mb-2">
              유재욱 대표원장 · 세로형 쇼츠 비율 분석 & 전문 클리닉
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#1C1B19]">
              영상으로 보는 바로미 피부과의원 미적 분석
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#5C5750] max-w-md">
            왼쪽의 세로형 쇼츠 영상을 시청하며 오른쪽의 원장님 핵심 분석과 바로미 4대 전문 시술 포인트를 확인해 보세요.
          </p>
        </div>

        {/* Left: Vertical 9:16 Shorts Video | Right: Enlarged Magenta Specialties + Video Analysis + Consultation */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: Tall 9:16 Shorts Video Player */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="mx-auto max-w-[380px] lg:max-w-none bg-[#E8F4FC] rounded-2xl overflow-hidden border border-[#BDE0F5] shadow-md">
              <div className="relative aspect-[9/16] bg-[#DFF0FB] w-full">
                <video
                  ref={videoRef}
                  src="/assets/aistudio/baromi_korea_553088a1.mp4"
                  controls
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-contain"
                >
                  브라우저가 동영상 재생을 지원하지 않습니다.
                </video>
              </div>
              <div className="p-4 sm:p-5 bg-[#E8F4FC] text-[#0F2942] border-t border-[#BDE0F5]">
                <p className="text-xs text-[#0E7490] font-semibold">
                  VAROMI SHORTS · 유재욱 대표원장 직접 해설
                </p>
                <p className="mt-1 text-sm sm:text-base font-semibold text-[#0F2942]">
                  과교정 없는 자연스러운 안면 비율 분석 (01:36)
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT: Video Analysis Explanation (Top) + Adjacent Consultation Window (Bottom) */}
          <div className="lg:col-span-8 space-y-6">
            {/* 1. Prominent Magenta Specialty Highlights right next to the video */}
            <div className="bg-[#FFFFFF] border border-[#E5E0D8] rounded-2xl p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E5E0D8]">
                <div>
                  <p className="text-xs font-medium text-[#5C5750]">
                    바로미 피부과의원 대표 집중 분야
                  </p>
                  <h3 className="mt-0.5 font-serif text-xl sm:text-2xl font-semibold text-[#1C1B19]">
                    영상 분석 속 핵심 전문 시술
                  </h3>
                </div>
                <span className="text-xs font-medium text-[#C21875]">
                  클릭 시 간편 상담창 연결
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {MAGENTA_SPECIALTIES.map((spec) => (
                  <button
                    key={spec.title}
                    type="button"
                    onClick={() => (onOpenConsult ?? onOpenBooking)(spec.topic)}
                    className="group text-left p-4 rounded-xl bg-[#FDF7FA] border border-[#C21875]/25 hover:border-[#C21875] hover:bg-[#FAF0F6] transition-colors cursor-pointer"
                  >
                    <p className="text-xl sm:text-[22px] font-bold tracking-tight text-[#C21875] leading-snug">
                      {spec.title}
                    </p>
                    <p className="mt-1.5 text-xs font-medium text-[#5C5750] group-hover:text-[#1C1B19]">
                      {spec.desc}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Detailed Video Analysis Breakdown right beside the Shorts */}
            <div className="bg-[#FFFFFF] border border-[#E5E0D8] rounded-2xl p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E5E0D8]">
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1B19]">
                    유재욱 대표원장 영상 분석 요약
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#5C5750]">
                    각 분석 포인트를 클릭하면 왼쪽 쇼츠 영상의 해당 구간으로 바로 이동합니다.
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {VIDEO_CHAPTERS.map((chapter) => {
                  const isActive = chapter.id === activeChapterId;
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      onClick={() => handleSeekChapter(chapter.id, chapter.seconds)}
                      className={`text-left p-4 rounded-xl border transition-colors cursor-pointer flex flex-col justify-between ${
                        isActive
                          ? 'bg-[#FAF9F6] border-[#C21875] ring-1 ring-[#C21875]/30'
                          : 'bg-[#FFFFFF] border-[#E5E0D8] hover:bg-[#FAF9F6]'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm sm:text-[15px] font-semibold text-[#1C1B19]">
                            {chapter.title}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs font-mono tabular-nums text-[#7C634B] shrink-0">
                            <PlayCircle className="w-3.5 h-3.5" />
                            <span>{chapter.timeLabel}</span>
                          </span>
                        </div>
                        <p className="mt-2 text-xs sm:text-sm leading-[1.65] text-[#5C5750]">
                          {chapter.summaryPrefix}
                          <strong className="text-base sm:text-[17px] font-bold text-[#C21875]">
                            {chapter.specialtyTag}
                          </strong>
                          {chapter.summarySuffix}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 pt-4 border-t border-[#E5E0D8] flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs sm:text-sm">
                  <span className="text-[#5C5750]">선택 구간 추천: </span>
                  <strong className="text-base sm:text-lg font-bold text-[#C21875]">
                    {activeChapter.specialtyTag}
                  </strong>
                  <span className="text-[#5C5750] ml-2">({activeChapter.relatedTreatment})</span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenBooking(activeChapter.relatedTreatment)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-[#0E7490] bg-[#E8F4FC] border border-[#BDE0F5] hover:bg-[#0E7490] hover:text-[#FFFFFF] hover:border-[#0E7490] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>이 시술 예약 연결</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* 3. Adjacent Consultation Window right below the analysis */}
            <div
              id="consult-window"
              className="scroll-mt-24 bg-[#FFFFFF] border border-[#E5E0D8] rounded-2xl p-6 sm:p-7"
            >
              <div
                role="tablist"
                aria-label="상담 방식 선택"
                className="grid grid-cols-2 gap-1 p-1 bg-[#F2EFE9] border border-[#E5E0D8] rounded-xl mb-5 max-w-md"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={consultTab === 'gform'}
                  onClick={() => setConsultTab('gform')}
                  className={`py-2 px-3 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                    consultTab === 'gform'
                      ? 'bg-[#FFFFFF] text-[#1C1B19] shadow-xs'
                      : 'text-[#5C5750] hover:text-[#1C1B19]'
                  }`}
                >
                  상담신청하기
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={consultTab === 'sms'}
                  onClick={() => setConsultTab('sms')}
                  className={`py-2 px-3 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                    consultTab === 'sms'
                      ? 'bg-[#FFFFFF] text-[#1C1B19] shadow-xs'
                      : 'text-[#5C5750] hover:text-[#1C1B19]'
                  }`}
                >
                  휴대폰 문자상담
                </button>
              </div>

              {consultTab === 'gform' ? (
                <GoogleFormConsultCard idPrefix="video-gform" />
              ) : (
                <SmsQuickComposer defaultTopic="입술필러 (볼륨 · 인중 비율 맞춤)" />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
