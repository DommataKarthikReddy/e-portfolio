import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../data/portfolio_data';
import { ArrowRight, Download, BrainCircuit } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#0c0e12] circuit-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-2 mb-6"
          >
            <div className="h-px w-12 bg-blue-500"></div>
            <span className="font-mono text-blue-400 text-xs uppercase tracking-[0.3em] font-bold">
              AI // MACHINE LEARNING ENGINEER
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-8xl font-bold text-white leading-[0.9] tracking-tight mb-8"
          >
            {PERSONAL_INFO.name.split(' ')[0]} <span className="text-blue-500">{PERSONAL_INFO.name.split(' ')[1]}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="max-w-xl text-lg text-slate-400 mb-10 leading-relaxed font-sans"
          >
            {PERSONAL_INFO.intro}
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap gap-4"
          >
            <a 
              href="#projects" 
              className="px-8 py-3 bg-blue-600 text-white rounded font-bold text-xs uppercase tracking-widest flex items-center gap-2 hover:bg-blue-500 transition-all transform hover:-translate-y-1 shadow-lg shadow-blue-900/20"
            >
              Analyze Projects <ArrowRight className="w-4 h-4" />
            </a>
            <button 
              className="px-8 py-3 bg-[#161a22] border border-blue-900/30 text-slate-300 rounded font-bold text-xs uppercase tracking-widest flex items-center gap-2 hover:bg-[#1c222d] transition-all transform hover:-translate-y-1"
              onClick={() => window.print()}
            >
              Download Resume <Download className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      </div>

      {/* Decorative Technical Elements */}
      <motion.div 
        animate={{ 
          rotate: 360,
          scale: [1, 1.1, 1]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/4 -right-24 hidden lg:block"
      >
        <BrainCircuit className="w-48 h-48 text-blue-500/5 stroke-[0.5]" />
      </motion.div>

      
      <div className="absolute bottom-10 right-10 hidden md:block">
        <div className="flex flex-col gap-1">
          {[1,2,3,4,5].map(i => (
            <div key={i} className="flex gap-1">
              {[1,2,3,4,5,6,7,8].map(j => (
                <div key={j} className={`w-1 h-1 rounded-full ${Math.random() > 0.7 ? 'bg-blue-500' : 'bg-slate-800'}`} />
              ))}
            </div>
          ))}
          <span className="text-[10px] font-mono text-slate-600 mt-2 uppercase tracking-widest font-bold">Status: <span className="text-green-500">Operational</span></span>
        </div>
      </div>
    </section>
  );
}

