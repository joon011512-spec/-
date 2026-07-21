import { motion } from 'motion/react';
import { CheckCircle2, Search, MessageSquare, ShieldAlert, LucideIcon } from 'lucide-react';
import { coreValues } from '../data';

const iconMap: Record<string, LucideIcon> = {
  CheckCircle2: CheckCircle2,
  Search: Search,
  MessageSquare: MessageSquare,
};

export default function CoreValues() {
  return (
    <section id="values" className="py-24 bg-white relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16" id="values-section-header">
          <span className="text-xs font-bold text-emerald-600 tracking-wider uppercase bg-emerald-50 px-3 py-1 rounded-full">
            CORE VALUES
          </span>
          <h2 className="text-3xl font-bold text-slate-800 mt-3 tracking-tight">
            일을 하며 중요하게 생각하는 가치
          </h2>
          <div className="w-12 h-1 bg-emerald-600 mx-auto mt-4 rounded-full" />
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="values-grid">
          {coreValues.map((value, index) => {
            const IconComponent = iconMap[value.icon] || ShieldAlert;

            return (
              <motion.div
                key={value.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-slate-50 rounded-2xl border border-slate-100 p-6 text-left hover:border-slate-200 hover:bg-slate-50/80 hover:shadow-md transition-all duration-300 flex flex-col justify-between shadow-sm"
                id={`value-card-${value.id}`}
              >
                <div>
                  {/* Top line with Icon and Value title */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-white text-emerald-600 border border-slate-100">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] bg-slate-200/60 text-slate-500 px-2 py-0.5 rounded font-bold uppercase">
                      VALUE 0{index + 1}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-800 mb-1">{value.title}</h3>
                  <p className="text-xs font-bold text-emerald-600 mb-4">{value.keyword}</p>
                  <p className="text-sm text-slate-500 leading-relaxed font-normal">
                    {value.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
