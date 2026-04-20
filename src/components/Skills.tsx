import { motion } from 'motion/react';
import { SKILLS } from '../data/portfolio_data';

export default function Skills() {
  const categories = ['Technical', 'Software', 'Tools'];

  return (
    <section id="skills" className="py-24 bg-[#0c0e12] overflow-hidden relative">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="grid grid-cols-12 gap-4 h-full w-full">
          {Array.from({ length: 24 }).map((_, i) => (
            <div key={i} className="border-r border-blue-900 h-full"></div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-16">
          <span className="font-mono text-blue-500 text-xs uppercase tracking-widest mb-4 block">System.Technical_Stack()</span>
          <h2 className="text-5xl font-bold tracking-tight text-white">Advanced Skillset</h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {categories.map((cat, i) => (
            <motion.div
              key={cat}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="bg-[#161a22] p-8 rounded-lg border border-blue-900/20"
            >
              <h3 className="text-xs font-mono text-blue-500 font-bold mb-8 flex items-center gap-3 uppercase tracking-widest">
                <span className="text-slate-700">MOD_0{i+1}</span> {cat}
              </h3>
              <div className="space-y-6">
                {SKILLS.filter(s => s.category === cat).map(skill => (
                  <div key={skill.name} className="group">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-slate-400 group-hover:text-blue-400 font-mono text-xs transition-colors">{skill.name}</span>
                      <span className="text-[10px] font-mono text-slate-800">0xff</span>
                    </div>
                    <div className="h-1 bg-slate-900 rounded-full overflow-hidden border border-blue-900/10">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: '100%' }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, delay: 0.5 }}
                        className="h-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

