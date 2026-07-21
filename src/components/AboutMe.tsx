import { motion } from 'motion/react';
import { Award, BookOpen, GraduationCap, Calendar, MapPin, Shield } from 'lucide-react';
import { certificateData } from '../data';

export default function AboutMe() {
  return (
    <section id="about" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16" id="about-section-header">
          <span className="text-xs font-bold text-emerald-600 tracking-wider uppercase bg-emerald-50 px-3 py-1 rounded-full">
            ABOUT ME
          </span>
          <h2 className="text-3xl font-bold text-slate-800 mt-3 tracking-tight">
            성장하는 안전관리자, 정준을 소개합니다.
          </h2>
          <div className="w-12 h-1 bg-emerald-600 mx-auto mt-4 rounded-full" />
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Typography Badge & Quick Stats */}
          <div className="lg:col-span-5 flex flex-col items-center" id="about-image-container">
            <div className="relative w-full max-w-[320px] aspect-square rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 p-8 flex flex-col justify-between text-white shadow-lg border border-emerald-500/10 group overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-bl-[6rem] -z-0" />
              
              <div className="relative z-10 flex justify-between items-start">
                <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <span className="text-[10px] bg-white/20 text-white font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  Rookie Safety Manager
                </span>
              </div>

              <div className="relative z-10 text-left">
                <span className="block text-xs text-emerald-200 font-semibold uppercase tracking-wider mb-1">
                  PREPARED FOR SAFETY
                </span>
                <h4 className="text-2xl font-extrabold tracking-tight">정 준</h4>
                <p className="text-xs text-emerald-100 mt-1 font-medium leading-relaxed">
                  환경에너지공학 전공 <br />
                  산업안전기사 · 대기환경기사 · 위험물산업기사
                </p>
              </div>
            </div>

            {/* Quick Stats Grid underneath */}
            <div className="w-full max-w-[320px] mt-6" id="about-quick-stats">
              <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl text-center flex items-center justify-center gap-3">
                <span className="text-2xl font-extrabold text-emerald-600">3개</span>
                <span className="text-xs text-slate-500 font-semibold">전문 국가 기술 자격증 보유</span>
              </div>
            </div>
          </div>

          {/* Right Column: Detailed Narrative */}
          <div className="lg:col-span-7 space-y-6 text-slate-700" id="about-narrative-container">
            <h3 className="text-2xl font-bold text-slate-800 leading-snug">
              안녕하세요. <br />
              <span className="text-emerald-600">안전관리자를 준비하는 정준입니다.</span>
            </h3>

            <div className="space-y-4 text-base leading-relaxed text-slate-600">
              <p>
                환경에너지공학을 전공하며 산업현장에서 발생할 수 있는 다양한 안전사고와 유해요인을 예방하고 관리하는{' '}
                <strong className="text-slate-800 font-semibold">안전관리 업무</strong>에 관심을 갖게 되었습니다.
              </p>
              <p>
                안전관리의 기초를 다지기 위해{' '}
                <span className="text-emerald-600 font-bold bg-emerald-50/50 px-1 rounded">산업안전기사</span>,{' '}
                <span className="text-emerald-600 font-bold bg-emerald-50/50 px-1 rounded">대기환경기사</span>,{' '}
                <span className="text-emerald-600 font-bold bg-emerald-50/50 px-1 rounded">위험물산업기사</span>
                를 취득하며 관련 이론과 실무 기준을 꾸준히 학습했습니다.
              </p>
              <p>
                또한 성균관대학교 환경포렌식연구소에서 근무하며{' '}
                <strong className="text-slate-800 font-semibold">연구실 안전관리 업무를 담당</strong>하고, 사업장 현장조사를 통해 실제 작업환경과 유해요인을 확인하는 경험을 쌓았습니다. 이러한 경험을 바탕으로 현장의 작은 위험요인도 놓치지 않는 안전관리자로 성장하기 위해 꾸준히 배우고 있습니다.
              </p>
              <p className="font-medium text-slate-800 bg-slate-50 p-4 rounded-xl border-l-4 border-emerald-600">
                "아직 많이 배우는 과정이지만, 현장에서 겸손히 경험한 것들을 소중한 자산 삼아, 매일 한 걸음씩 꾸준히 성장하여 신뢰를 주는 안전관리자가 되고 싶습니다."
              </p>
            </div>

            {/* Sub-Section: Certificates list */}
            <div className="pt-6 border-t border-slate-100" id="about-certificates-sub">
              <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                <Award className="w-4 h-4 text-emerald-600" />
                보유 자격증 (Licenses)
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {certificateData.map((cert) => (
                  <div
                    key={cert.id}
                    className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex flex-col justify-between hover:border-emerald-200 hover:bg-emerald-50/10 transition-colors"
                  >
                    <div>
                      <span className="text-[10px] bg-emerald-50 text-emerald-600 px-1.5 py-0.5 rounded font-bold">
                        {cert.category}
                      </span>
                      <h5 className="font-bold text-slate-800 text-sm mt-1.5">{cert.name}</h5>
                    </div>
                    <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
                      <span>{cert.issuer}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
