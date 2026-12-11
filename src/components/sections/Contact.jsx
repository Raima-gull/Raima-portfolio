import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Mail, Linkedin, Github, ArrowUpRight, ExternalLink, Send, CheckCircle2 } from 'lucide-react';
import { Reveal } from '@/components/animations/Reveal';
import { SectionHeading } from '@/components/shared/SectionHeading';

export function Contact() {
  const [sent, setSent] = useState(false);

  const submit = (event) => {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <section id="contact" className="w-full py-24 lg:py-32 bg-[#082c31] relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a3840] to-[#082c31]" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal direction="up" duration={0.7}>
          <SectionHeading
            number="08"
            eyebrow="Start a conversation"
            title="Let's Build Something Great Together."
            light
            center
          />
        </Reveal>
        
        <div className="grid lg:grid-cols-2 gap-12 mt-12">
          <Reveal direction="left" duration={0.7} distance={50}>
            <div className="space-y-6">
              <div className="flex items-start gap-4 p-6 bg-white/5 rounded-2xl border border-white/5">
                <div className="w-12 h-12 rounded-full bg-[#c9a45c]/10 flex items-center justify-center flex-shrink-0">
                  <Heart size={22} className="text-[#c9a45c]" />
                </div>
                <div>
                  <p className="text-[#a8978d] text-lg leading-relaxed">
                    Have an idea, project or opportunity? I&apos;d love to connect and
                    discuss how we can turn it into a digital experience.
                  </p>
                </div>
              </div>
              
              <div className="space-y-3">
                <motion.a
                  href="mailto:raima.gull@example.com"
                  className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/5 hover:border-[#c9a45c]/30 hover:bg-white/10 transition-all duration-300"
                  whileHover={{ x: 6 }}
                >
                  <Mail size={20} className="text-[#c9a45c]" />
                  <div>
                    <div className="text-xs font-code text-[#8d8d8d] tracking-wider uppercase">Email</div>
                    <div className="text-white">raima.gull@example.com</div>
                  </div>
                  <ArrowUpRight size={16} className="ml-auto text-[#8d8d8d]" />
                </motion.a>
                <motion.a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/5 hover:border-[#c9a45c]/30 hover:bg-white/10 transition-all duration-300"
                  whileHover={{ x: 6 }}
                >
                  <Linkedin size={20} className="text-[#c9a45c]" />
                  <div>
                    <div className="text-xs font-code text-[#8d8d8d] tracking-wider uppercase">LinkedIn</div>
                    <div className="text-white">Let's connect professionally</div>
                  </div>
                  <ExternalLink size={16} className="ml-auto text-[#8d8d8d]" />
                </motion.a>
                <motion.a
                  href="https://github.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/5 hover:border-[#c9a45c]/30 hover:bg-white/10 transition-all duration-300"
                  whileHover={{ x: 6 }}
                >
                  <Github size={20} className="text-[#c9a45c]" />
                  <div>
                    <div className="text-xs font-code text-[#8d8d8d] tracking-wider uppercase">GitHub</div>
                    <div className="text-white">See what I'm building</div>
                  </div>
                  <ExternalLink size={16} className="ml-auto text-[#8d8d8d]" />
                </motion.a>
              </div>
            </div>
          </Reveal>
          
          <Reveal direction="right" delay={0.15} duration={0.7} distance={50}>
            <form onSubmit={submit} className="bg-white/5 backdrop-blur-sm p-6 lg:p-8 rounded-2xl border border-white/5">
              <AnimatePresence>
                {sent && (
                  <motion.div
                    className="flex items-center gap-3 p-4 bg-[#c9a45c]/10 rounded-xl border border-[#c9a45c]/20 mb-6"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <CheckCircle2 size={20} className="text-[#c9a45c]" />
                    <span className="text-[#a8978d] text-sm">Thank you! I'll get back to you soon.</span>
                  </motion.div>
                )}
              </AnimatePresence>
              
              <div className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-code text-[#8d8d8d] tracking-wider uppercase mb-2">Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Your name"
                      className="w-full px-4 py-3 bg-white/5 rounded-xl border border-white/10 text-white placeholder-[#6a6a6a] focus:border-[#c9a45c] focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-code text-[#8d8d8d] tracking-wider uppercase mb-2">Email</label>
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 bg-white/5 rounded-xl border border-white/10 text-white placeholder-[#6a6a6a] focus:border-[#c9a45c] focus:outline-none transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-code text-[#8d8d8d] tracking-wider uppercase mb-2">Subject</label>
                  <input
                    type="text"
                    required
                    placeholder="What shall we make?"
                    className="w-full px-4 py-3 bg-white/5 rounded-xl border border-white/10 text-white placeholder-[#6a6a6a] focus:border-[#c9a45c] focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-code text-[#8d8d8d] tracking-wider uppercase mb-2">Message</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell me a little about the idea..."
                    className="w-full px-4 py-3 bg-white/5 rounded-xl border border-white/10 text-white placeholder-[#6a6a6a] focus:border-[#c9a45c] focus:outline-none transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-4 bg-[#c9a45c] text-[#082c31] font-medium rounded-xl hover:bg-[#d4b06a] transition-colors flex items-center justify-center gap-2"
                >
                  Send Message <Send size={18} />
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}