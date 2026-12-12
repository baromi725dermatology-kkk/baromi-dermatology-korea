import {CLINIC_INFO} from '../data/clinicData';

export function Footer() {
  return (
    <footer className="border-t border-[#BDE0F5] bg-[#E8F4FC] text-[#0F2942] py-12 sm:py-16">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#BDE0F5]">
          <div className="md:col-span-5 space-y-3">
            <p className="font-serif text-xl font-semibold text-[#0F2942]">{CLINIC_INFO.name}</p>
            <p className="text-xs sm:text-sm text-[#2C4A66] leading-relaxed max-w-sm">
              {CLINIC_INFO.address}
              <br />
              {CLINIC_INFO.subway}
            </p>
            <p className="text-sm font-mono tabular-nums font-semibold text-[#C21875]">
              대표전화 {CLINIC_INFO.phone}
            </p>
          </div>

          <div className="md:col-span-4 space-y-2 text-xs sm:text-sm text-[#2C4A66]">
            <p className="font-semibold text-[#0F2942] mb-2">진료 안내</p>
            <p>월 · 목 · 금: 10:30 - 19:00 (점심 12:30 - 13:30)</p>
            <p className="text-[#C21875] font-medium">
              화요일 야간: 10:30 - 21:00 (점심 12:30 - 13:30)
            </p>
            <p>토요일: 10:00 - 15:00 · 수/일/공휴일 휴진</p>
          </div>

          <div className="md:col-span-3 space-y-2 text-xs sm:text-sm text-[#2C4A66]">
            <p className="font-semibold text-[#0F2942] mb-2">바로가기</p>
            <div className="flex flex-col space-y-1.5">
              <a href="#video-analysis" className="hover:text-[#0E7490] font-medium transition-colors">
                영상분석
              </a>
              <a href="#treatments" className="hover:text-[#0E7490] font-medium transition-colors">
                시술안내
              </a>
              <a href="#matcher" className="hover:text-[#0E7490] font-medium transition-colors">
                맞춤진단
              </a>
              <a href="#equipment" className="hover:text-[#0E7490] font-medium transition-colors">
                보유장비
              </a>
              <a href="#director" className="hover:text-[#0E7490] font-medium transition-colors">
                의료진·공간
              </a>
              <a href="#location" className="hover:text-[#0E7490] font-medium transition-colors">
                오시는길
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#3B5975]">
          <p>
            바로미 피부과의원 · 대표원장 {CLINIC_INFO.director.name} · 서울 강남구 삼성로 725 피제이빌딩 4층
          </p>
          <p>© {new Date().getFullYear()} VAROMI CLINIC. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
