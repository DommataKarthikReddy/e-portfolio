import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../data/portfolio_data';
import { Palette, Target, BrainCircuit } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-[#0c0e12] border-t border-blue-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square bg-[#161a22] p-4 rounded-lg border border-blue-900/20 relative z-10 transition-transform hover:scale-[1.02]">
              <img 
                src="https://picsum.photos/seed/engineer/800/800" 
                alt="Profile" 
                className="w-full h-full object-cover rounded shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute top-4 right-4 w-full h-full bg-blue-500/5 rounded-lg -z-0"></div>
          </motion.div>

          <div>
            <span className="font-mono text-blue-500 text-xs uppercase tracking-widest mb-4 block">System.AboutMe()</span>
            <h2 className="text-4xl font-bold text-white mb-8 tracking-tight">Intelligence & Creativity</h2>
            
            <div className="space-y-6 text-slate-400 leading-relaxed text-base">
              <p>
                I am a student focused on Artificial Intelligence and Machine Learning. I enjoy working on software-based projects and learning how intelligent systems work. I have a strong interest in problem-solving, coding, and building smart applications.
              </p>
              <p>
                Along with technology, I also have a creative side and aspire to become a portrait artist, bridging the gap between computational precision and human expression.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-6 mt-12">
                <div className="p-6 bg-[#161a22] rounded-lg border border-blue-900/20">
                  <Target className="w-8 h-8 text-blue-500 mb-4" />
                  <h3 className="font-bold text-white mb-2 text-sm uppercase tracking-wider">Career Goal</h3>
                  <p className="text-xs text-slate-500 leading-normal">{PERSONAL_INFO.careerGoal}</p>
                </div>
                <div className="p-6 bg-[#161a22] rounded-lg border border-blue-900/20">
                  <Palette className="w-8 h-8 text-blue-500 mb-4" />
                  <h3 className="font-bold text-white mb-2 text-sm uppercase tracking-wider">Creative Pursuit</h3>
                  <p className="text-xs text-slate-500 leading-normal">Aspiring Portrait Artist & Visual Thinker</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

