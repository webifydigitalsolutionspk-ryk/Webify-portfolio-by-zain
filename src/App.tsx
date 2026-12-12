import {useState} from 'react';
import {MotionConfig} from 'motion/react';
import {Navbar} from './components/Navbar';
import {HeroSection} from './components/HeroSection';
import {AboutSection} from './components/AboutSection';
import {ServicesSection} from './components/ServicesSection';
import {SkillsSection} from './components/SkillsSection';
import {ProcessSection} from './components/ProcessSection';
import {WhyChooseSection} from './components/WhyChooseSection';
import {PricingSection} from './components/PricingSection';
import {InquirySection} from './components/InquirySection';
import {ContactSection} from './components/ContactSection';
import {Footer} from './components/Footer';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>('Business Website Development');

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  };

  const handleSelectServiceAndInquire = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    scrollToSection('inquiry');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#EFF2F6] text-[#101B2D]">
        <Navbar onSelectInquiry={() => scrollToSection('inquiry')} />

        <main className="flex-1">
          <HeroSection
            onDiscussProject={() => scrollToSection('inquiry')}
            onExploreServices={() => scrollToSection('services')}
          />
          <PricingSection />
          <ServicesSection
            onRequestService={handleSelectServiceAndInquire}
            onDiscussProject={() => scrollToSection('inquiry')}
          />
          <AboutSection />
          <SkillsSection />
          <ProcessSection />
          <WhyChooseSection />
          <InquirySection selectedService={selectedService} />
          <ContactSection />
        </main>

        <Footer onSelectService={handleSelectServiceAndInquire} />
      </div>
    </MotionConfig>
  );
}
