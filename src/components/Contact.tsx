import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../data/portfolio_data';
import { Mail, Linkedin, Github, Send, MessageSquare } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-[#0c0e12]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#161a22] rounded-lg p-8 md:p-16 border border-blue-900/20 relative overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-16 relative z-10">
            <div>
              <span className="font-mono text-blue-500 text-xs uppercase tracking-widest mb-4 block">System.Connect()</span>
              <h2 className="text-5xl font-bold text-white tracking-tight mb-8">Transmission Request</h2>
              <p className="text-slate-500 text-base mb-12">
                Initiate collaboration protocols for AI development or machine learning research projects.
              </p>

              <div className="space-y-6">
                <a href={`mailto:${PERSONAL_INFO.email}`} className="flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-[#0c0e12] border border-blue-900/30 rounded flex items-center justify-center group-hover:border-blue-500 transition-all">
                    <Mail className="w-5 h-5 text-slate-500 group-hover:text-blue-500" />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono text-slate-600 uppercase font-bold tracking-widest">Email_Channel</p>
                    <p className="text-slate-300 font-mono text-sm">{PERSONAL_INFO.email}</p>
                  </div>
                </a>
                <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-[#0c0e12] border border-blue-900/30 rounded flex items-center justify-center group-hover:border-blue-500 transition-all">
                    <Linkedin className="w-5 h-5 text-slate-500 group-hover:text-blue-500" />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono text-slate-600 uppercase font-bold tracking-widest">LinkedIn_Node</p>
                    <p className="text-slate-300 font-mono text-sm">/in/karthikreddy</p>
                  </div>
                </a>
              </div>
            </div>

            <div className="bg-[#0c0e12] p-8 md:p-10 rounded-lg border border-blue-900/30">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-2">
                  <label className="text-xs font-mono font-bold text-blue-500 uppercase tracking-widest">Input.Sender_Name</label>
                  <input 
                    type="text" 
                    className="w-full p-3 bg-[#161a22] border border-blue-900/20 text-slate-300 rounded focus:border-blue-500 outline-none transition-all font-mono text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-mono font-bold text-blue-500 uppercase tracking-widest">Input.Message_Payload</label>
                  <textarea 
                    rows={4}
                    className="w-full p-3 bg-[#161a22] border border-blue-900/20 text-slate-300 rounded focus:border-blue-500 outline-none transition-all font-mono text-sm resize-none"
                  />
                </div>
                <button className="w-full py-4 bg-blue-600 text-white rounded font-bold text-xs uppercase tracking-[0.3em] flex items-center justify-center gap-3 hover:bg-blue-500 transition-all shadow-lg shadow-blue-900/20">
                  Execute.Send() <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="py-8 bg-[#0c0e12] border-t border-blue-900/10">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-slate-600 font-mono text-[10px] uppercase tracking-[0.3em]">
          © 2026 {PERSONAL_INFO.name} // BUILT_FOR_INTELLIGENCE
        </p>
        <div className="flex gap-6 text-[10px] font-mono text-slate-700 uppercase tracking-widest">
           <span>Signal: <span className="text-green-500">Secure</span></span>
           <span>Version: 2.1.0</span>
        </div>
      </div>
    </footer>
  );
}

