import { motion } from 'motion/react';
import {
  School,
  Trophy,
  ArrowUpRight,
  GraduationCap,
  Award,
  FileText,
  Activity,
  Heart,
  LucideIcon
} from 'lucide-react';
import { timelineData } from '../data';

const iconMap: Record<string, LucideIcon> = {
  School,
  Trophy,
  ArrowUpRight,
  GraduationCap,
  Award,
  FileText,
  Activity,
  Heart,
};

export default function MyStory() {
  return (
    <section id="story" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Background soft shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -right-12 w-64 h-64 bg-emerald-100/20 rounded-full blur-2xl" />
        <div className="absolute bottom-1/4 -left-12 w-64 h-64 bg-slate-200/40 rounded-full blur-2xl" />
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16" id="story-section-header">
          <span className="text-xs font-bold text-emerald-600 tracking-wider uppercase bg-emerald-50 px-3 py-1 rounded-full">
            MY STORY
          </span>
          <h2 className="text-3xl font-bold text-slate-800 mt-3 tracking-tight">
            성장하는 안전관리자가 되기까지의 발자취
          </h2>
          <div className="w-12 h-1 bg-emerald-600 mx-auto mt-4 rounded-full" />
        </div>

        {/* Timeline Path */}
        <div className="relative border-l-2 border-slate-200/80 ml-4 sm:ml-32 py-4 space-y-12" id="timeline-path-container">
          {timelineData.map((item, index) => {
            const IconComponent = iconMap[item.icon] || Heart;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="relative pl-8 sm:pl-12 group"
              >
                {/* Period Display on Left (Desktops Only) */}
                <div className="hidden sm:block absolute right-full mr-12 top-1.5 text-right w-24">
                  <span className="text-xs font-bold text-slate-400 tracking-wide block uppercase">
                    {item.period}
                  </span>
                </div>

                {/* Timeline Connector Dot / Icon Container */}
                <div
                  className="absolute left-0 top-1.5 -translate-x-1/2 w-9 h-9 rounded-xl border flex items-center justify-center transition-all duration-300 z-10 bg-white border-slate-200 text-slate-500 group-hover:border-emerald-400 group-hover:text-emerald-600 group-hover:shadow-sm"
                >
                  <IconComponent className="w-4 h-4" />
                </div>

                {/* Timeline Event Card */}
                <div
                  className="bg-white rounded-2xl border p-5 transition-all duration-300 text-left shadow-sm border-slate-100 hover:shadow-md hover:border-slate-200"
                  id={`timeline-card-${item.id}`}
                >
                  {/* Card Header */}
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      {/* Mobile-only period display */}
                      <span className="sm:hidden text-[10px] font-bold text-emerald-600 tracking-wide block uppercase mb-1">
                        {item.period}
                      </span>
                      <h3 className="font-bold text-slate-800 text-base md:text-lg tracking-tight group-hover:text-emerald-600 transition-colors">
                        {item.title}
                      </h3>
                      {item.subtitle && (
                        <p className="text-xs font-semibold text-slate-500 mt-0.5">
                          {item.subtitle}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Card Body (Always visible summary) */}
                  <div className="mt-3 text-slate-600 text-sm md:text-sm leading-relaxed font-normal">
                    <p>{item.description}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
