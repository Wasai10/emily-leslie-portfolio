import { AboutSection } from './components/AboutSection';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { ContactSection } from './components/ContactSection';
import { CustomCursor } from './components/CustomCursor';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { FaqSection } from './components/FaqSection';
import { FloatingWidgets } from './components/FloatingWidgets';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { RecognitionSection } from './components/RecognitionSection';

export function App() {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <ExperienceSection />
        <EducationSection />
        <RecognitionSection />
        <CaseStudiesSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWidgets />
    </>
  );
}

export default App;
