import { motion } from 'motion/react';
import { ArrowDown, Shield, Award, Sparkles, BookOpen } from 'lucide-react';

interface HeroProps {
  onLearnMoreClick: () => void;
}

export default function Hero({ onLearnMoreClick }: HeroProps) {
  return (
    <section
      id="hero"
      className="min-h-screen relative flex items-center justify-center bg-gradient-to-br from-slate-50 via-emerald-50/20 to-slate-100/50 pt-24 pb-16 overflow-hidden"
    >
      {/* Decorative background grid and shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-emerald-100/30 rounded-full blur-3xl" />
        <div className="absolute bottom-10 -left-20 w-80 h-80 bg-slate-200/50 rounded-full blur-2xl" />
        <div className="absolute top-1/3 left-1/4 w-3 h-3 bg-emerald-400 rounded-full opacity-40 animate-pulse" />
        <div className="absolute bottom-1/3 right-1/4 w-4 h-4 bg-emerald-400 rounded-full opacity-30 animate-pulse delay-700" />
      </div>

      <div className="max-w-5xl mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left column: Text contents */}
        <div className="lg:col-span-7 flex flex-col items-start text-left" id="hero-text-container">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-emerald-50 border border-emerald-100 rounded-full text-emerald-700 text-xs font-semibold tracking-wide mb-6 shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>배우고 도전하는 신입 안전관리자</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold text-slate-800 tracking-tight leading-tight mb-6"
            id="hero-title"
          >
            안녕하세요. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600">
              환경에너지공학
            </span>
            을 전공하고 <br />
            안전관리자를 준비하고 있는 <br />
            <span className="text-emerald-600 relative inline-block">
              정준
              <span className="absolute bottom-1 left-0 w-full h-2.5 bg-emerald-100 -z-10" />
            </span>
            입니다.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base md:text-lg text-slate-600 leading-relaxed font-normal mb-8 max-w-xl"
            id="hero-description"
          >
            연구실 안전관리와 사업장 조사 경험을 통해 작은 위험요인을 발견하고 개선하는 안전관리의 중요성을 배웠습니다. 앞으로도 배우는 자세로 더 안전한 근무환경을 만드는 안전관리자가 되고 싶습니다.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
            id="hero-actions"
          >
            <button
              onClick={onLearnMoreClick}
              className="px-6 py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-base font-semibold shadow-md shadow-emerald-200 hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer group"
            >
              About Me
              <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
            </button>
            <a
              href="#growth-journey"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('growth-journey')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-6 py-4 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-xl text-base font-semibold transition-all text-center cursor-pointer"
            >
              성장 경험 읽기
            </a>
          </motion.div>
        </div>

        {/* Right column: Graphic/Dashboard card that represents "Rookie, Prepared" */}
        <div className="lg:col-span-5 flex justify-center" id="hero-graphic-container">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative w-full max-w-[340px] aspect-[4/5] bg-white rounded-2xl shadow-xl shadow-slate-200/80 border border-slate-100 p-6 flex flex-col justify-between overflow-hidden group hover:border-emerald-200 transition-colors"
          >
            {/* Visual badge decoration */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50 rounded-bl-[4rem] flex items-center justify-center pl-4 pb-4">
              <Shield className="w-8 h-8 text-emerald-600 animate-pulse" />
            </div>

            <div>
              <div className="mb-6">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                  PORTFOLIO PROFILE
                </span>
                <h3 className="text-xl font-bold text-slate-800">정준 (Jung Joon)</h3>
              </div>

              {/* Mini tags/stats to look professional but realistic */}
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600 shrink-0">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-slate-700">전공 분야</h4>
                    <p className="text-xs text-slate-500">명지대학교 환경에너지공학과</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600 shrink-0">
                    <Award className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-slate-700 font-bold">보유 자격증 (3개)</h4>
                    <div className="flex flex-wrap gap-1 mt-1">
                      <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-medium">
                        산업안전기사
                      </span>
                      <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-medium">
                        대기환경기사
                      </span>
                      <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-medium">
                        위험물산업기사
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600 shrink-0">
                    <Shield className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-slate-700">경력 사항</h4>
                    <p className="text-xs text-slate-500 leading-tight">
                      성균관대학교 환경포렌식연구소 안전관리 병행 <br />
                      KCL 시료/문서 행정 지원
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Simulated progress meter showing preparation level */}
            <div className="border-t border-slate-100 pt-4 mt-6">
              <div className="flex justify-between items-center text-[11px] mb-1.5">
                <span className="text-slate-500 font-medium">안전관리자 준비도</span>
                <span className="text-emerald-600 font-bold">100% (지식 + 경험 완비)</span>
              </div>
              <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-600 rounded-full w-full" />
              </div>
              <p className="text-[10px] text-slate-400 mt-2 text-center">
                "신입의 열정으로 완벽히 기여할 준비가 되었습니다."
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
