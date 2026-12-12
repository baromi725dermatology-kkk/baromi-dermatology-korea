import {useState} from 'react';
import {EQUIPMENT_LIST} from '../data/clinicData';
import {ClinicImage} from './ClinicImage';

export function EquipmentSection() {
  const [selectedId, setSelectedId] = useState<string>(EQUIPMENT_LIST[0].id);
  const activeDevice =
    EQUIPMENT_LIST.find((item) => item.id === selectedId) || EQUIPMENT_LIST[0];

  const getLayerHighlight = (id: string) => {
    switch (id) {
      case '10therma':
        return {epidermis: false, dermis: true, fat: true, smas: false};
      case '10thera':
        return {epidermis: false, dermis: true, fat: false, smas: true};
      case 'clarity':
        return {epidermis: true, dermis: true, fat: false, smas: false};
      case 'ldm-med':
        return {epidermis: true, dermis: true, fat: false, smas: false};
      default:
        return {epidermis: false, dermis: true, fat: false, smas: false};
    }
  };

  const layerState = getLayerHighlight(activeDevice.id);

  return (
    <section id="equipment" className="py-16 sm:py-24 border-t border-[#E5E0D8] bg-[#FAF9F6]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E5E0D8]">
          <div>
            <p className="text-xs font-medium text-[#7C634B] mb-2">
              정품 인증 프리미엄 의료 장비
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#1C1B19]">
              피부 층별 타겟팅 보유 장비 라인업
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="보유 의료장비 선택"
            className="flex items-center gap-1.5 p-1 bg-[#F2EFE9] border border-[#E5E0D8] rounded-xl overflow-x-auto max-w-full"
          >
            {EQUIPMENT_LIST.map((device) => {
              const isSelected = device.id === selectedId;
              return (
                <button
                  key={device.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(device.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[38px] ${
                    isSelected
                      ? 'bg-[#FFFFFF] text-[#1C1B19] shadow-xs'
                      : 'text-[#5C5750] hover:text-[#1C1B19]'
                  }`}
                >
                  {device.name.split(' ')[0]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Equipment Photography */}
          <div className="lg:col-span-6">
            <div className="h-[300px] sm:h-[400px] lg:h-full lg:min-h-[460px] rounded-2xl overflow-hidden border border-[#E5E0D8] bg-[#EBE6DD] relative">
              <ClinicImage
                src={activeDevice.image}
                alt={`${activeDevice.name} 바로미 피부과의원 실제 시술실 장비 전경`}
                fallbackTitle={activeDevice.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-5 sm:p-6 text-[#FAF9F6]">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-mono">{activeDevice.modality}</span>
                  <span className="font-mono tabular-nums">
                    타겟 깊이 {activeDevice.depthMm}
                  </span>
                </div>
                <p className="mt-1 text-base sm:text-lg font-semibold">
                  {activeDevice.name} · {activeDevice.targetLayer}
                </p>
              </div>
            </div>
          </div>

          {/* Equipment Specs + Skin Depth Cross-Section Diagram */}
          <div className="lg:col-span-6 bg-[#FFFFFF] border border-[#E5E0D8] rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#7C634B] font-medium">
                <span>{activeDevice.subtitle}</span>
                <span className="font-mono tabular-nums text-[#5C5750]">
                  {activeDevice.depthMm}
                </span>
              </div>

              <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#1C1B19]">
                {activeDevice.name}
              </h3>

              <p className="mt-3 text-sm sm:text-[15px] leading-[1.7] text-[#5C5750]">
                {activeDevice.description}
              </p>

              {/* Clinical Specs Table */}
              <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 pt-5 border-t border-[#E5E0D8]">
                {activeDevice.clinicalSpecs.map((spec) => (
                  <div
                    key={spec.label}
                    className="p-3.5 rounded-xl bg-[#FAF9F6] border border-[#E5E0D8]"
                  >
                    <dt className="text-xs text-[#5C5750]">{spec.label}</dt>
                    <dd className="mt-1 text-sm font-semibold text-[#1C1B19] tabular-nums">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>

              {/* Skin Layer Cross-Section Schematic */}
              <div className="mt-6 pt-5 border-t border-[#E5E0D8]">
                <div className="flex items-center justify-between text-xs mb-3">
                  <span className="font-semibold text-[#1C1B19]">피부 해부학적 작용 층위</span>
                  <span className="text-[#7C634B] font-medium">{activeDevice.targetLayer}</span>
                </div>
                <div className="grid grid-cols-4 gap-2 text-center text-xs">
                  <div
                    className={`py-2.5 px-2 rounded-lg border transition-colors ${
                      layerState.epidermis
                        ? 'bg-[#1C1B19] text-[#FAF9F6] border-[#1C1B19] font-semibold'
                        : 'bg-[#FAF9F6] text-[#5C5750] border-[#E5E0D8]'
                    }`}
                  >
                    <div>표피층</div>
                    <div className="text-[10px] opacity-75 font-mono tabular-nums mt-0.5">
                      ~0.5mm
                    </div>
                  </div>
                  <div
                    className={`py-2.5 px-2 rounded-lg border transition-colors ${
                      layerState.dermis
                        ? 'bg-[#7C634B] text-[#FAF9F6] border-[#7C634B] font-semibold'
                        : 'bg-[#FAF9F6] text-[#5C5750] border-[#E5E0D8]'
                    }`}
                  >
                    <div>진피층</div>
                    <div className="text-[10px] opacity-75 font-mono tabular-nums mt-0.5">
                      1.5-3.0mm
                    </div>
                  </div>
                  <div
                    className={`py-2.5 px-2 rounded-lg border transition-colors ${
                      layerState.fat
                        ? 'bg-[#7C634B] text-[#FAF9F6] border-[#7C634B] font-semibold'
                        : 'bg-[#FAF9F6] text-[#5C5750] border-[#E5E0D8]'
                    }`}
                  >
                    <div>피하지방</div>
                    <div className="text-[10px] opacity-75 font-mono tabular-nums mt-0.5">
                      3.0-3.5mm
                    </div>
                  </div>
                  <div
                    className={`py-2.5 px-2 rounded-lg border transition-colors ${
                      layerState.smas
                        ? 'bg-[#1C1B19] text-[#FAF9F6] border-[#1C1B19] font-semibold'
                        : 'bg-[#FAF9F6] text-[#5C5750] border-[#E5E0D8]'
                    }`}
                  >
                    <div>SMAS 근막</div>
                    <div className="text-[10px] opacity-75 font-mono tabular-nums mt-0.5">
                      4.5mm
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E5E0D8] flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5C5750]">
              <span className="font-semibold text-[#1C1B19]">추천 대상:</span>
              {activeDevice.indications.map((ind, idx) => (
                <span key={ind} className="inline-flex items-center gap-3">
                  <span>{ind}</span>
                  {idx < activeDevice.indications.length - 1 && (
                    <span aria-hidden="true">·</span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
