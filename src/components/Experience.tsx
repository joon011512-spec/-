import { motion } from 'motion/react';
import { Building2, Calendar, CheckSquare, GraduationCap } from 'lucide-react';
import { experienceData } from '../data';

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Background Soft Gradients */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 right-10 w-96 h-96 bg-emerald-100/10 rounded-full blur-3xl" />
        <div className="absolute top-10 left-10 w-80 h-80 bg-slate-200/30 rounded-full blur-2xl" />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16" id="experience-section-header">
          <span className="text-xs font-bold text-emerald-600 tracking-wider uppercase bg-emerald-50 px-3 py-1 rounded-full">
            WORK EXPERIENCE
          </span>
          <h2 className="text-3xl font-bold text-slate-800 mt-3 tracking-tight">
            안전관리의 기본과 체계적인 문서관리 학습
          </h2>
          <div className="w-12 h-1 bg-emerald-600 mx-auto mt-4 rounded-full" />
        </div>

        {/* Experience Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8" id="experience-cards-grid">
          {experienceData.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg hover:border-emerald-100 transition-all p-8 flex flex-col justify-between text-left relative overflow-hidden group"
            >
              {/* Corner Accent Decorator */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-slate-50 rounded-bl-full group-hover:bg-emerald-50/50 transition-colors -z-10" />

              <div>
                {/* Header Information */}
                <div className="flex items-start gap-4 mb-6">
                  <div className="p-3 rounded-xl bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                    {exp.id === 'exp-snu' ? (
                      <GraduationCap className="w-6 h-6" />
                    ) : (
                      <Building2 className="w-6 h-6" />
                    )}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-800 group-hover:text-emerald-600 transition-colors">
                      {exp.organization}
                    </h3>
                    <p className="text-sm font-semibold text-slate-500 mt-0.5">{exp.role}</p>
                    <div className="flex items-center gap-1 text-slate-400 text-xs mt-1.5 font-medium">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{exp.period}</span>
                    </div>
                  </div>
                </div>

                {/* Task Checklist list */}
                <div className="space-y-3.5">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    주요 수행 업무
                  </h4>
                  {exp.tasks.map((task, idx) => (
                    <div key={idx} className="flex items-start gap-3 text-slate-600 text-sm">
                      <div className="p-0.5 mt-0.5 rounded-full bg-emerald-50 text-emerald-600 shrink-0">
                        <CheckSquare className="w-3.5 h-3.5" />
                      </div>
                      <span className="leading-relaxed">{task}</span>
                    </div>
                  ))}
                </div>
              </div>


            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
