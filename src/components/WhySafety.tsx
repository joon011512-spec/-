import { motion } from 'motion/react';
import { Compass, ShieldAlert, Sparkles, HelpCircle } from 'lucide-react';

export default function WhySafety() {
  const steps = [
    {
      phase: '01',
      title: '연구원으로 입사',
      description: '처음에는 환경분야 연구원으로 배움의 첫걸음을 뗐습니다. 실험실에서 연구를 지원하며 일과를 시작했습니다.',
      icon: Compass,
      color: 'bg-slate-100 text-slate-700 border-slate-200',
    },
    {
      phase: '02',
      title: '안전관리 업무',
      description: '연구원으로 근무하며 사업장 조사 업무와 함께 연구실 안전관리 업무를 담당했습니다. 연구실 안전점검, 시약 관리, 위험성평가표 작성 등을 수행하며 안전관리에 관심을 갖게 되었고, 스스로 관련 내용을 학습하며 안전관리 역량을 키워나갔습니다.',
      icon: ShieldAlert,
      color: 'bg-amber-50 text-amber-700 border-amber-100',
    },
    {
      phase: '03',
      title: '진지한 진로 결정',
      description: '관련 기준을 스스로 학습하고 위험성평가표를 작성해 연구실 안전등급 1등급 유지에 기여했던 경험을 통해 안전관리의 중요성과 보람을 느꼈고, 안전관리자를 목표로 하게 되었습니다.',
      icon: Sparkles,
      color: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    },
  ];

  return (
    <section id="why-safety" className="py-24 bg-white relative overflow-hidden">
      {/* Top and Bottom Divider Lines */}
      <div className="absolute top-0 left-12 right-12 h-px bg-slate-100" />

      <div className="max-w-5xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 animate-fade-in" id="why-safety-section-header">
          <span className="text-xs font-bold text-emerald-600 tracking-wider uppercase bg-emerald-50 px-3 py-1 rounded-full">
            WHY SAFETY?
          </span>
          <h2 className="text-3xl font-bold text-slate-800 mt-3 tracking-tight">
            안전관리자가 되고 싶은 이유
          </h2>
          <div className="w-12 h-1 bg-emerald-600 mx-auto mt-4 rounded-full" />
        </div>

        {/* Narrative Box with Sincere Quote Design */}
        <div className="bg-slate-50 border border-slate-100 rounded-2xl p-8 md:p-12 mb-12 relative text-left" id="why-safety-quote-box">
          <div className="absolute -top-5 left-8 w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center text-white shadow-md shadow-emerald-200">
            <HelpCircle className="w-5 h-5" />
          </div>

          <div className="space-y-6">
            <p className="text-base md:text-lg text-slate-700 leading-relaxed font-normal">
              “처음에는 연구원으로 입사했지만, 이후 연구실 안전관리 업무를 함께 맡게 되었습니다.
              연구실 안전점검, MSDS 관리, 위험성평가, 안전교육 등을 수행하면서 안전관리가 연구원들이 안심하고 연구에 집중할 수 있는 환경을 만드는 중요한 업무라는 것을 직접 경험했습니다.
            </p>
            <p className="text-base md:text-lg text-slate-800 leading-relaxed font-semibold">
              특히 연구실 안전등급 1등급을 유지하기 위해 부족한 부분을 스스로 공부하고 위험성평가표를 작성했던 경험은 저에게 큰 전환점이 되었습니다.
              작은 개선이 연구실의 안전 수준을 높이고 구성원들의 안전한 연구환경으로 이어지는 과정을 보며 안전관리 업무에 큰 보람을 느꼈고, 자연스럽게 안전관리자를 목표로 하게 되었습니다.”
            </p>
          </div>
        </div>

        {/* Small Progress Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="why-safety-steps-grid">
          {steps.map((step) => {
            const IconComponent = step.icon;
            return (
              <div
                key={step.phase}
                className="bg-white p-6 rounded-2xl border border-slate-100 hover:border-slate-200 shadow-sm transition-all text-left flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-xs font-bold text-slate-400 font-mono">
                      PHASE {step.phase}
                    </span>
                    <div className={`w-8 h-8 rounded-lg border flex items-center justify-center ${step.color}`}>
                      <IconComponent className="w-4 h-4" />
                    </div>
                  </div>
                  <h4 className="font-bold text-slate-800 text-sm mb-2">{step.title}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
