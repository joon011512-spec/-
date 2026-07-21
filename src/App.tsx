import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import AboutMe from './components/AboutMe';
import MyStory from './components/MyStory';
import WhySafety from './components/WhySafety';
import Experience from './components/Experience';
import GrowthJourney from './components/GrowthJourney';
import CoreValues from './components/CoreValues';
import GoalsAndContact from './components/GoalsAndContact';
import { Shield, BookOpen, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');

  // Smooth track scrolling to update active header nav item
  useEffect(() => {
    const sections = [
      'hero',
      'about',
      'story',
      'why-safety',
      'experience',
      'growth-journey',
      'values',
    ];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;

          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    // Initial call
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLearnMore = () => {
    const el = document.getElementById('about');
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased selection:bg-emerald-100 selection:text-emerald-800 flex flex-col justify-between">
      {/* Navigation Header */}
      <Header activeSection={activeSection} />

      {/* Main Content Blocks */}
      <main className="flex-grow">
        {/* Hero Section */}
        <Hero onLearnMoreClick={handleLearnMore} />

        {/* About Me Section */}
        <AboutMe />

        {/* My Story Section (Timeline) */}
        <MyStory />

        {/* Why Safety Section (Core Motivation) */}
        <WhySafety />

        {/* Experience Section (Work Cards) */}
        <Experience />

        {/* Growth Journey Section (Custom Projects Alternative) */}
        <GrowthJourney />

        {/* Core Values Section */}
        <CoreValues />

        {/* Goals & Message Board Section */}
        <GoalsAndContact />
      </main>

      {/* Elegant, clean Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-6 border-t border-slate-800 print:hidden" id="main-footer">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Column 1: Brand & Bio */}
          <div className="space-y-4 text-left">
            <div className="flex items-center gap-2 text-white">
              <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center">
                <Shield className="w-4 h-4" />
              </div>
              <span className="font-bold text-sm tracking-wide">성장하는 안전관리자 정준</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed font-normal">
              배우는 자세로 소통하며, 모두가 안심하고 일할 수 있는 환경을 함께 만들어가는 사람이 되고 싶습니다.
            </p>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="space-y-4 text-left">
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider">포트폴리오 바로가기</h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <a href="#about" className="hover:text-white transition-colors">소개 (About)</a>
              <a href="#story" className="hover:text-white transition-colors">스토리 (Story)</a>
              <a href="#experience" className="hover:text-white transition-colors">실무 경험</a>
              <a href="#growth-journey" className="hover:text-white transition-colors">성장 여정</a>
              <a href="#values" className="hover:text-white transition-colors">핵심 가치</a>
            </div>
          </div>

          {/* Column 3: Contact Channels */}
          <div className="space-y-4 text-left">
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider">연락처 및 채널</h4>
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-slate-500" />
                <span>elean0304@naver.com</span>
              </div>
              <div className="pt-2 border-t border-slate-800 flex items-center gap-3">
                <span className="text-[10px] text-slate-600">© 2026 Jung Joon. All rights reserved.</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
