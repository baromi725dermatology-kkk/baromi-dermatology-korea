import {useState} from 'react';
import {ClinicBookingModal} from './components/ClinicBookingModal';
import {DirectorAndSpaceSection} from './components/DirectorAndSpaceSection';
import {EquipmentSection} from './components/EquipmentSection';
import {FaqAndLocationSection} from './components/FaqAndLocationSection';
import {FloatingSidebar} from './components/FloatingSidebar';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {ReservationModal} from './components/ReservationModal';
import {SkinMatcherSection} from './components/SkinMatcherSection';
import {TreatmentSection} from './components/TreatmentSection';
import {VideoAnalysisSection} from './components/VideoAnalysisSection';

export default function App() {
  const [appointmentOpen, setAppointmentOpen] = useState(false);
  const [appointmentPreset, setAppointmentPreset] = useState<string | undefined>(undefined);

  const [consultOpen, setConsultOpen] = useState(false);
  const [consultPreset, setConsultPreset] = useState<string | undefined>(undefined);
  const [consultTab, setConsultTab] = useState<'gform' | 'sms'>('gform');

  const handleOpenAppointment = (treatment?: string) => {
    setAppointmentPreset(treatment);
    setAppointmentOpen(true);
  };

  const handleOpenConsult = (treatment?: string) => {
    setConsultPreset(treatment);
    setConsultOpen(true);
  };

  const handleOpenSmsConsult = () => {
    setConsultTab('sms');
    window.setTimeout(() => {
      const target =
        document.getElementById('sms-consultation') ||
        document.getElementById('consult-window');
      target?.scrollIntoView({behavior: 'smooth', block: 'center'});
    }, 60);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#1C1B19]">
      <Header onOpenBooking={handleOpenAppointment} />

      <main className="flex-1">
        <HeroSection onOpenBooking={handleOpenAppointment} />
        <VideoAnalysisSection
          onOpenBooking={handleOpenAppointment}
          onOpenConsult={handleOpenConsult}
          consultTab={consultTab}
          onChangeConsultTab={setConsultTab}
        />
        <TreatmentSection onOpenBooking={handleOpenAppointment} />
        <SkinMatcherSection onOpenBooking={handleOpenAppointment} />
        <EquipmentSection />
        <DirectorAndSpaceSection />
        <FaqAndLocationSection />
      </main>

      <Footer />

      <FloatingSidebar
        onOpenBooking={handleOpenConsult}
        onOpenSmsConsult={handleOpenSmsConsult}
      />

      <ClinicBookingModal
        isOpen={appointmentOpen}
        presetTreatment={appointmentPreset}
        onClose={() => setAppointmentOpen(false)}
        onSwitchToConsultForm={() => {
          setAppointmentOpen(false);
          handleOpenConsult(appointmentPreset);
        }}
      />

      <ReservationModal
        isOpen={consultOpen}
        presetTreatment={consultPreset}
        onClose={() => setConsultOpen(false)}
      />
    </div>
  );
}
