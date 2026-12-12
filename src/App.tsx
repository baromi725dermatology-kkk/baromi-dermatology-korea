import {useState} from 'react';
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
  const [bookingOpen, setBookingOpen] = useState(false);
  const [presetTreatment, setPresetTreatment] = useState<string | undefined>(undefined);
  const [consultTab, setConsultTab] = useState<'gform' | 'sms'>('gform');

  const handleOpenBooking = (treatment?: string) => {
    setPresetTreatment(treatment);
    setBookingOpen(true);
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
      <Header onOpenBooking={handleOpenBooking} />

      <main className="flex-1">
        <HeroSection onOpenBooking={handleOpenBooking} />
        <VideoAnalysisSection
          onOpenBooking={handleOpenBooking}
          consultTab={consultTab}
          onChangeConsultTab={setConsultTab}
        />
        <TreatmentSection onOpenBooking={handleOpenBooking} />
        <SkinMatcherSection onOpenBooking={handleOpenBooking} />
        <EquipmentSection />
        <DirectorAndSpaceSection />
        <FaqAndLocationSection />
      </main>

      <Footer />

      <FloatingSidebar
        onOpenBooking={handleOpenBooking}
        onOpenSmsConsult={handleOpenSmsConsult}
      />

      <ReservationModal
        isOpen={bookingOpen}
        presetTreatment={presetTreatment}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}
