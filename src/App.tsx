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
import {InquirySection, type SelectedPlanPrefill} from './components/InquirySection';
import {ContactSection} from './components/ContactSection';
import {Footer} from './components/Footer';
import type {PricingPackage} from './data/portfolioData';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>('Business Website Development');
  const [selectedPlan, setSelectedPlan] = useState<SelectedPlanPrefill | null>(null);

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

  const handleSelectPackageAndInquire = (pkg: PricingPackage) => {
    const serviceLabel = `${pkg.name} Package (${pkg.pricePkr})`;
    setSelectedService(serviceLabel);
    setSelectedPlan({
      serviceLabel,
      packageName: pkg.name,
      pricePkr: pkg.pricePkr,
      delivery: pkg.delivery,
      maintenance: pkg.maintenance,
      nonce: Date.now(),
    });
    scrollToSection('inquiry');
    window.setTimeout(() => {
      document.getElementById('inquiry-full-name')?.focus({preventScroll: true});
    }, 550);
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
          <PricingSection onSelectPackage={handleSelectPackageAndInquire} />
          <ServicesSection
            onRequestService={handleSelectServiceAndInquire}
            onDiscussProject={() => scrollToSection('inquiry')}
          />
          <AboutSection />
          <SkillsSection />
          <ProcessSection />
          <WhyChooseSection />
          <InquirySection selectedService={selectedService} selectedPlan={selectedPlan} />
          <ContactSection />
        </main>

        <Footer onSelectService={handleSelectServiceAndInquire} />
      </div>
    </MotionConfig>
  );
}
