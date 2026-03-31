import { useEffect, useRef, useState } from 'react';

import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import ImageLoop from '@/components/ImageLoop';
// Cover media
import cover2Image from '@assets/Dong&Ris-209_1762581138035.jpg';
import CountdownSection from '@/components/CountdownSection';
import StorySection from '@/components/StorySection';
import ScrollTriggeredTimeline from '@/components/ScrollTriggeredTimeline';
import VenueSection from '@/components/VenueSection';
import DressCodeSection from '@/components/DressCodeSection';
import HashtagGiftsSection from '@/components/HashtagGiftsSection';
import EntourageSection from '@/components/EntourageSection';
import RSVPSection from '@/components/RSVPSection';
import MemorableMomentsSection from '@/components/MemorableMomentsSection';
import FAQSection from '@/components/FAQSection';
import Footer from '@/components/Footer';
import CoverSection from '@/components/CoverSection';
import InvitationRevealSection from '@/components/InvitationRevealSection';
import MusicConsentPopup from '@/components/MusicConsentPopup';
import { AnimationContext } from '@/contexts/AnimationContext';

const Index = () => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [animationsEnabled, setAnimationsEnabled] = useState(false);
  const [showMusicConsent, setShowMusicConsent] = useState(true);

  const handleMusicConsent = async (consent: boolean) => {
    setShowMusicConsent(false);
    setAnimationsEnabled(true);
    
    if (consent && audioRef.current) {
      try {
        await audioRef.current.play();
      } catch (error) {
        console.error('Background music playback failed:', error);
      }
    }
  };

  return (
    <AnimationContext.Provider value={{ animationsEnabled }}>
      <audio
        ref={audioRef}
        loop
        preload="auto"
        style={{ display: 'none' }}
        data-testid="background-audio"
        src="https://res.cloudinary.com/db3limorz/video/upload/v1768031608/God_Gave_Me_You_-_Violin_Cover_hzc2iv.mp3"
      />

      <MusicConsentPopup 
        onConsent={handleMusicConsent} 
        isVisible={showMusicConsent} 
      />

      <div className="min-h-screen relative">
        <Navigation />

        <main className="relative z-10 space-y-0">
          <HeroSection audioRef={audioRef} />
        <InvitationRevealSection />
        <CountdownSection />
        <ImageLoop />
        <StorySection />
        <CoverSection
          imageUrl="https://res.cloudinary.com/dphjoqgvb/image/upload/v1774687152/photo_2026-03-28_16-29-48_ud3g5w.jpg"
          alt="Tommy & Tetz Wedding Cover 1"
        />
        <ScrollTriggeredTimeline />
        <VenueSection />
        <CoverSection
          imageUrl="https://res.cloudinary.com/dphjoqgvb/image/upload/v1774687151/photo_2026-03-28_16-29-41_mkyp75.jpg"
          alt="Tommy & Tetz Wedding Cover 2"
        />
        <DressCodeSection />
        <CoverSection
          imageUrl="https://res.cloudinary.com/dphjoqgvb/image/upload/v1774687151/photo_2026-03-28_16-29-34_zixvg0.jpg"
          alt="Tommy & Tetz Wedding Cover 3"
        />
        <HashtagGiftsSection />
        <RSVPSection />
        <CoverSection
          imageUrl="https://res.cloudinary.com/dphjoqgvb/image/upload/v1774687287/photo_2026-03-28_16-41-10_lbrvyw.jpg"
          alt="Tommy & Tetz Wedding Cover 4"
        />
        <MemorableMomentsSection />
        <CoverSection
          imageUrl="https://res.cloudinary.com/dphjoqgvb/image/upload/v1774687288/photo_2026-03-28_16-40-57_n8yuxj.jpg"
          alt="Tommy & Tetz Wedding Cover 5"
        />
        <EntourageSection />
        <FAQSection />
        <Footer />
      </main>
    </div>
    </AnimationContext.Provider>
  );
};

export default Index;