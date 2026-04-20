import { motion } from 'motion/react';
import { PROJECTS } from '../data/portfolio_data';
import { Github, ExternalLink, Code2 } from 'lucide-react';

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-[#0c0e12]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="font-mono text-blue-500 text-xs uppercase tracking-widest mb-4 block flex items-center gap-2">
              <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span> Active_Projects_Log
            </span>
            <h2 className="text-5xl font-bold text-white tracking-tight">Project Portfolio</h2>
          </div>
          <p className="max-w-md text-slate-500 text-sm">
            Neural architectures and smart implementations for autonomous and IoT-connected environments.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-[#161a22] rounded-lg border border-blue-900/10 hover:border-blue-500/30 transition-all flex flex-col md:flex-row overflow-hidden shadow-2xl relative"
            >
              <div className="md:w-1/3 aspect-video md:aspect-auto overflow-hidden border-b md:border-b-0 md:border-r border-blue-900/10 grayscale group-hover:grayscale-0 transition-all">
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              <div className="p-6 md:p-8 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>
                  <span className="text-blue-500 text-[10px] font-mono font-bold">STABLE.v1</span>
                </div>
                
                <p className="text-slate-400 mb-6 text-xs leading-relaxed flex-grow">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-3 mb-6 font-mono text-[10px] text-blue-400">
                  {project.technologies.slice(0, 3).map((tech, i) => (
                    <span key={tech} className="flex items-center gap-3">
                      {tech}
                      {i < 2 && <span className="text-slate-700">/</span>}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-blue-900/10">
                  <div className="flex items-center gap-2">
                    <Code2 className="w-3 h-3 text-blue-500" />
                    <span className="text-[10px] font-mono text-slate-500 tracking-tighter truncate max-w-[150px]">{project.outcome}</span>
                  </div>
                  <div className="flex gap-3">
                    <a href={project.githubUrl} className="text-slate-600 hover:text-white transition-colors">
                      <Github className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

