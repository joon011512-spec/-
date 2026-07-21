import { Printer, CheckCircle2 } from 'lucide-react';

export default function GoalsAndContact() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="goals" className="py-24 bg-slate-50 relative overflow-hidden print:p-0 print:bg-white">
      {/* Background Soft Circle decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none print:hidden">
        <div className="absolute bottom-[-100px] left-[5%] w-96 h-96 bg-emerald-100/20 rounded-full blur-3xl" />
        <div className="absolute top-[10%] right-[10%] w-80 h-80 bg-slate-200/50 rounded-full blur-2xl" />
      </div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 print:mb-8" id="goals-section-header">
          <span className="text-xs font-bold text-emerald-600 tracking-wider uppercase bg-emerald-50 px-3 py-1 rounded-full print:hidden">
            FUTURE GOAL
          </span>
          <h2 className="text-3xl font-bold text-slate-800 mt-3 tracking-tight">
            안전한 근무환경을 함께 만들어가겠습니다.
          </h2>
          <div className="w-12 h-1 bg-emerald-600 mx-auto mt-4 rounded-full print:hidden" />
        </div>

        {/* 1. 앞으로의 목표 (Future Goal Box) */}
        <div className="bg-white rounded-2xl border border-slate-100 p-8 md:p-10 mb-12 text-left shadow-sm print:border-none print:shadow-none print:p-0" id="future-goal-box">
          <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
            <div className="p-4 bg-emerald-50 text-emerald-600 rounded-2xl border border-emerald-100 shrink-0 print:hidden">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <div className="space-y-4 flex-1">
              <p className="text-base md:text-lg text-slate-600 leading-relaxed font-medium">
                현장에서 꾸준히 경험을 쌓으며 안전관리자로 성장하고 싶습니다. 작은 위험요인도 놓치지 않는 꼼꼼함과 맡은 업무를 끝까지 책임지는 자세를 바탕으로, 구성원들이 안심하고 근무할 수 있는 안전한 작업환경을 만드는 데 기여하겠습니다.
              </p>
            </div>
          </div>
        </div>

        {/* Quick Utility Options: Download/Print Resume */}
        <div className="flex justify-center print:hidden">
          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-5 py-3 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-sm font-semibold shadow transition-all cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            이 포트폴리오를 이력서로 인쇄 / PDF 저장하기
          </button>
        </div>
      </div>
    </section>
  );
}
