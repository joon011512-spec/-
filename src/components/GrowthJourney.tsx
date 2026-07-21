import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ClipboardCheck, ShieldCheck, UserCheck, CheckCircle2, ChevronRight, BookOpen, Lightbulb } from 'lucide-react';
import { growthJourneyData } from '../data';

const iconMap = {
  ClipboardCheck: ClipboardCheck,
  ShieldCheck: ShieldCheck,
  UserCheck: UserCheck,
};

export default function GrowthJourney() {
  const [activeTab, setActiveTab] = useState(growthJourneyData[0].id);

  const activeData = growthJourneyData.find((item) => item.id === activeTab) || growthJourneyData[0];
  const IconComponent = iconMap[activeData.icon as keyof typeof iconMap] || ClipboardCheck;

  return (
    <section id="growth-journey" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16" id="journey-section-header">
          <span className="text-xs font-bold text-emerald-600 tracking-wider uppercase bg-emerald-50 px-3 py-1 rounded-full">
            GROWTH JOURNEY
          </span>
          <h2 className="text-3xl font-bold text-slate-800 mt-3 tracking-tight">
            배움을 성장으로 이끈 순간들
          </h2>
          <p className="text-sm text-slate-500 mt-2 font-medium">
            '무엇을 완벽하게 했다'는 과시보다, '무엇을 배우고 성장했는지'를 보여드리는 정준의 솔직한 이야기입니다.
          </p>
          <div className="w-12 h-1 bg-emerald-600 mx-auto mt-4 rounded-full" />
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" id="journey-layout-grid">
          {/* Left Panel: Tab Selection Buttons (Vertical on large, Horizontal on mobile) */}
          <div className="lg:col-span-4 flex flex-col gap-3 w-full" id="journey-tabs-container">
            <span className="text-[11px] font-bold text-slate-400 tracking-wider uppercase block text-left pl-2 mb-1">
              이야기 선택하기 (Select Narrative)
            </span>
            <div className="flex flex-col gap-3">
              {growthJourneyData.map((item) => {
                const TabIcon = iconMap[item.icon as keyof typeof iconMap] || ClipboardCheck;
                const isActive = item.id === activeTab;

                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full text-left p-4 rounded-xl border transition-all duration-200 flex items-center gap-3.5 cursor-pointer ${
                      isActive
                        ? 'bg-emerald-600 border-emerald-600 text-white shadow-md shadow-emerald-200 font-semibold'
                        : 'bg-slate-50/50 border-slate-100 text-slate-600 hover:bg-slate-50 hover:border-slate-200'
                    }`}
                    id={`journey-tab-btn-${item.id}`}
                  >
                    <div
                      className={`p-2 rounded-lg shrink-0 ${
                        isActive ? 'bg-white/10 text-white' : 'bg-white border border-slate-100 text-slate-500'
                      }`}
                    >
                      <TabIcon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="block text-sm truncate">{item.title}</span>
                    </div>
                    <ChevronRight className={`w-4 h-4 opacity-70 ${isActive ? 'translate-x-1' : ''} transition-transform`} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Panel: Selected Tab Content Detail */}
          <div className="lg:col-span-8 bg-slate-50/80 rounded-2xl border border-slate-100/80 p-6 md:p-10" id="journey-content-panel">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeData.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="space-y-8 text-left"
              >
                {/* Header detail */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center border border-emerald-100">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-800 leading-tight">
                        {activeData.title}
                      </h3>
                      <p className="text-xs text-slate-400 font-semibold mt-1 uppercase tracking-wider">
                        Growth Story Log
                      </p>
                    </div>
                  </div>
                </div>

                {/* Context & Challenge Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-5 bg-white rounded-xl border border-slate-100 shadow-sm">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                      당시 상황 (Context)
                    </h4>
                    <p className="text-sm text-slate-600 leading-relaxed font-normal">
                      {activeData.context}
                    </p>
                  </div>
                  <div className="p-5 bg-white rounded-xl border border-slate-100 shadow-sm">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                      당면했던 과제 (Challenge)
                    </h4>
                    <p className="text-sm text-slate-600 leading-relaxed font-normal">
                      {activeData.challenge}
                    </p>
                  </div>
                </div>

                {/* My Actions list */}
                <div className="space-y-4">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5 pl-1">
                    <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
                    내가 직접 시도하고 행동한 것 (My Actions)
                  </h4>
                  <div className="space-y-3">
                    {activeData.action.map((act, index) => (
                      <div
                        key={index}
                        className="bg-white p-4 rounded-xl border border-slate-100 flex items-start gap-3.5 text-sm text-slate-600 leading-relaxed font-normal shadow-sm"
                      >
                        <div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                          {index + 1}
                        </div>
                        <p>{act}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Result Block */}
                <div className="p-5 bg-emerald-50/50 border border-emerald-100 rounded-xl">
                  <h4 className="text-xs font-bold text-emerald-700 uppercase tracking-wider flex items-center gap-1.5 mb-2">
                    <CheckCircle2 className="w-4 h-4" />
                    소중한 실무 결과 (Result)
                  </h4>
                  <p className="text-sm text-slate-700 leading-relaxed font-medium">
                    {activeData.result}
                  </p>
                </div>

                {/* Key Learning - The core rookie mindset differentiator */}
                <div className="p-6 bg-emerald-600 text-white rounded-xl shadow-md shadow-emerald-100 relative overflow-hidden">
                  <div className="absolute right-0 bottom-0 translate-x-1/4 translate-y-1/4 opacity-10">
                    <Lightbulb className="w-36 h-36" />
                  </div>
                  <h4 className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 mb-2 text-emerald-100">
                    <Lightbulb className="w-4 h-4 text-emerald-200" />
                    이 경험을 통해 배운 성장 포인트 (What I Learned)
                  </h4>
                  <p className="text-sm md:text-base leading-relaxed font-medium">
                    "{activeData.learning}"
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
