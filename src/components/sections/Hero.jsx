import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'wouter';
import { ArrowUpRight, Code2, Cpu, Database, Terminal } from 'lucide-react';
import { SocialLinks } from '@/components/shared/SocialLinks';
import { heroStatsData } from '@/data';

export function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });
  
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.98]);

  // Left side squares
  const leftSquares = [
    { size: 'w-20 h-20', top: '12%', left: '2%', delay: 0, duration: 8, rotate: 45, color: 'border-[#c9a45c]/20', bg: 'bg-[#c9a45c]/5' },
    { size: 'w-12 h-12', top: '30%', left: '6%', delay: 1.5, duration: 10, rotate: 0, color: 'border-[#082c31]/15', bg: 'bg-[#c9a45c]/5' },
    { size: 'w-16 h-16', top: '55%', left: '1%', delay: 0.8, duration: 7, rotate: 30, color: 'border-[#c9a45c]/15', bg: 'bg-[#082c31]/5' },
    { size: 'w-8 h-8', top: '70%', left: '8%', delay: 2, duration: 6, rotate: 0, color: 'border-[#082c31]/20', bg: 'bg-[#c9a45c]/5' },
  ];

  // Right side squares
  const rightSquares = [
    { size: 'w-16 h-16', top: '8%', right: '2%', delay: 0.3, duration: 9, rotate: 30, color: 'border-[#082c31]/15', bg: 'bg-[#082c31]/5' },
    { size: 'w-12 h-12', top: '65%', right: '6%', delay: 2.2, duration: 8, rotate: 60, color: 'border-[#082c31]/20', bg: 'bg-[#082c31]/5' },
    { size: 'w-18 h-18', top: '80%', right: '3%', delay: 1.5, duration: 11, rotate: 0, color: 'border-[#c9a45c]/10', bg: 'bg-[#c9a45c]/5' },
    { size: 'w-8 h-8', top: '15%', right: '12%', delay: 0.9, duration: 6, rotate: 20, color: 'border-[#c9a45c]/25', bg: 'bg-[#c9a45c]/5' },
    { size: 'w-14 h-14', top: '55%', right: '10%', delay: 2.8, duration: 13, rotate: 45, color: 'border-[#082c31]/10', bg: 'bg-[#082c31]/5' },
    { size: 'w-6 h-6', top: '35%', right: '15%', delay: 1.2, duration: 5, rotate: 0, color: 'border-[#c9a45c]/30', bg: 'bg-[#c9a45c]/5' },
  ];

  // Accent dots
  const accentDots = [
    { top: '5%', left: '15%', delay: 0 },
    { top: '20%', right: '20%', delay: 0.8 },
    { top: '50%', left: '15%', delay: 1.6 },
    { top: '70%', right: '18%', delay: 2.4 },
    { top: '90%', left: '20%', delay: 0.4 },
    { top: '40%', right: '25%', delay: 1.2 },
  ];

  return (
    <motion.section
      ref={containerRef}
      id="home"
      className="relative min-h-screen w-full overflow-hidden pt-16 sm:pt-20 lg:pt-24"
      style={{ scale: heroScale }}
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#f7f0e3] via-[#f0e8d8] to-[#e9dbc9]" />
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Large blur circles */}
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#c9a45c]/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#082c31]/5 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#c9a45c]/5 rounded-full blur-3xl" />
        
        {/* Left Side Squares */}
        {leftSquares.map((square, index) => (
          <motion.div
            key={`left-${index}`}
            className={`absolute ${square.size} border-2 ${square.color} ${square.bg} rounded-lg`}
            style={{
              top: square.top,
              left: square.left,
            }}
            animate={{
              y: [0, -20, 0],
              rotate: [square.rotate, square.rotate + 10, square.rotate],
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: square.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: square.delay,
            }}
          />
        ))}

        {/* Right Side Squares */}
        {rightSquares.map((square, index) => (
          <motion.div
            key={`right-${index}`}
            className={`absolute ${square.size} border-2 ${square.color} ${square.bg} rounded-lg`}
            style={{
              top: square.top,
              right: square.right,
            }}
            animate={{
              y: [0, 20, 0],
              rotate: [square.rotate, square.rotate - 10, square.rotate],
              scale: [1, 1.08, 1],
            }}
            transition={{
              duration: square.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: square.delay,
            }}
          />
        ))}

        {/* Accent dots */}
        {accentDots.map((dot, index) => (
          <motion.div
            key={`dot-${index}`}
            className={`absolute w-2 h-2 bg-[#c9a45c]/30 rounded-full`}
            style={{
              top: dot.top,
              left: dot.left,
              right: dot.right,
            }}
            animate={{
              scale: [1, 1.8, 1],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: dot.delay,
            }}
          />
        ))}

        {/* Decorative text */}
        <div className="absolute right-0 bottom-0 opacity-[0.03] text-[#082c31] font-display text-[15rem] leading-none font-bold select-none pointer-events-none">
          RG
        </div>
      </div>

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 lg:gap-20 items-center py-16 lg:py-0">
          {/* Left Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-flex items-center gap-3 bg-white/60 backdrop-blur-sm border border-[#c9a45c]/30 rounded-full px-4 py-2 shadow-lg"
            >
              <span className="w-2 h-2 bg-[#c9a45c] rounded-full animate-pulse" />
              <span className="font-code text-[0.6rem] tracking-[0.15em] text-[#082c31] uppercase">
                Available for opportunities
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="font-display text-4xl sm:text-5xl lg:text-7xl xl:text-8xl leading-[1.05] tracking-[-0.04em] mt-6 text-[#2b2421]"
            >
              Building{' '}
              <span className="text-[#082c31] relative">
                Digital
                <svg className="absolute -bottom-2 left-0 w-full" height="4" viewBox="0 0 200 4">
                  <path d="M0 3 L200 3" stroke="#c9a45c" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </span>
              <br />
              Experiences
              <br />
              <span className="text-[#082c31]">with Code</span> &amp; Creativity
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.7 }}
              className="mt-6 text-lg text-[#6a5a53] max-w-lg leading-relaxed"
            >
              Hi, I&apos;m Raima Gull, a Software Engineering student passionate
              about building modern web applications, intelligent software
              solutions and beautiful digital experiences.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <Link
                href="/projects"
                className="px-6 sm:px-8 py-3 sm:py-4 bg-[#082c31] text-white rounded-full font-medium shadow-lg shadow-[#082c31]/20 hover:shadow-[#082c31]/40 hover:scale-105 transition-all duration-300 flex items-center gap-2 text-sm sm:text-base"
              >
                View My Work <ArrowUpRight size={16} />
              </Link>
              <Link
                href="/contact"
                className="px-6 sm:px-8 py-3 sm:py-4 border-2 border-[#082c31]/30 text-[#082c31] rounded-full font-medium hover:bg-[#082c31] hover:text-white hover:border-[#082c31] transition-all duration-300 flex items-center gap-2 text-sm sm:text-base"
              >
                Let's Connect <ArrowUpRight size={16} />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="mt-8 flex items-center gap-4"
            >
              <span className="font-code text-[0.55rem] uppercase tracking-[0.15em] text-[#957f72]">
                Find me here
              </span>
              <SocialLinks />
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.6 }}
              className="mt-10 flex gap-8"
            >
              {heroStatsData.map((stat) => (
                <div key={stat.label}>
                  <div className="font-display text-2xl text-[#082c31]">{stat.number}</div>
                  <div className="font-code text-[0.55rem] text-[#8d796d] uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Content - Code Window */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 0.5, duration: 0.9, ease: [0.34, 1.56, 0.64, 1] }}
            className="relative"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-[#c9a45c]/10 rounded-3xl blur-2xl" />
              
              <div className="relative bg-[#1a1a1a] rounded-2xl shadow-2xl border border-white/5 overflow-hidden">
                <div className="flex items-center justify-between px-5 py-3 bg-[#2a2a2a] border-b border-white/5">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                    <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                    <div className="w-3 h-3 rounded-full bg-[#28c840]" />
                  </div>
                  <span className="font-code text-[0.55rem] text-[#6a7a7a]">developer.tsx</span>
                  <Terminal size={14} className="text-[#6a7a7a]" />
                </div>

                <div className="p-6 font-code text-sm leading-[2.2]">
                  <div><span className="text-[#ff7b89]">const</span> <span className="text-[#c9a45c]">developer</span> <span className="text-[#ff7b89]">=</span> <span className="text-white">{`{`}</span></div>
                  <div className="pl-4"><span className="text-[#ff7b89]">name</span>: <span className="text-[#a8d5a2]">"Raima Gull"</span>,</div>
                  <div className="pl-4"><span className="text-[#ff7b89]">role</span>: <span className="text-[#a8d5a2]">"Software Engineer"</span>,</div>
                  <div className="pl-4"><span className="text-[#ff7b89]">passion</span>: <span className="text-[#a8d5a2]">"Building Digital Experiences"</span>,</div>
                  <div className="pl-4"><span className="text-[#ff7b89]">skills</span>: <span className="text-white">[</span></div>
                  <div className="pl-8"><span className="text-[#a8d5a2]">"React"</span>, <span className="text-[#a8d5a2]">".NET"</span>, <span className="text-[#a8d5a2]">"Angular"</span>,</div>
                  <div className="pl-8"><span className="text-[#a8d5a2]">"SQL"</span>, <span className="text-[#a8d5a2]">"AI"</span>, <span className="text-[#a8d5a2]">"Flutter"</span></div>
                  <div className="pl-4"><span className="text-white">]</span>,</div>
                  <div className="pl-4"><span className="text-[#ff7b89]">approach</span>: <span className="text-[#a8d5a2]">"Thoughtful by design"</span></div>
                  <div><span className="text-white">{`}`}</span><span className="text-white">;</span></div>
                  <div className="mt-3 text-[#6a7a7a]">// turning practical ideas into polished software</div>
                </div>

                <motion.div
                  className="absolute bottom-6 right-6 w-2 h-4 bg-[#c9a45c]"
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
              </div>

              {/* Floating Icons */}
              <motion.div
                className="absolute -top-6 -right-6 w-14 h-14 bg-white rounded-xl shadow-xl flex items-center justify-center border border-[#c9a45c]/20"
                animate={{ y: [0, -12, 0], rotate: [0, 8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <Code2 size={24} className="text-[#082c31]" />
              </motion.div>
              <motion.div
                className="absolute -bottom-4 -left-6 w-12 h-12 bg-white rounded-xl shadow-xl flex items-center justify-center border border-[#c9a45c]/20"
                animate={{ y: [0, 12, 0], rotate: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              >
                <Cpu size={20} className="text-[#082c31]" />
              </motion.div>
              <motion.div
                className="absolute top-1/2 -right-8 w-12 h-12 bg-white rounded-xl shadow-xl flex items-center justify-center border border-[#c9a45c]/20"
                animate={{ y: [0, -10, 0], rotate: [0, 12, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              >
                <Database size={20} className="text-[#082c31]" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#8d796d]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
      >
        <div className="w-6 h-10 border-2 border-[#8d796d]/30 rounded-full flex justify-center">
          <motion.div
            className="w-1 h-3 bg-[#c9a45c] rounded-full mt-2"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
        <span className="font-code text-[0.5rem] tracking-[0.15em] uppercase">Scroll</span>
      </motion.div>
    </motion.section>
  );
}