

// // // import React, { 
// // //   type FormEvent, 
// // //   type ReactNode, 
// // //   useEffect, 
// // //   useState, 
// // //   useRef 
// // // } from 'react';
// // // import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion';
// // // import {
// // //   ArrowDown,
// // //   ArrowUpRight,
// // //   BookOpen,
// // //   BrainCircuit,
// // //   BriefcaseBusiness,
// // //   CheckCircle2,
// // //   Database,
// // //   ExternalLink,
// // //   Github,
// // //   Globe2,
// // //   GraduationCap,
// // //   Linkedin,
// // //   Mail,
// // //   Menu,
// // //   MonitorSmartphone,
// // //   PanelsTopLeft,
// // //   Search,
// // //   Send,
// // //   ServerCog,
// // //   Smartphone,
// // //   Sparkles,
// // //   Terminal,
// // //   Workflow,
// // //   X,
// // //   Zap,
// // //   Code2,
// // //   Layers,
// // //   Shield,
// // //   Star,
// // //   Heart,
// // //   Coffee,
// // //   Laptop,
// // //   User,
// // //   Award,
// // //   Cpu,
// // //   Palette,
// // //   Rocket,
// // //   Target,
// // //   Eye,
// // //   Compass,
// // //   Feather,
// // //   Gem,
// // //   Crown,
// // //   Sparkle,
// // //   Trophy,
// // //   Users,
// // //   ThumbsUp,
// // //   Clock,
// // //   Lightbulb,
// // //   Handshake,
// // //   ArrowRight,
// // //   Check,
// // //   Cloud,
// // //   Quote,
// // // } from 'lucide-react';
// // // import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
// // // import { ErrorBoundary } from '@/components/error-boundary';
// // // import { Toaster } from '@/components/ui/toaster';
// // // import { TooltipProvider } from '@/components/ui/tooltip';
// // // import NotFound from '@/pages/not-found';
// // // import { Route, Switch, Router as WouterRouter } from 'wouter';

// // // const queryClient = new QueryClient();

// // // // ============================================
// // // // Data
// // // // ============================================
// // // const navItems = [
// // //   ['Home', 'home'],
// // //   ['Skills', 'skills'],
// // //   ['Projects', 'projects'],
// // //   ['Education', 'education'],
// // //   ['Experience', 'experience'],
// // // ];

// // // const skills = [
// // //   {
// // //     title: 'Frontend Development',
// // //     icon: PanelsTopLeft,
// // //     items: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'React', 'Angular 21'],
// // //     color: '#c9a45c',
// // //   },
// // //   {
// // //     title: 'Backend Development',
// // //     icon: ServerCog,
// // //     items: ['C#', 'ASP.NET Core Web API', '.NET', 'Entity Framework Core'],
// // //     color: '#082c31',
// // //   },
// // //   {
// // //     title: 'Database',
// // //     icon: Database,
// // //     items: ['SQL Server', 'MongoDB'],
// // //     color: '#c9a45c',
// // //   },
// // //   {
// // //     title: 'AI & Machine Learning',
// // //     icon: BrainCircuit,
// // //     items: ['ONNX', 'YAMNet', 'TensorFlow.js', 'AI API Integration'],
// // //     color: '#082c31',
// // //   },
// // //   {
// // //     title: 'Mobile Development',
// // //     icon: Smartphone,
// // //     items: ['Flutter', 'Dart'],
// // //     color: '#c9a45c',
// // //   },
// // //   {
// // //     title: 'Tools & Technologies',
// // //     icon: Workflow,
// // //     items: ['Git', 'GitHub', 'Swagger', 'JWT', 'REST APIs', 'Firebase'],
// // //     color: '#082c31',
// // //   },
// // // ];

// // // const projects = [
// // //   {
// // //     index: '01 / 04',
// // //     name: 'Finova',
// // //     type: 'Virtual Banking System',
// // //     description:
// // //       'A modern virtual banking application focused on secure digital banking functionality with real-time transactions.',
// // //     tech: [
// // //       'ASP.NET Core Web API',
// // //       'C#',
// // //       'Entity Framework Core',
// // //       'SQL Server',
// // //       'JWT',
// // //       'Angular',
// // //     ],
// // //     visual: 'finova',
// // //     symbol: '₣',
// // //     code: ['finova / secure-finance', 'transactions', 'accounts', 'identity'],
// // //     github: 'https://github.com/',
// // //   },
// // //   {
// // //     index: '02 / 04',
// // //     name: 'Khamoshi Suno',
// // //     type: 'Sound, translated',
// // //     description:
// // //       'An AI-powered accessibility solution designed to help deaf users interact with important sounds and information.',
// // //     tech: ['.NET MAUI', 'ONNX', 'YAMNet', 'AI', 'ASP.NET Core'],
// // //     visual: 'khamoshi',
// // //     symbol: '◌',
// // //     code: ['khamoshi-suno / listen', 'sound-detection', 'accessibility', 'real-time'],
// // //     github: 'https://github.com/',
// // //   },
// // //   {
// // //     index: '03 / 04',
// // //     name: 'Women Security',
// // //     type: 'Safety, considered',
// // //     description:
// // //       'A safety-focused application designed around emergency assistance and security features for women.',
// // //     tech: ['.NET', 'REST APIs', 'Mobile UX', 'Security'],
// // //     visual: 'security',
// // //     symbol: '✧',
// // //     code: ['women-security / protect', 'emergency-assist', 'trusted-contacts', 'location'],
// // //     github: 'https://github.com/',
// // //   },
// // //   {
// // //     index: '04 / 04',
// // //     name: 'CurrenSee',
// // //     type: 'Currency, simplified',
// // //     description:
// // //       'A modern currency conversion application with a clean mobile interface and live exchange rates.',
// // //     tech: ['Flutter', 'Dart', 'API Integration'],
// // //     visual: 'currency',
// // //     symbol: '↗',
// // //     code: ['current-see / convert', 'live-rates', 'simple-interface', 'mobile-first'],
// // //     github: 'https://github.com/',
// // //   },
// // // ];

// // // // ============================================
// // // // Animation Components
// // // // ============================================

// // // function Reveal({
// // //   children,
// // //   className = '',
// // //   delay = 0,
// // //   direction = 'up',
// // //   duration = 0.7,
// // //   distance = 50,
// // // }: {
// // //   children: ReactNode;
// // //   className?: string;
// // //   delay?: number;
// // //   direction?: 'up' | 'down' | 'left' | 'right' | 'scale' | 'fade' | 'zoom';
// // //   duration?: number;
// // //   distance?: number;
// // // }) {
// // //   const ref = useRef<HTMLDivElement>(null);
// // //   const isInView = useInView(ref, { once: true, amount: 0.15 });

// // //   const getVariants = () => {
// // //     const base = { opacity: 0 };
// // //     switch (direction) {
// // //       case 'up': return { initial: { ...base, y: distance }, animate: { opacity: 1, y: 0 } };
// // //       case 'down': return { initial: { ...base, y: -distance }, animate: { opacity: 1, y: 0 } };
// // //       case 'left': return { initial: { ...base, x: distance }, animate: { opacity: 1, x: 0 } };
// // //       case 'right': return { initial: { ...base, x: -distance }, animate: { opacity: 1, x: 0 } };
// // //       case 'scale': return { initial: { ...base, scale: 0.85 }, animate: { opacity: 1, scale: 1 } };
// // //       case 'zoom': return { initial: { ...base, scale: 0.7 }, animate: { opacity: 1, scale: 1 } };
// // //       case 'fade':
// // //       default: return { initial: { ...base }, animate: { opacity: 1 } };
// // //     }
// // //   };

// // //   const variants = getVariants();

// // //   return (
// // //     <motion.div
// // //       ref={ref}
// // //       className={className}
// // //       initial={variants.initial}
// // //       animate={isInView ? variants.animate : variants.initial}
// // //       transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
// // //     >
// // //       {children}
// // //     </motion.div>
// // //   );
// // // }

// // // function StaggerContainer({
// // //   children,
// // //   className = '',
// // //   delay = 0,
// // //   staggerDelay = 0.08,
// // //   direction = 'up',
// // // }: {
// // //   children: ReactNode;
// // //   className?: string;
// // //   delay?: number;
// // //   staggerDelay?: number;
// // //   direction?: 'up' | 'down' | 'left' | 'right' | 'scale' | 'fade';
// // // }) {
// // //   const ref = useRef<HTMLDivElement>(null);
// // //   const isInView = useInView(ref, { once: true, amount: 0.1 });

// // //   return (
// // //     <motion.div ref={ref} className={className}>
// // //       {React.Children.map(children, (child, index) => (
// // //         <motion.div
// // //           key={index}
// // //           initial={{ opacity: 0, y: 30 }}
// // //           animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
// // //           transition={{ 
// // //             duration: 0.5, 
// // //             delay: delay + index * staggerDelay,
// // //             ease: [0.22, 1, 0.36, 1]
// // //           }}
// // //         >
// // //           {child}
// // //         </motion.div>
// // //       ))}
// // //     </motion.div>
// // //   );
// // // }

// // // function SectionHeading({
// // //   number,
// // //   eyebrow,
// // //   title,
// // //   light = false,
// // //   center = false,
// // // }: {
// // //   number: string;
// // //   eyebrow: string;
// // //   title: string;
// // //   light?: boolean;
// // //   center?: boolean;
// // // }) {
// // //   return (
// // //     <div className={`${light ? 'text-white' : 'text-[#2b2421]'} ${center ? 'text-center' : ''}`}>
// // //       <div className={`flex items-center gap-3 mb-4 ${center ? 'justify-center' : ''} ${light ? 'text-[#c9a45c]' : 'text-[#082c31]'}`}>
// // //         <span className="font-code text-sm font-medium tracking-wider">{number}</span>
// // //         <span className="w-8 h-px bg-current opacity-50" />
// // //         <span className="font-code text-xs uppercase tracking-[0.2em]">{eyebrow}</span>
// // //       </div>
// // //       <h2 className={`font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-[-0.03em] ${light ? 'text-white' : 'text-[#2b2421]'}`}>
// // //         {title}
// // //       </h2>
// // //     </div>
// // //   );
// // // }

// // // function SocialLinks({ footer = false }: { footer?: boolean }) {
// // //   return (
// // //     <div className={footer ? 'flex gap-3' : 'flex gap-2'}>
// // //       <a
// // //         className={`${footer ? 'w-9 h-9' : 'w-8 h-8'} rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:bg-[#c9a45c] hover:text-white ${
// // //           footer ? 'border border-white/20 text-white/60 hover:border-[#c9a45c]' : 'border border-[#082c31]/20 text-[#082c31]'
// // //         }`}
// // //         href="https://github.com/"
// // //         target="_blank"
// // //         rel="noreferrer"
// // //         aria-label="GitHub"
// // //       >
// // //         <Github size={footer ? 16 : 14} />
// // //       </a>
// // //       <a
// // //         className={`${footer ? 'w-9 h-9' : 'w-8 h-8'} rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:bg-[#c9a45c] hover:text-white ${
// // //           footer ? 'border border-white/20 text-white/60 hover:border-[#c9a45c]' : 'border border-[#082c31]/20 text-[#082c31]'
// // //         }`}
// // //         href="https://www.linkedin.com/"
// // //         target="_blank"
// // //         rel="noreferrer"
// // //         aria-label="LinkedIn"
// // //       >
// // //         <Linkedin size={footer ? 16 : 14} />
// // //       </a>
// // //       <a
// // //         className={`${footer ? 'w-9 h-9' : 'w-8 h-8'} rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:bg-[#c9a45c] hover:text-white ${
// // //           footer ? 'border border-white/20 text-white/60 hover:border-[#c9a45c]' : 'border border-[#082c31]/20 text-[#082c31]'
// // //         }`}
// // //         href="mailto:raima.gull@example.com"
// // //         aria-label="Email"
// // //       >
// // //         <Mail size={footer ? 16 : 14} />
// // //       </a>
// // //     </div>
// // //   );
// // // }

// // // // ============================================
// // // // Navbar - Fixed, properly centered, not going off screen
// // // // ============================================
// // // function Navbar() {
// // //   const [open, setOpen] = useState(false);
// // //   const [active, setActive] = useState('home');
// // //   const [scrolled, setScrolled] = useState(false);

// // //   useEffect(() => {
// // //     const onScroll = () => {
// // //       setScrolled(window.scrollY > 50);
// // //       const current = navItems
// // //         .map(([, id]) => document.getElementById(id))
// // //         .filter(Boolean)
// // //         .reverse()
// // //         .find((node) => (node as HTMLElement)?.getBoundingClientRect().top <= 120);
// // //       if (current) setActive(current.id);
// // //     };
// // //     window.addEventListener('scroll', onScroll, { passive: true });
// // //     onScroll();
// // //     return () => window.removeEventListener('scroll', onScroll);
// // //   }, []);

// // //   const jump = (id: string) => {
// // //     document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
// // //     setOpen(false);
// // //   };

// // //   return (
// // //     <motion.header
// // //       initial={{ y: -100, opacity: 0 }}
// // //       animate={{ y: 0, opacity: 1 }}
// // //       transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
// // //       className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-4 pt-3 sm:pt-4"
// // //     >
// // //       <div className="max-w-5xl mx-auto">
// // //         <div className={`rounded-2xl transition-all duration-500 shadow-2xl ${
// // //           scrolled 
// // //             ? 'bg-white/95 backdrop-blur-xl shadow-[0_20px_60px_rgba(8,44,49,0.15)] border border-[#082c31]/5' 
// // //             : 'bg-white/80 backdrop-blur-md shadow-[0_10px_40px_rgba(8,44,49,0.1)] border border-[#082c31]/5'
// // //         }`}>
// // //           <div className="px-3 sm:px-5 lg:px-6">
// // //             <div className="flex items-center justify-between h-14 sm:h-16 lg:h-[70px]">
// // //               {/* Logo */}
// // //               <button
// // //                 onClick={() => jump('home')}
// // //                 className="flex items-center gap-2 sm:gap-3 group flex-shrink-0"
// // //               >
// // //                 <div className="w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 rounded-xl bg-[#082c31] flex items-center justify-center shadow-lg shadow-[#082c31]/20 group-hover:scale-105 transition-transform">
// // //                   <span className="text-white font-display text-xs sm:text-sm font-bold">RG</span>
// // //                 </div>
// // //                 <div className="hidden xs:block">
// // //                   <span className="block font-display text-sm sm:text-base lg:text-lg tracking-[-0.03em] text-[#082c31] leading-none">
// // //                     Raima Gull
// // //                   </span>
// // //                   <span className="font-code text-[0.4rem] sm:text-[0.45rem] lg:text-[0.5rem] tracking-[0.15em] text-[#8d796d] uppercase">
// // //                     Software Engineering Student
// // //                   </span>
// // //                 </div>
// // //               </button>

// // //               {/* Desktop Nav - Scrollable on small screens */}
// // //               <nav className="hidden md:flex items-center gap-0.5 lg:gap-1 overflow-x-auto max-w-[60%]">
// // //                 {navItems.map(([label, id]) => (
// // //                   <button
// // //                     key={id}
// // //                     onClick={() => jump(id)}
// // //                     className={`px-2.5 lg:px-3.5 py-1.5 rounded-full text-[0.6rem] lg:text-xs xl:text-sm font-medium whitespace-nowrap transition-all duration-300 ${
// // //                       active === id
// // //                         ? 'bg-[#082c31] text-white shadow-lg shadow-[#082c31]/20'
// // //                         : 'text-[#594943] hover:bg-[#082c31]/5 hover:text-[#082c31]'
// // //                     }`}
// // //                   >
// // //                     {label}
// // //                   </button>
// // //                 ))}
// // //               </nav>

// // //               {/* Mobile Menu Button */}
// // //               <button
// // //                 className="md:hidden w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center border border-[#082c31]/20 text-[#082c31] hover:bg-[#082c31] hover:text-white transition-all flex-shrink-0"
// // //                 onClick={() => setOpen(!open)}
// // //               >
// // //                 {open ? <X size={18} /> : <Menu size={18} />}
// // //               </button>
// // //             </div>

// // //             {/* Mobile Menu */}
// // //             <AnimatePresence>
// // //               {open && (
// // //                 <motion.div
// // //                   initial={{ opacity: 0, height: 0 }}
// // //                   animate={{ opacity: 1, height: 'auto' }}
// // //                   exit={{ opacity: 0, height: 0 }}
// // //                   transition={{ duration: 0.3 }}
// // //                   className="md:hidden overflow-hidden border-t border-[#082c31]/10"
// // //                 >
// // //                   <div className="py-2 space-y-0.5">
// // //                     {navItems.map(([label, id], index) => (
// // //                       <button
// // //                         key={id}
// // //                         onClick={() => jump(id)}
// // //                         className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-all ${
// // //                           active === id
// // //                             ? 'bg-[#082c31] text-white'
// // //                             : 'hover:bg-[#082c31]/5 text-[#2b2421]'
// // //                         }`}
// // //                       >
// // //                         <span className="font-medium text-sm">{label}</span>
// // //                         <span className={`font-code text-xs ${active === id ? 'text-[#c9a45c]' : 'text-[#c9a45c]'}`}>
// // //                           0{index + 1}
// // //                         </span>
// // //                       </button>
// // //                     ))}
// // //                   </div>
// // //                 </motion.div>
// // //               )}
// // //             </AnimatePresence>
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </motion.header>
// // //   );
// // // }

// // // // ============================================
// // // // Hero Section
// // // // ============================================
// // // function Hero() {
// // //   const containerRef = useRef<HTMLDivElement>(null);
// // //   const { scrollYProgress } = useScroll({
// // //     target: containerRef,
// // //     offset: ["start start", "end start"]
// // //   });
  
// // //   const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.98]);

// // //   return (
// // //     <motion.section
// // //       ref={containerRef}
// // //       id="home"
// // //       className="relative min-h-screen w-full overflow-hidden pt-16 sm:pt-20 lg:pt-24"
// // //       style={{ scale: heroScale }}
// // //     >
// // //       {/* Background */}
// // //       <div className="absolute inset-0 bg-gradient-to-br from-[#f7f0e3] via-[#f0e8d8] to-[#e9dbc9]" />
      
// // //       {/* Animated Background Elements */}
// // //       <div className="absolute inset-0 overflow-hidden">
// // //         <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#c9a45c]/10 rounded-full blur-3xl animate-pulse" />
// // //         <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#082c31]/5 rounded-full blur-3xl animate-pulse delay-1000" />
// // //         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#c9a45c]/5 rounded-full blur-3xl" />
        
// // //         {/* Floating shapes */}
// // //         <motion.div
// // //           className="absolute top-20 left-10 w-16 h-16 border-2 border-[#c9a45c]/20 rounded-xl"
// // //           animate={{ y: [0, -20, 0], rotate: [0, 45, 0] }}
// // //           transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
// // //         />
// // //         <motion.div
// // //           className="absolute bottom-32 right-20 w-12 h-12 border-2 border-[#082c31]/10 rounded-full"
// // //           animate={{ y: [0, 20, 0], rotate: [0, -45, 0] }}
// // //           transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
// // //         />
// // //         <motion.div
// // //           className="absolute top-1/2 left-5 w-8 h-8 border-2 border-[#c9a45c]/30 rounded-lg"
// // //           animate={{ y: [0, -15, 0], rotate: [0, 90, 0] }}
// // //           transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
// // //         />

// // //         {/* Decorative text */}
// // //         <div className="absolute right-0 bottom-0 opacity-[0.03] text-[#082c31] font-display text-[15rem] leading-none font-bold select-none pointer-events-none">
// // //           RG
// // //         </div>
// // //       </div>

// // //       <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 min-h-screen flex items-center">
// // //         <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 lg:gap-20 items-center py-16 lg:py-0">
// // //           {/* Left Content */}
// // //           <div>
// // //             <motion.div
// // //               initial={{ opacity: 0, y: 20 }}
// // //               animate={{ opacity: 1, y: 0 }}
// // //               transition={{ delay: 0.2, duration: 0.6 }}
// // //               className="inline-flex items-center gap-3 bg-white/60 backdrop-blur-sm border border-[#c9a45c]/30 rounded-full px-4 py-2 shadow-lg"
// // //             >
// // //               <span className="w-2 h-2 bg-[#c9a45c] rounded-full animate-pulse" />
// // //               <span className="font-code text-[0.6rem] tracking-[0.15em] text-[#082c31] uppercase">
// // //                 Available for opportunities
// // //               </span>
// // //             </motion.div>

// // //             <motion.h1
// // //               initial={{ opacity: 0, y: 30 }}
// // //               animate={{ opacity: 1, y: 0 }}
// // //               transition={{ delay: 0.4, duration: 0.8 }}
// // //               className="font-display text-4xl sm:text-5xl lg:text-7xl xl:text-8xl leading-[1.05] tracking-[-0.04em] mt-6 text-[#2b2421]"
// // //             >
// // //               Building{' '}
// // //               <span className="text-[#082c31] relative">
// // //                 Digital
// // //                 <svg className="absolute -bottom-2 left-0 w-full" height="4" viewBox="0 0 200 4">
// // //                   <path d="M0 3 L200 3" stroke="#c9a45c" strokeWidth="3" strokeLinecap="round" />
// // //                 </svg>
// // //               </span>
// // //               <br />
// // //               Experiences
// // //               <br />
// // //               <span className="text-[#082c31]">with Code</span> &amp; Creativity
// // //             </motion.h1>

// // //             <motion.p
// // //               initial={{ opacity: 0, y: 20 }}
// // //               animate={{ opacity: 1, y: 0 }}
// // //               transition={{ delay: 0.6, duration: 0.7 }}
// // //               className="mt-6 text-lg text-[#6a5a53] max-w-lg leading-relaxed"
// // //             >
// // //               Hi, I&apos;m Raima Gull, a Software Engineering student passionate
// // //               about building modern web applications, intelligent software
// // //               solutions and beautiful digital experiences.
// // //             </motion.p>

// // //             <motion.div
// // //               initial={{ opacity: 0, y: 20 }}
// // //               animate={{ opacity: 1, y: 0 }}
// // //               transition={{ delay: 0.8, duration: 0.6 }}
// // //               className="mt-8 flex flex-wrap gap-4"
// // //             >
// // //               <button
// // //                 onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
// // //                 className="px-6 sm:px-8 py-3 sm:py-4 bg-[#082c31] text-white rounded-full font-medium shadow-lg shadow-[#082c31]/20 hover:shadow-[#082c31]/40 hover:scale-105 transition-all duration-300 flex items-center gap-2 text-sm sm:text-base"
// // //               >
// // //                 View My Work <ArrowUpRight size={16} />
// // //               </button>
// // //               <button
// // //                 onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
// // //                 className="px-6 sm:px-8 py-3 sm:py-4 border-2 border-[#082c31]/30 text-[#082c31] rounded-full font-medium hover:bg-[#082c31] hover:text-white hover:border-[#082c31] transition-all duration-300 flex items-center gap-2 text-sm sm:text-base"
// // //               >
// // //                 Let's Connect <ArrowUpRight size={16} />
// // //               </button>
// // //             </motion.div>

// // //             <motion.div
// // //               initial={{ opacity: 0 }}
// // //               animate={{ opacity: 1 }}
// // //               transition={{ delay: 1, duration: 0.6 }}
// // //               className="mt-8 flex items-center gap-4"
// // //             >
// // //               <span className="font-code text-[0.55rem] uppercase tracking-[0.15em] text-[#957f72]">
// // //                 Find me here
// // //               </span>
// // //               <SocialLinks />
// // //             </motion.div>

// // //             <motion.div
// // //               initial={{ opacity: 0 }}
// // //               animate={{ opacity: 1 }}
// // //               transition={{ delay: 1.2, duration: 0.6 }}
// // //               className="mt-10 flex gap-8"
// // //             >
// // //               {[
// // //                 { number: '5+', label: 'Projects' },
// // //                 { number: '6', label: 'Tech Stacks' },
// // //                 { number: '100%', label: 'Commitment' },
// // //               ].map((stat) => (
// // //                 <div key={stat.label}>
// // //                   <div className="font-display text-2xl text-[#082c31]">{stat.number}</div>
// // //                   <div className="font-code text-[0.55rem] text-[#8d796d] uppercase tracking-wider">{stat.label}</div>
// // //                 </div>
// // //               ))}
// // //             </motion.div>
// // //           </div>

// // //           {/* Right Content - Code Window */}
// // //           <motion.div
// // //             initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
// // //             animate={{ opacity: 1, scale: 1, rotate: 0 }}
// // //             transition={{ delay: 0.5, duration: 0.9, ease: [0.34, 1.56, 0.64, 1] }}
// // //             className="relative"
// // //           >
// // //             <div className="relative">
// // //               <div className="absolute -inset-4 bg-[#c9a45c]/10 rounded-3xl blur-2xl" />
              
// // //               <div className="relative bg-[#1a1a1a] rounded-2xl shadow-2xl border border-white/5 overflow-hidden">
// // //                 <div className="flex items-center justify-between px-5 py-3 bg-[#2a2a2a] border-b border-white/5">
// // //                   <div className="flex gap-2">
// // //                     <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
// // //                     <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
// // //                     <div className="w-3 h-3 rounded-full bg-[#28c840]" />
// // //                   </div>
// // //                   <span className="font-code text-[0.55rem] text-[#6a7a7a]">developer.tsx</span>
// // //                   <Terminal size={14} className="text-[#6a7a7a]" />
// // //                 </div>

// // //                 <div className="p-6 font-code text-sm leading-[2.2]">
// // //                   <div><span className="text-[#ff7b89]">const</span> <span className="text-[#c9a45c]">developer</span> <span className="text-[#ff7b89]">=</span> <span className="text-white">{`{`}</span></div>
// // //                   <div className="pl-4"><span className="text-[#ff7b89]">name</span>: <span className="text-[#a8d5a2]">"Raima Gull"</span>,</div>
// // //                   <div className="pl-4"><span className="text-[#ff7b89]">role</span>: <span className="text-[#a8d5a2]">"Software Engineer"</span>,</div>
// // //                   <div className="pl-4"><span className="text-[#ff7b89]">passion</span>: <span className="text-[#a8d5a2]">"Building Digital Experiences"</span>,</div>
// // //                   <div className="pl-4"><span className="text-[#ff7b89]">skills</span>: <span className="text-white">[</span></div>
// // //                   <div className="pl-8"><span className="text-[#a8d5a2]">"React"</span>, <span className="text-[#a8d5a2]">".NET"</span>, <span className="text-[#a8d5a2]">"Angular"</span>,</div>
// // //                   <div className="pl-8"><span className="text-[#a8d5a2]">"SQL"</span>, <span className="text-[#a8d5a2]">"AI"</span>, <span className="text-[#a8d5a2]">"Flutter"</span></div>
// // //                   <div className="pl-4"><span className="text-white">]</span>,</div>
// // //                   <div className="pl-4"><span className="text-[#ff7b89]">approach</span>: <span className="text-[#a8d5a2]">"Thoughtful by design"</span></div>
// // //                   <div><span className="text-white">{`}`}</span><span className="text-white">;</span></div>
// // //                   <div className="mt-3 text-[#6a7a7a]">// turning practical ideas into polished software</div>
// // //                 </div>

// // //                 <motion.div
// // //                   className="absolute bottom-6 right-6 w-2 h-4 bg-[#c9a45c]"
// // //                   animate={{ opacity: [0, 1, 0] }}
// // //                   transition={{ duration: 1, repeat: Infinity }}
// // //                 />
// // //               </div>

// // //               {/* Floating Icons */}
// // //               <motion.div
// // //                 className="absolute -top-6 -right-6 w-14 h-14 bg-white rounded-xl shadow-xl flex items-center justify-center border border-[#c9a45c]/20"
// // //                 animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
// // //                 transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
// // //               >
// // //                 <Code2 size={24} className="text-[#082c31]" />
// // //               </motion.div>
// // //               <motion.div
// // //                 className="absolute -bottom-4 -left-6 w-12 h-12 bg-white rounded-xl shadow-xl flex items-center justify-center border border-[#c9a45c]/20"
// // //                 animate={{ y: [0, 10, 0], rotate: [0, -5, 0] }}
// // //                 transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
// // //               >
// // //                 <Cpu size={20} className="text-[#082c31]" />
// // //               </motion.div>
// // //               <motion.div
// // //                 className="absolute top-1/2 -right-8 w-12 h-12 bg-white rounded-xl shadow-xl flex items-center justify-center border border-[#c9a45c]/20"
// // //                 animate={{ y: [0, -8, 0], rotate: [0, 10, 0] }}
// // //                 transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
// // //               >
// // //                 <Database size={20} className="text-[#082c31]" />
// // //               </motion.div>
// // //             </div>
// // //           </motion.div>
// // //         </div>
// // //       </div>

// // //       {/* Scroll Indicator */}
// // //       <motion.div
// // //         className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#8d796d]"
// // //         initial={{ opacity: 0 }}
// // //         animate={{ opacity: 1 }}
// // //         transition={{ delay: 1.8, duration: 0.8 }}
// // //       >
// // //         <div className="w-6 h-10 border-2 border-[#8d796d]/30 rounded-full flex justify-center">
// // //           <motion.div
// // //             className="w-1 h-3 bg-[#c9a45c] rounded-full mt-2"
// // //             animate={{ y: [0, 12, 0] }}
// // //             transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
// // //           />
// // //         </div>
// // //         <span className="font-code text-[0.5rem] tracking-[0.15em] uppercase">Scroll</span>
// // //       </motion.div>
// // //     </motion.section>
// // //   );
// // // }

// // // // ============================================
// // // // About Section
// // // // ============================================
// // // function About() {
// // //   return (
// // //     <section id="about" className="w-full py-24 lg:py-32 bg-[#f7f0e3]">
// // //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// // //         <div className="grid lg:grid-cols-5 gap-12 lg:gap-20">
// // //           <div className="lg:col-span-3">
// // //             <Reveal direction="left" duration={0.8} distance={60}>
// // //               <SectionHeading
// // //                 number="01"
// // //                 eyebrow="A little about me"
// // //                 title="A Developer Who Loves Turning Ideas Into Reality."
// // //               />
// // //               <div className="mt-8 space-y-4 text-[#675750] text-lg leading-relaxed max-w-2xl">
// // //                 <p>
// // //                   I&apos;m currently pursuing a{' '}
// // //                   <strong className="text-[#082c31] font-semibold">
// // //                     Higher Diploma in Software Engineering from Aptech
// // //                   </strong>
// // //                   , after completing my Intermediate education. I enjoy moving between
// // //                   the logic of a system and the feeling of an interface.
// // //                 </p>
// // //                 <p>
// // //                   My curiosity lives across software development, web development,
// // //                   AI-powered applications and modern UI development. I care about
// // //                   understanding the why, solving the hard parts, and building
// // //                   practical software solutions that people can actually use.
// // //                 </p>
// // //               </div>
// // //               <div className="mt-8 flex items-start gap-4 p-6 bg-white/60 rounded-2xl border border-[#c9a45c]/20">
// // //                 <div className="w-12 h-12 rounded-full bg-[#082c31] flex items-center justify-center flex-shrink-0">
// // //                   <User size={20} className="text-[#c9a45c]" />
// // //                 </div>
// // //                 <div>
// // //                   <p className="font-medium text-[#082c31]">A thoughtful engineer in progress.</p>
// // //                   <p className="text-[#8d796d] text-sm">Always learning. Always building.</p>
// // //                 </div>
// // //               </div>
// // //             </Reveal>
// // //           </div>
// // //           <div className="lg:col-span-2">
// // //             <Reveal direction="right" delay={0.15} duration={0.8} distance={60}>
// // //               <div className="grid gap-3">
// // //                 {[
// // //                   { label: 'Higher Diploma', desc: 'Software Engineering', sub: 'Aptech · In progress' },
// // //                   { label: 'Completed', desc: 'Intermediate', sub: 'A foundation for what comes next' },
// // //                   { label: 'Practical Projects', desc: 'Multiple', sub: 'From secure banking to accessible AI' },
// // //                 ].map((item, index) => (
// // //                   <motion.div
// // //                     key={item.label}
// // //                     className="bg-white p-6 rounded-2xl border border-[#082c31]/5 hover:border-[#c9a45c]/30 hover:shadow-lg transition-all duration-300"
// // //                     whileHover={{ y: -4 }}
// // //                   >
// // //                     <div className="font-display text-2xl text-[#082c31]">{item.label}</div>
// // //                     <div className="font-medium text-[#2b2421]">{item.desc}</div>
// // //                     <div className="text-sm text-[#8d796d]">{item.sub}</div>
// // //                   </motion.div>
// // //                 ))}
// // //               </div>
// // //             </Reveal>
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </section>
// // //   );
// // // }

// // // // ============================================
// // // // Skills Section
// // // // ============================================
// // // function Skills() {
// // //   return (
// // //     <section id="skills" className="w-full py-24 lg:py-32 bg-gradient-to-br from-white to-[#f7f0e3] relative overflow-hidden">
// // //       <div className="absolute inset-0 opacity-[0.02]">
// // //         <svg className="w-full h-full">
// // //           <pattern id="dots-skills" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
// // //             <circle cx="20" cy="20" r="1.5" fill="#082c31" />
// // //           </pattern>
// // //           <rect width="100%" height="100%" fill="url(#dots-skills)" />
// // //         </svg>
// // //       </div>

// // //       <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// // //         <Reveal direction="up" duration={0.7}>
// // //           <SectionHeading
// // //             number="02"
// // //             eyebrow="The toolkit"
// // //             title="Technology with a reason."
// // //             center
// // //           />
// // //           <p className="mt-4 text-[#75645b] max-w-xl mx-auto text-center text-lg">
// // //             A growing, practical toolkit for turning a rough idea into a
// // //             considered product — from the interface all the way to the data layer.
// // //           </p>
// // //         </Reveal>
// // //         <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-12" staggerDelay={0.06} direction="up">
// // //           {skills.map(({ title, icon: Icon, items, color }) => (
// // //             <motion.div
// // //               key={title}
// // //               className="group bg-white p-6 rounded-2xl border border-[#082c31]/5 hover:border-[#c9a45c]/30 hover:shadow-xl transition-all duration-500 hover:-translate-y-2"
// // //             >
// // //               <motion.span
// // //                 className="inline-flex p-3 rounded-xl bg-[#f7f0e3] shadow-sm mb-4"
// // //                 whileHover={{ rotate: -10, scale: 1.1 }}
// // //                 transition={{ duration: 0.3 }}
// // //                 style={{ color }}
// // //               >
// // //                 <Icon size={22} strokeWidth={1.7} />
// // //               </motion.span>
// // //               <h3 className="font-display text-xl text-[#2b2421] mb-3">{title}</h3>
// // //               <div className="flex flex-wrap gap-2">
// // //                 {items.map((item) => (
// // //                   <span
// // //                     key={item}
// // //                     className="px-3 py-1 bg-[#f7f0e3]/80 rounded-full text-xs font-code text-[#75645b] border border-[#082c31]/5"
// // //                   >
// // //                     {item}
// // //                   </span>
// // //                 ))}
// // //               </div>
// // //             </motion.div>
// // //           ))}
// // //         </StaggerContainer>
// // //       </div>
// // //     </section>
// // //   );
// // // }

// // // // ============================================
// // // // Projects Section
// // // // ============================================
// // // function Projects() {
// // //   return (
// // //     <section id="projects" className="w-full py-24 lg:py-32 bg-[#082c31] relative overflow-hidden">
// // //       <div className="absolute inset-0 bg-gradient-to-b from-[#0a3840] to-[#082c31]" />
      
// // //       <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// // //         <Reveal direction="up" duration={0.7}>
// // //           <SectionHeading
// // //             number="03"
// // //             eyebrow="Selected work"
// // //             title="Things I've Built"
// // //             light
// // //             center
// // //           />
// // //           <p className="mt-4 text-[#a8978d] max-w-xl mx-auto text-center text-lg">
// // //             Projects that sit where useful software, curious thinking and a
// // //             little visual care meet.
// // //           </p>
// // //         </Reveal>
// // //         <div className="grid gap-8 mt-12">
// // //           {projects.map((project, index) => (
// // //             <Reveal
// // //               key={project.name}
// // //               delay={index * 0.1}
// // //               direction={index % 2 === 0 ? 'left' : 'right'}
// // //               duration={0.7}
// // //               distance={50}
// // //             >
// // //               <motion.div
// // //                 className="grid md:grid-cols-5 gap-0 bg-[#0a3840] rounded-2xl overflow-hidden border border-white/5 hover:border-[#c9a45c]/20 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
// // //                 whileHover={{ y: -8 }}
// // //               >
// // //                 <div className={`md:col-span-2 relative min-h-[240px] bg-gradient-to-br ${project.visual === 'finova' ? 'from-[#1a4a52] to-[#0a3840]' : project.visual === 'khamoshi' ? 'from-[#2a5a62] to-[#0a3840]' : project.visual === 'security' ? 'from-[#1a3a42] to-[#0a3840]' : 'from-[#2a4a52] to-[#0a3840]'}`}>
// // //                   <div className="absolute inset-0 flex items-center justify-center">
// // //                     <span className="text-7xl font-display text-[#c9a45c]/20">{project.symbol}</span>
// // //                   </div>
// // //                   <div className="absolute inset-0 flex items-center justify-center p-8">
// // //                     <div className="font-code text-sm text-white/70 space-y-1">
// // //                       {project.code.map((line) => (
// // //                         <div key={line}>
// // //                           <span className="text-[#c9a45c]">›</span> {line}
// // //                         </div>
// // //                       ))}
// // //                     </div>
// // //                   </div>
// // //                 </div>
// // //                 <div className="md:col-span-3 p-8 lg:p-10 bg-white/5">
// // //                   <span className="font-code text-xs text-[#c9a45c] tracking-wider">{project.index}</span>
// // //                   <h3 className="font-display text-2xl lg:text-3xl text-white mt-2">
// // //                     {project.name}
// // //                     <span className="ml-3 font-code text-xs uppercase tracking-[0.1em] text-[#c9a45c]">
// // //                       {project.type}
// // //                     </span>
// // //                   </h3>
// // //                   <p className="text-[#a8978d] mt-3 leading-relaxed">{project.description}</p>
// // //                   <div className="flex flex-wrap gap-2 mt-4">
// // //                     {project.tech.map((item) => (
// // //                       <span
// // //                         key={item}
// // //                         className="px-3 py-1 bg-white/5 rounded-full text-xs font-code text-[#a8978d] border border-white/5"
// // //                       >
// // //                         {item}
// // //                       </span>
// // //                     ))}
// // //                   </div>
// // //                   <div className="flex gap-4 mt-6">
// // //                     <motion.a
// // //                       href={project.github}
// // //                       target="_blank"
// // //                       rel="noreferrer"
// // //                       className="text-sm text-white/70 hover:text-[#c9a45c] transition-colors flex items-center gap-2"
// // //                       whileHover={{ x: 4 }}
// // //                     >
// // //                       <Github size={16} /> GitHub
// // //                     </motion.a>
// // //                     <motion.a
// // //                       href="#contact"
// // //                       className="text-sm text-white/70 hover:text-[#c9a45c] transition-colors flex items-center gap-2"
// // //                       whileHover={{ x: 4 }}
// // //                     >
// // //                       Discuss a similar idea <ArrowUpRight size={14} />
// // //                     </motion.a>
// // //                   </div>
// // //                 </div>
// // //               </motion.div>
// // //             </Reveal>
// // //           ))}
// // //         </div>
// // //       </div>
// // //     </section>
// // //   );
// // // }

// // // // ============================================
// // // // Education Section
// // // // ============================================
// // // function Education() {
// // //   return (
// // //     <section id="education" className="w-full py-24 lg:py-32 bg-gradient-to-br from-[#f0e8d8] to-[#e9dbc9]">
// // //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// // //         <Reveal direction="up" duration={0.7}>
// // //           <SectionHeading
// // //             number="04"
// // //             eyebrow="The foundation"
// // //             title="Learning by making."
// // //             center
// // //           />
// // //         </Reveal>
// // //         <div className="grid md:grid-cols-2 gap-6 mt-12">
// // //           <Reveal direction="left" duration={0.7} distance={50}>
// // //             <motion.div
// // //               className="bg-white/80 backdrop-blur-sm p-8 lg:p-10 rounded-2xl border border-[#c9a45c]/20 hover:shadow-xl transition-all duration-300"
// // //               whileHover={{ y: -6 }}
// // //             >
// // //               <div className="flex items-center gap-3 mb-4">
// // //                 <GraduationCap size={28} className="text-[#082c31]" />
// // //                 <h3 className="font-display text-2xl text-[#2b2421]">Higher Diploma</h3>
// // //               </div>
// // //               <p className="text-[#082c31] font-medium">Software Engineering</p>
// // //               <p className="text-[#8d796d] text-sm">Aptech</p>
// // //               <ul className="mt-6 space-y-2">
// // //                 {[
// // //                   'Software Development',
// // //                   'Web Development',
// // //                   'Programming',
// // //                   'Database Development',
// // //                   'Application Development',
// // //                 ].map((item) => (
// // //                   <li key={item} className="flex items-center gap-2 text-[#675750] text-sm">
// // //                     <span className="w-1.5 h-1.5 bg-[#c9a45c] rounded-full" />
// // //                     {item}
// // //                   </li>
// // //                 ))}
// // //               </ul>
// // //             </motion.div>
// // //           </Reveal>
// // //           <Reveal direction="right" delay={0.15} duration={0.7} distance={50}>
// // //             <motion.div
// // //               className="bg-white/80 backdrop-blur-sm p-8 lg:p-10 rounded-2xl border border-[#c9a45c]/20 hover:shadow-xl transition-all duration-300"
// // //               whileHover={{ y: -6 }}
// // //             >
// // //               <div className="flex items-center gap-3 mb-4">
// // //                 <BookOpen size={28} className="text-[#082c31]" />
// // //                 <h3 className="font-display text-2xl text-[#2b2421]">Intermediate</h3>
// // //               </div>
// // //               <p className="text-[#082c31] font-medium">Completed</p>
// // //               <p className="text-[#8d796d] text-sm">A foundation for curiosity</p>
// // //               <div className="mt-8 p-4 bg-[#082c31]/5 rounded-xl">
// // //                 <p className="font-code text-xs uppercase tracking-[0.15em] text-[#082c31]/60 text-center">
// // //                   "The best way to predict the future is to create it."
// // //                 </p>
// // //               </div>
// // //             </motion.div>
// // //           </Reveal>
// // //         </div>
// // //       </div>
// // //     </section>
// // //   );
// // // }

// // // // ============================================
// // // // Experience Section
// // // // ============================================
// // // function Experience() {
// // //   return (
// // //     <section id="experience" className="w-full py-24 lg:py-32 bg-[#1a1a1a] relative overflow-hidden">
// // //       <div className="absolute inset-0 bg-gradient-to-b from-[#2a2a2a] to-[#1a1a1a]" />
      
// // //       <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// // //         <Reveal direction="up" duration={0.7}>
// // //           <SectionHeading
// // //             number="05"
// // //             eyebrow="The journey"
// // //             title="My Journey"
// // //             light
// // //             center
// // //           />
// // //           <p className="mt-4 text-[#8d8d8d] max-w-xl mx-auto text-center text-lg">
// // //             Every project is a new reason to learn a little deeper and make
// // //             something a little better.
// // //           </p>
// // //         </Reveal>
        
// // //         <div className="grid lg:grid-cols-2 gap-12 mt-12">
// // //           <div className="space-y-8">
// // //             {[
// // //               { year: 'PRESENT', title: 'Software Engineering Education', desc: 'Higher Diploma in Software Engineering — Aptech', icon: GraduationCap },
// // //               { year: 'COMPLETED', title: 'Intermediate Education', desc: 'Intermediate — Completed', icon: Award },
// // //               { year: 'ONGOING', title: 'Development Journey', desc: 'Learning and building projects using modern technologies.', icon: Coffee },
// // //             ].map((item, index) => {
// // //               const Icon = item.icon;
// // //               return (
// // //                 <Reveal
// // //                   key={item.title}
// // //                   delay={index * 0.15}
// // //                   direction="right"
// // //                   duration={0.6}
// // //                   distance={40}
// // //                 >
// // //                   <motion.div
// // //                     className="flex items-start gap-4 p-6 bg-white/5 rounded-2xl border border-white/5 hover:border-[#c9a45c]/20 transition-all duration-300"
// // //                     whileHover={{ x: 6 }}
// // //                   >
// // //                     <div className="w-12 h-12 rounded-full bg-[#c9a45c]/10 flex items-center justify-center flex-shrink-0">
// // //                       <Icon size={20} className="text-[#c9a45c]" />
// // //                     </div>
// // //                     <div>
// // //                       <span className="font-code text-xs text-[#c9a45c] tracking-wider">{item.year}</span>
// // //                       <h3 className="text-white font-display text-xl mt-1">{item.title}</h3>
// // //                       <p className="text-[#8d8d8d] text-sm">{item.desc}</p>
// // //                     </div>
// // //                   </motion.div>
// // //                 </Reveal>
// // //               );
// // //             })}
// // //           </div>
          
// // //           <Reveal direction="left" duration={0.7} distance={50}>
// // //             <div className="bg-white/5 rounded-2xl p-8 border border-white/5">
// // //               <h3 className="text-white font-display text-2xl mb-6 text-center">Progress</h3>
// // //               <div className="space-y-6">
// // //                 <div>
// // //                   <div className="flex justify-between text-sm text-[#8d8d8d] mb-2">
// // //                     <span>Software Engineering</span>
// // //                     <span className="text-[#c9a45c]">75%</span>
// // //                   </div>
// // //                   <div className="h-2 bg-white/10 rounded-full overflow-hidden">
// // //                     <motion.div
// // //                       className="h-full bg-[#c9a45c] rounded-full"
// // //                       initial={{ width: 0 }}
// // //                       whileInView={{ width: '75%' }}
// // //                       transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
// // //                       viewport={{ once: true }}
// // //                     />
// // //                   </div>
// // //                 </div>
// // //                 <div>
// // //                   <div className="flex justify-between text-sm text-[#8d8d8d] mb-2">
// // //                     <span>Project Experience</span>
// // //                     <span className="text-[#c9a45c]">60%</span>
// // //                   </div>
// // //                   <div className="h-2 bg-white/10 rounded-full overflow-hidden">
// // //                     <motion.div
// // //                       className="h-full bg-[#c9a45c] rounded-full"
// // //                       initial={{ width: 0 }}
// // //                       whileInView={{ width: '60%' }}
// // //                       transition={{ duration: 1.5, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
// // //                       viewport={{ once: true }}
// // //                     />
// // //                   </div>
// // //                 </div>
// // //                 <div>
// // //                   <div className="flex justify-between text-sm text-[#8d8d8d] mb-2">
// // //                     <span>AI & ML</span>
// // //                     <span className="text-[#c9a45c]">40%</span>
// // //                   </div>
// // //                   <div className="h-2 bg-white/10 rounded-full overflow-hidden">
// // //                     <motion.div
// // //                       className="h-full bg-[#c9a45c] rounded-full"
// // //                       initial={{ width: 0 }}
// // //                       whileInView={{ width: '40%' }}
// // //                       transition={{ duration: 1.5, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
// // //                       viewport={{ once: true }}
// // //                     />
// // //                   </div>
// // //                 </div>
// // //               </div>
// // //               <div className="mt-8 p-4 bg-[#c9a45c]/5 rounded-xl border border-[#c9a45c]/10">
// // //                 <p className="text-[#8d8d8d] text-sm text-center">
// // //                   "The beautiful thing about learning is that nobody can take it away from you."
// // //                 </p>
// // //               </div>
// // //             </div>
// // //           </Reveal>
// // //         </div>
// // //       </div>
// // //     </section>
// // //   );
// // // }

// // // // ============================================
// // // // Services Section - Different Design
// // // // ============================================
// // // function Services() {
// // //   const servicesData = [
// // //     { 
// // //       title: 'Web Development', 
// // //       icon: Globe2, 
// // //       description: 'Full-stack web applications with modern frameworks',
// // //       features: ['React', 'Angular', '.NET Core', 'REST APIs']
// // //     },
// // //     { 
// // //       title: 'Mobile Apps', 
// // //       icon: Smartphone, 
// // //       description: 'Cross-platform mobile applications with Flutter',
// // //       features: ['Flutter', 'Dart', 'Firebase', 'Push Notifications']
// // //     },
// // //     { 
// // //       title: 'AI Solutions', 
// // //       icon: BrainCircuit, 
// // //       description: 'Intelligent applications powered by machine learning',
// // //       features: ['ONNX', 'TensorFlow.js', 'YAMNet', 'AI Integration']
// // //     },
// // //     { 
// // //       title: 'UI/UX Design', 
// // //       icon: Palette, 
// // //       description: 'Beautiful, responsive interfaces with great user experience',
// // //       features: ['Figma', 'Responsive', 'Animations', 'Accessibility']
// // //     },
// // //     { 
// // //       title: 'Database Design', 
// // //       icon: Database, 
// // //       description: 'Efficient data storage and management solutions',
// // //       features: ['SQL Server', 'MongoDB', 'Firebase', 'Optimization']
// // //     },
// // //     { 
// // //       title: 'Cloud Solutions', 
// // //       icon: Cloud, 
// // //       description: 'Scalable cloud-based applications and deployments',
// // //       features: ['Azure', 'AWS', 'DevOps', 'CI/CD']
// // //     },
// // //   ];

// // //   return (
// // //     <section id="services" className="w-full py-24 lg:py-32 bg-gradient-to-br from-[#f7f0e3] to-[#e9dbc9] relative overflow-hidden">
// // //       <div className="absolute inset-0 opacity-[0.03]">
// // //         <div className="absolute top-10 left-10 w-64 h-64 border border-[#082c31]/10 rounded-full" />
// // //         <div className="absolute bottom-10 right-10 w-80 h-80 border border-[#082c31]/10 rounded-full" />
// // //         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 border border-[#c9a45c]/10 rounded-full" />
// // //       </div>

// // //       <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// // //         <Reveal direction="up" duration={0.7}>
// // //           <SectionHeading
// // //             number="06"
// // //             eyebrow="What I offer"
// // //             title="Services I Provide"
// // //             center
// // //           />
// // //           <p className="mt-4 text-[#75645b] max-w-xl mx-auto text-center text-lg">
// // //             From concept to deployment, I deliver complete digital solutions
// // //             tailored to your needs.
// // //           </p>
// // //         </Reveal>

// // //         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
// // //           {servicesData.map((service, index) => (
// // //             <Reveal
// // //               key={service.title}
// // //               delay={index * 0.08}
// // //               direction={index % 2 === 0 ? 'left' : 'right'}
// // //               duration={0.6}
// // //               distance={40}
// // //             >
// // //               <motion.div
// // //                 className="group bg-white p-6 rounded-2xl border border-[#082c31]/5 hover:border-[#c9a45c]/40 hover:shadow-xl transition-all duration-500 hover:-translate-y-2 relative overflow-hidden"
// // //               >
// // //                 <div className="absolute -right-10 -top-10 w-32 h-32 bg-[#c9a45c]/5 rounded-full group-hover:scale-150 transition-transform duration-500" />
                
// // //                 <motion.div
// // //                   className="w-14 h-14 rounded-xl bg-[#082c31] flex items-center justify-center mb-4 relative z-10 group-hover:bg-[#c9a45c] transition-colors duration-300"
// // //                   whileHover={{ rotate: -10, scale: 1.1 }}
// // //                   transition={{ duration: 0.3 }}
// // //                 >
// // //                   <service.icon size={24} className="text-white group-hover:text-[#082c31] transition-colors duration-300" />
// // //                 </motion.div>
                
// // //                 <h3 className="font-display text-xl text-[#2b2421] relative z-10">{service.title}</h3>
// // //                 <p className="text-[#8d796d] text-sm mt-2 relative z-10">{service.description}</p>
                
// // //                 <div className="flex flex-wrap gap-2 mt-4 relative z-10">
// // //                   {service.features.map((feature) => (
// // //                     <span
// // //                       key={feature}
// // //                       className="px-3 py-1 bg-[#f7f0e3] rounded-full text-xs font-code text-[#75645b]"
// // //                     >
// // //                       {feature}
// // //                     </span>
// // //                   ))}
// // //                 </div>

// // //                 <motion.div
// // //                   className="mt-4 flex items-center gap-2 text-sm font-medium text-[#082c31] opacity-0 group-hover:opacity-100 transition-opacity duration-300 relative z-10"
// // //                   whileHover={{ x: 4 }}
// // //                 >
// // //                   Learn More <ArrowRight size={14} />
// // //                 </motion.div>
// // //               </motion.div>
// // //             </Reveal>
// // //           ))}
// // //         </div>
// // //       </div>
// // //     </section>
// // //   );
// // // }

// // // // ============================================
// // // // Why Work With Me - New Design (No Cards)
// // // // ============================================
// // // function WhyWorkWithMe() {
// // //   const reasons = [
// // //     {
// // //       icon: Target,
// // //       title: 'Goal-Oriented',
// // //       description: 'I focus on delivering solutions that achieve your business goals. Every line of code is written with purpose.',
// // //       color: '#082c31',
// // //       bg: 'from-[#082c31] to-[#0a3840]',
// // //     },
// // //     {
// // //       icon: Lightbulb,
// // //       title: 'Creative Thinker',
// // //       description: 'I bring fresh ideas and innovative approaches to every project, finding elegant solutions to complex problems.',
// // //       color: '#c9a45c',
// // //       bg: 'from-[#c9a45c] to-[#d4b06a]',
// // //     },
// // //     {
// // //       icon: Handshake,
// // //       title: 'Reliable Partner',
// // //       description: 'I communicate clearly and deliver on time, every time. Your trust is my priority.',
// // //       color: '#082c31',
// // //       bg: 'from-[#082c31] to-[#0a3840]',
// // //     },
// // //     {
// // //       icon: Rocket,
// // //       title: 'Fast Learner',
// // //       description: 'I quickly adapt to new technologies and industry trends, staying ahead of the curve.',
// // //       color: '#c9a45c',
// // //       bg: 'from-[#c9a45c] to-[#d4b06a]',
// // //     },
// // //     {
// // //       icon: Users,
// // //       title: 'User-Centric',
// // //       description: 'I build solutions with the end-user experience in mind, creating products people love to use.',
// // //       color: '#082c31',
// // //       bg: 'from-[#082c31] to-[#0a3840]',
// // //     },
// // //     {
// // //       icon: Trophy,
// // //       title: 'Quality Driven',
// // //       description: 'I write clean, maintainable code and follow best practices, ensuring long-term success.',
// // //       color: '#c9a45c',
// // //       bg: 'from-[#c9a45c] to-[#d4b06a]',
// // //     },
// // //   ];

// // //   return (
// // //     <section id="whyme" className="w-full py-24 lg:py-32 bg-[#f7f0e3] relative overflow-hidden">
// // //       <div className="absolute inset-0 bg-gradient-to-br from-[#f7f0e3] to-[#e9dbc9]" />
      
// // //       {/* Decorative elements */}
// // //       <div className="absolute inset-0 overflow-hidden">
// // //         <div className="absolute -top-20 -right-20 w-96 h-96 bg-[#c9a45c]/5 rounded-full blur-3xl" />
// // //         <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-[#082c31]/5 rounded-full blur-3xl" />
// // //       </div>

// // //       <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// // //         <Reveal direction="up" duration={0.7}>
// // //           <SectionHeading
// // //             number="07"
// // //             eyebrow="Why choose me"
// // //             title="What Makes Me Different"
// // //             center
// // //           />
// // //           <p className="mt-4 text-[#75645b] max-w-xl mx-auto text-center text-lg">
// // //             Here's what sets me apart and why I'm the right choice for your next project.
// // //           </p>
// // //         </Reveal>

// // //         {/* Feature List - No Cards, Just Clean List */}
// // //         <div className="mt-16 grid md:grid-cols-2 gap-10">
// // //           {reasons.map((item, index) => {
// // //             const Icon = item.icon;
// // //             return (
// // //               <Reveal
// // //                 key={item.title}
// // //                 delay={index * 0.1}
// // //                 direction={index % 2 === 0 ? 'left' : 'right'}
// // //                 duration={0.6}
// // //                 distance={40}
// // //               >
// // //                 <motion.div
// // //                   className="flex items-start gap-6 group"
// // //                   whileHover={{ x: 8 }}
// // //                   transition={{ duration: 0.3 }}
// // //                 >
// // //                   <div className="flex-shrink-0">
// // //                     <div 
// // //                       className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl"
// // //                       style={{ 
// // //                         background: index % 2 === 0 ? '#082c31' : '#c9a45c',
// // //                       }}
// // //                     >
// // //                       <Icon size={24} className="text-white" />
// // //                     </div>
// // //                   </div>
// // //                   <div>
// // //                     <h3 className="font-display text-2xl text-[#2b2421]">{item.title}</h3>
// // //                     <p className="text-[#675750] text-base leading-relaxed mt-1">{item.description}</p>
// // //                     <div className="mt-2 flex items-center gap-2 text-sm font-medium text-[#082c31]">
// // //                       <span className="w-8 h-0.5 bg-[#c9a45c]" />
// // //                       <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">Learn more</span>
// // //                       <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
// // //                     </div>
// // //                   </div>
// // //                 </motion.div>
// // //               </Reveal>
// // //             );
// // //           })}
// // //         </div>

// // //         {/* Trust Badges - Simple Stats */}
// // //         <Reveal direction="up" duration={0.7} delay={0.3}>
// // //           <div className="mt-20 pt-12 border-t border-[#082c31]/10">
// // //             <div className="flex flex-wrap justify-center gap-12">
// // //               {[
// // //                 { value: '5+', label: 'Projects Completed' },
// // //                 { value: '100%', label: 'Client Satisfaction' },
// // //                 { value: '2+', label: 'Years of Learning' },
// // //                 { value: '6', label: 'Tech Stacks Mastered' },
// // //               ].map((stat, index) => (
// // //                 <motion.div
// // //                   key={stat.label}
// // //                   className="text-center"
// // //                   initial={{ opacity: 0, y: 20 }}
// // //                   whileInView={{ opacity: 1, y: 0 }}
// // //                   transition={{ duration: 0.6, delay: index * 0.1 }}
// // //                   viewport={{ once: true }}
// // //                 >
// // //                   <div className="font-display text-4xl text-[#082c31]">{stat.value}</div>
// // //                   <div className="font-code text-xs text-[#8d796d] uppercase tracking-wider">{stat.label}</div>
// // //                 </motion.div>
// // //               ))}
// // //             </div>
// // //           </div>
// // //         </Reveal>

// // //         {/* Testimonial/Quote */}
// // //         <Reveal direction="up" duration={0.7} delay={0.5}>
// // //           <div className="mt-16 text-center max-w-3xl mx-auto">
// // //             <Quote size={32} className="mx-auto text-[#c9a45c] opacity-50 mb-4" />
// // //             <p className="font-display text-2xl text-[#2b2421] italic leading-relaxed">
// // //               "I believe in building software that not only works but also delights. 
// // //               Every project is an opportunity to create something meaningful."
// // //             </p>
// // //             <div className="mt-4 flex items-center justify-center gap-3">
// // //               <div className="w-10 h-0.5 bg-[#c9a45c]" />
// // //               <span className="font-code text-xs text-[#8d796d] uppercase tracking-wider">My Philosophy</span>
// // //               <div className="w-10 h-0.5 bg-[#c9a45c]" />
// // //             </div>
// // //           </div>
// // //         </Reveal>
// // //       </div>
// // //     </section>
// // //   );
// // // }

// // // // ============================================
// // // // Contact Section
// // // // ============================================
// // // function Contact() {
// // //   const [sent, setSent] = useState(false);
// // //   const submit = (event: FormEvent<HTMLFormElement>) => {
// // //     event.preventDefault();
// // //     setSent(true);
// // //     event.currentTarget.reset();
// // //     setTimeout(() => setSent(false), 5000);
// // //   };

// // //   return (
// // //     <section id="contact" className="w-full py-24 lg:py-32 bg-[#082c31] relative overflow-hidden">
// // //       <div className="absolute inset-0 bg-gradient-to-b from-[#0a3840] to-[#082c31]" />
      
// // //       <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// // //         <Reveal direction="up" duration={0.7}>
// // //           <SectionHeading
// // //             number="08"
// // //             eyebrow="Start a conversation"
// // //             title="Let's Build Something Great Together."
// // //             light
// // //             center
// // //           />
// // //         </Reveal>
        
// // //         <div className="grid lg:grid-cols-2 gap-12 mt-12">
// // //           <Reveal direction="left" duration={0.7} distance={50}>
// // //             <div className="space-y-6">
// // //               <div className="flex items-start gap-4 p-6 bg-white/5 rounded-2xl border border-white/5">
// // //                 <div className="w-12 h-12 rounded-full bg-[#c9a45c]/10 flex items-center justify-center flex-shrink-0">
// // //                   <Heart size={22} className="text-[#c9a45c]" />
// // //                 </div>
// // //                 <div>
// // //                   <p className="text-[#a8978d] text-lg leading-relaxed">
// // //                     Have an idea, project or opportunity? I&apos;d love to connect and
// // //                     discuss how we can turn it into a digital experience.
// // //                   </p>
// // //                 </div>
// // //               </div>
              
// // //               <div className="space-y-3">
// // //                 <motion.a
// // //                   href="mailto:raima.gull@example.com"
// // //                   className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/5 hover:border-[#c9a45c]/30 hover:bg-white/10 transition-all duration-300"
// // //                   whileHover={{ x: 6 }}
// // //                 >
// // //                   <Mail size={20} className="text-[#c9a45c]" />
// // //                   <div>
// // //                     <div className="text-xs font-code text-[#8d8d8d] tracking-wider uppercase">Email</div>
// // //                     <div className="text-white">raima.gull@example.com</div>
// // //                   </div>
// // //                   <ArrowUpRight size={16} className="ml-auto text-[#8d8d8d]" />
// // //                 </motion.a>
// // //                 <motion.a
// // //                   href="https://www.linkedin.com/"
// // //                   target="_blank"
// // //                   rel="noreferrer"
// // //                   className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/5 hover:border-[#c9a45c]/30 hover:bg-white/10 transition-all duration-300"
// // //                   whileHover={{ x: 6 }}
// // //                 >
// // //                   <Linkedin size={20} className="text-[#c9a45c]" />
// // //                   <div>
// // //                     <div className="text-xs font-code text-[#8d8d8d] tracking-wider uppercase">LinkedIn</div>
// // //                     <div className="text-white">Let's connect professionally</div>
// // //                   </div>
// // //                   <ExternalLink size={16} className="ml-auto text-[#8d8d8d]" />
// // //                 </motion.a>
// // //                 <motion.a
// // //                   href="https://github.com/"
// // //                   target="_blank"
// // //                   rel="noreferrer"
// // //                   className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/5 hover:border-[#c9a45c]/30 hover:bg-white/10 transition-all duration-300"
// // //                   whileHover={{ x: 6 }}
// // //                 >
// // //                   <Github size={20} className="text-[#c9a45c]" />
// // //                   <div>
// // //                     <div className="text-xs font-code text-[#8d8d8d] tracking-wider uppercase">GitHub</div>
// // //                     <div className="text-white">See what I'm building</div>
// // //                   </div>
// // //                   <ExternalLink size={16} className="ml-auto text-[#8d8d8d]" />
// // //                 </motion.a>
// // //               </div>
// // //             </div>
// // //           </Reveal>
          
// // //           <Reveal direction="right" delay={0.15} duration={0.7} distance={50}>
// // //             <form onSubmit={submit} className="bg-white/5 backdrop-blur-sm p-6 lg:p-8 rounded-2xl border border-white/5">
// // //               <AnimatePresence>
// // //                 {sent && (
// // //                   <motion.div
// // //                     className="flex items-center gap-3 p-4 bg-[#c9a45c]/10 rounded-xl border border-[#c9a45c]/20 mb-6"
// // //                     initial={{ opacity: 0, y: -10 }}
// // //                     animate={{ opacity: 1, y: 0 }}
// // //                     exit={{ opacity: 0, y: -10 }}
// // //                   >
// // //                     <CheckCircle2 size={20} className="text-[#c9a45c]" />
// // //                     <span className="text-[#a8978d] text-sm">Thank you! I'll get back to you soon.</span>
// // //                   </motion.div>
// // //                 )}
// // //               </AnimatePresence>
              
// // //               <div className="space-y-4">
// // //                 <div className="grid sm:grid-cols-2 gap-4">
// // //                   <div>
// // //                     <label className="block text-xs font-code text-[#8d8d8d] tracking-wider uppercase mb-2">Name</label>
// // //                     <input
// // //                       type="text"
// // //                       required
// // //                       placeholder="Your name"
// // //                       className="w-full px-4 py-3 bg-white/5 rounded-xl border border-white/10 text-white placeholder-[#6a6a6a] focus:border-[#c9a45c] focus:outline-none transition-colors"
// // //                     />
// // //                   </div>
// // //                   <div>
// // //                     <label className="block text-xs font-code text-[#8d8d8d] tracking-wider uppercase mb-2">Email</label>
// // //                     <input
// // //                       type="email"
// // //                       required
// // //                       placeholder="you@example.com"
// // //                       className="w-full px-4 py-3 bg-white/5 rounded-xl border border-white/10 text-white placeholder-[#6a6a6a] focus:border-[#c9a45c] focus:outline-none transition-colors"
// // //                     />
// // //                   </div>
// // //                 </div>
// // //                 <div>
// // //                   <label className="block text-xs font-code text-[#8d8d8d] tracking-wider uppercase mb-2">Subject</label>
// // //                   <input
// // //                     type="text"
// // //                     required
// // //                     placeholder="What shall we make?"
// // //                     className="w-full px-4 py-3 bg-white/5 rounded-xl border border-white/10 text-white placeholder-[#6a6a6a] focus:border-[#c9a45c] focus:outline-none transition-colors"
// // //                   />
// // //                 </div>
// // //                 <div>
// // //                   <label className="block text-xs font-code text-[#8d8d8d] tracking-wider uppercase mb-2">Message</label>
// // //                   <textarea
// // //                     rows={4}
// // //                     required
// // //                     placeholder="Tell me a little about the idea..."
// // //                     className="w-full px-4 py-3 bg-white/5 rounded-xl border border-white/10 text-white placeholder-[#6a6a6a] focus:border-[#c9a45c] focus:outline-none transition-colors resize-none"
// // //                   />
// // //                 </div>
// // //                 <button
// // //                   type="submit"
// // //                   className="w-full py-4 bg-[#c9a45c] text-[#082c31] font-medium rounded-xl hover:bg-[#d4b06a] transition-colors flex items-center justify-center gap-2"
// // //                 >
// // //                   Send Message <Send size={18} />
// // //                 </button>
// // //               </div>
// // //             </form>
// // //           </Reveal>
// // //         </div>
// // //       </div>
// // //     </section>
// // //   );
// // // }

// // // // ============================================
// // // // Footer
// // // // ============================================
// // // function Footer() {
// // //   return (
// // //     <footer className="w-full bg-[#1a1a1a] border-t border-white/5 py-12">
// // //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// // //         <div className="flex flex-col md:flex-row justify-between items-center gap-6">
// // //           <div className="flex items-center gap-3">
// // //             <div className="w-10 h-10 rounded-xl bg-[#c9a45c]/10 flex items-center justify-center">
// // //               <span className="text-[#c9a45c] font-display text-lg font-bold">RG</span>
// // //             </div>
// // //             <div>
// // //               <div className="text-white font-display text-lg">Raima Gull</div>
// // //               <div className="font-code text-[0.5rem] text-[#6a6a6a] uppercase tracking-[0.15em]">
// // //                 Software Engineering Student &amp; Developer
// // //               </div>
// // //             </div>
// // //           </div>
          
// // //           <nav className="flex flex-wrap justify-center gap-4">
// // //             {navItems.map(([label, id]) => (
// // //               <a
// // //                 key={id}
// // //                 href={`#${id}`}
// // //                 className="text-sm text-[#8d8d8d] hover:text-[#c9a45c] transition-colors"
// // //               >
// // //                 {label}
// // //               </a>
// // //             ))}
// // //           </nav>
// // //         </div>
        
// // //         <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-8 pt-8 border-t border-white/5">
// // //           <span className="text-sm text-[#6a6a6a]">© 2026 Raima Gull. All rights reserved.</span>
// // //           <SocialLinks footer />
// // //         </div>
// // //       </div>
// // //     </footer>
// // //   );
// // // }

// // // // ============================================
// // // // Marquee
// // // // ============================================
// // // function Marquee() {
// // //   const items = [
// // //     'Software Development',
// // //     'Beautiful Interfaces',
// // //     'Practical Solutions',
// // //     'Always Learning',
// // //     'Clean Code',
// // //     'User Experience',
// // //   ];

// // //   return (
// // //     <div className="w-full overflow-hidden py-4 bg-[#082c31] border-y border-white/5">
// // //       <div className="flex gap-8 animate-marquee whitespace-nowrap">
// // //         {[...Array(3)].flatMap((_, repeat) =>
// // //           items.map((item) => (
// // //             <span key={`${item}-${repeat}`} className="flex items-center gap-8 font-code text-sm text-white/50 uppercase tracking-wider">
// // //               {item}
// // //               <span className="text-[#c9a45c]">✦</span>
// // //             </span>
// // //           ))
// // //         )}
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // // ============================================
// // // // Home Page
// // // // ============================================
// // // function Home() {
// // //   return (
// // //     <div className="w-full bg-[#f7f0e3]">
// // //       <Navbar />
// // //       <main className="w-full">
// // //         <Hero />
// // //         <Marquee />
// // //         <About />
// // //         <Skills />
// // //         <Projects />
// // //         <Education />
// // //         <Experience />
// // //         <Services />
// // //         <WhyWorkWithMe />
// // //         <Contact />
// // //       </main>
// // //       <Footer />
// // //     </div>
// // //   );
// // // }

// // // // ============================================
// // // // Router & App
// // // // ============================================
// // // function Router() {
// // //   return (
// // //     <Switch>
// // //       <Route path="/" component={Home} />
// // //       <Route component={NotFound} />
// // //     </Switch>
// // //   );
// // // }

// // // function App() {
// // //   return (
// // //     <QueryClientProvider client={queryClient}>
// // //       <TooltipProvider>
// // //         <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
// // //           <ErrorBoundary>
// // //             <Router />
// // //           </ErrorBoundary>
// // //         </WouterRouter>
// // //         <Toaster />
// // //       </TooltipProvider>
// // //     </QueryClientProvider>
// // //   );
// // // }

// // // export default App;


// // import React, { 
// //   type FormEvent, 
// //   type ReactNode, 
// //   useEffect, 
// //   useState, 
// //   useRef 
// // } from 'react';
// // import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion';
// // import {
// //   ArrowDown,
// //   ArrowUpRight,
// //   BookOpen,
// //   BrainCircuit,
// //   BriefcaseBusiness,
// //   CheckCircle2,
// //   Database,
// //   ExternalLink,
// //   Github,
// //   Globe2,
// //   GraduationCap,
// //   Home as HomeIcon,
// //   Linkedin,
// //   Mail,
// //   Menu,
// //   MonitorSmartphone,
// //   PanelsTopLeft,
// //   Search,
// //   Send,
// //   ServerCog,
// //   Smartphone,
// //   Sparkles,
// //   Terminal,
// //   Workflow,
// //   X,
// //   Zap,
// //   Code2,
// //   Layers,
// //   Shield,
// //   Star,
// //   Heart,
// //   Coffee,
// //   Laptop,
// //   User,
// //   Award,
// //   Cpu,
// //   Palette,
// //   Rocket,
// //   Target,
// //   Eye,
// //   Compass,
// //   Feather,
// //   Gem,
// //   Crown,
// //   Sparkle,
// //   Trophy,
// //   Users,
// //   ThumbsUp,
// //   Clock,
// //   Lightbulb,
// //   Handshake,
// //   ArrowRight,
// //   Check,
// //   Cloud,
// //   Quote,
// // } from 'lucide-react';
// // import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
// // import { ErrorBoundary } from '@/components/error-boundary';
// // import { Toaster } from '@/components/ui/toaster';
// // import { TooltipProvider } from '@/components/ui/tooltip';
// // import NotFound from '@/pages/not-found';
// // import { Route, Switch, Router as WouterRouter } from 'wouter';

// // const queryClient = new QueryClient();

// // // ============================================
// // // Data
// // // ============================================
// // const navItems = [
// //   { label: 'Home', id: 'home', icon: HomeIcon },
// //   { label: 'About', id: 'about', icon: User },
// //   { label: 'Projects', id: 'projects', icon: Code2 },
// //   { label: 'Contact', id: 'contact', icon: Mail },
// // ];

// // const skills = [
// //   {
// //     title: 'Frontend Development',
// //     icon: PanelsTopLeft,
// //     items: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'React', 'Angular 21'],
// //     color: '#c9a45c',
// //   },
// //   {
// //     title: 'Backend Development',
// //     icon: ServerCog,
// //     items: ['C#', 'ASP.NET Core Web API', '.NET', 'Entity Framework Core'],
// //     color: '#082c31',
// //   },
// //   {
// //     title: 'Database',
// //     icon: Database,
// //     items: ['SQL Server', 'MongoDB'],
// //     color: '#c9a45c',
// //   },
// //   {
// //     title: 'AI & Machine Learning',
// //     icon: BrainCircuit,
// //     items: ['ONNX', 'YAMNet', 'TensorFlow.js', 'AI API Integration'],
// //     color: '#082c31',
// //   },
// //   {
// //     title: 'Mobile Development',
// //     icon: Smartphone,
// //     items: ['Flutter', 'Dart'],
// //     color: '#c9a45c',
// //   },
// //   {
// //     title: 'Tools & Technologies',
// //     icon: Workflow,
// //     items: ['Git', 'GitHub', 'Swagger', 'JWT', 'REST APIs', 'Firebase'],
// //     color: '#082c31',
// //   },
// // ];

// // const projects = [
// //   {
// //     index: '01 / 04',
// //     name: 'Finova',
// //     type: 'Virtual Banking System',
// //     description:
// //       'A modern virtual banking application focused on secure digital banking functionality with real-time transactions.',
// //     tech: [
// //       'ASP.NET Core Web API',
// //       'C#',
// //       'Entity Framework Core',
// //       'SQL Server',
// //       'JWT',
// //       'Angular',
// //     ],
// //     visual: 'finova',
// //     symbol: '₣',
// //     code: ['finova / secure-finance', 'transactions', 'accounts', 'identity'],
// //     github: 'https://github.com/',
// //   },
// //   {
// //     index: '02 / 04',
// //     name: 'Khamoshi Suno',
// //     type: 'Sound, translated',
// //     description:
// //       'An AI-powered accessibility solution designed to help deaf users interact with important sounds and information.',
// //     tech: ['.NET MAUI', 'ONNX', 'YAMNet', 'AI', 'ASP.NET Core'],
// //     visual: 'khamoshi',
// //     symbol: '◌',
// //     code: ['khamoshi-suno / listen', 'sound-detection', 'accessibility', 'real-time'],
// //     github: 'https://github.com/',
// //   },
// //   {
// //     index: '03 / 04',
// //     name: 'Women Security',
// //     type: 'Safety, considered',
// //     description:
// //       'A safety-focused application designed around emergency assistance and security features for women.',
// //     tech: ['.NET', 'REST APIs', 'Mobile UX', 'Security'],
// //     visual: 'security',
// //     symbol: '✧',
// //     code: ['women-security / protect', 'emergency-assist', 'trusted-contacts', 'location'],
// //     github: 'https://github.com/',
// //   },
// //   {
// //     index: '04 / 04',
// //     name: 'CurrenSee',
// //     type: 'Currency, simplified',
// //     description:
// //       'A modern currency conversion application with a clean mobile interface and live exchange rates.',
// //     tech: ['Flutter', 'Dart', 'API Integration'],
// //     visual: 'currency',
// //     symbol: '↗',
// //     code: ['current-see / convert', 'live-rates', 'simple-interface', 'mobile-first'],
// //     github: 'https://github.com/',
// //   },
// // ];

// // // ============================================
// // // Animation Components
// // // ============================================

// // function Reveal({
// //   children,
// //   className = '',
// //   delay = 0,
// //   direction = 'up',
// //   duration = 0.7,
// //   distance = 50,
// // }: {
// //   children: ReactNode;
// //   className?: string;
// //   delay?: number;
// //   direction?: 'up' | 'down' | 'left' | 'right' | 'scale' | 'fade' | 'zoom';
// //   duration?: number;
// //   distance?: number;
// // }) {
// //   const ref = useRef<HTMLDivElement>(null);
// //   const isInView = useInView(ref, { once: true, amount: 0.15 });

// //   const getVariants = () => {
// //     const base = { opacity: 0 };
// //     switch (direction) {
// //       case 'up': return { initial: { ...base, y: distance }, animate: { opacity: 1, y: 0 } };
// //       case 'down': return { initial: { ...base, y: -distance }, animate: { opacity: 1, y: 0 } };
// //       case 'left': return { initial: { ...base, x: distance }, animate: { opacity: 1, x: 0 } };
// //       case 'right': return { initial: { ...base, x: -distance }, animate: { opacity: 1, x: 0 } };
// //       case 'scale': return { initial: { ...base, scale: 0.85 }, animate: { opacity: 1, scale: 1 } };
// //       case 'zoom': return { initial: { ...base, scale: 0.7 }, animate: { opacity: 1, scale: 1 } };
// //       case 'fade':
// //       default: return { initial: { ...base }, animate: { opacity: 1 } };
// //     }
// //   };

// //   const variants = getVariants();

// //   return (
// //     <motion.div
// //       ref={ref}
// //       className={className}
// //       initial={variants.initial}
// //       animate={isInView ? variants.animate : variants.initial}
// //       transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
// //     >
// //       {children}
// //     </motion.div>
// //   );
// // }

// // function StaggerContainer({
// //   children,
// //   className = '',
// //   delay = 0,
// //   staggerDelay = 0.08,
// //   direction = 'up',
// // }: {
// //   children: ReactNode;
// //   className?: string;
// //   delay?: number;
// //   staggerDelay?: number;
// //   direction?: 'up' | 'down' | 'left' | 'right' | 'scale' | 'fade';
// // }) {
// //   const ref = useRef<HTMLDivElement>(null);
// //   const isInView = useInView(ref, { once: true, amount: 0.1 });

// //   return (
// //     <motion.div ref={ref} className={className}>
// //       {React.Children.map(children, (child, index) => (
// //         <motion.div
// //           key={index}
// //           initial={{ opacity: 0, y: 30 }}
// //           animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
// //           transition={{ 
// //             duration: 0.5, 
// //             delay: delay + index * staggerDelay,
// //             ease: [0.22, 1, 0.36, 1]
// //           }}
// //         >
// //           {child}
// //         </motion.div>
// //       ))}
// //     </motion.div>
// //   );
// // }

// // function SectionHeading({
// //   number,
// //   eyebrow,
// //   title,
// //   light = false,
// //   center = false,
// // }: {
// //   number: string;
// //   eyebrow: string;
// //   title: string;
// //   light?: boolean;
// //   center?: boolean;
// // }) {
// //   return (
// //     <div className={`${light ? 'text-white' : 'text-[#2b2421]'} ${center ? 'text-center' : ''}`}>
// //       <div className={`flex items-center gap-3 mb-4 ${center ? 'justify-center' : ''} ${light ? 'text-[#c9a45c]' : 'text-[#082c31]'}`}>
// //         <span className="font-code text-sm font-medium tracking-wider">{number}</span>
// //         <span className="w-8 h-px bg-current opacity-50" />
// //         <span className="font-code text-xs uppercase tracking-[0.2em]">{eyebrow}</span>
// //       </div>
// //       <h2 className={`font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-[-0.03em] ${light ? 'text-white' : 'text-[#2b2421]'}`}>
// //         {title}
// //       </h2>
// //     </div>
// //   );
// // }

// // function SocialLinks({ footer = false }: { footer?: boolean }) {
// //   return (
// //     <div className={footer ? 'flex gap-3' : 'flex gap-2'}>
// //       <a
// //         className={`${footer ? 'w-9 h-9' : 'w-8 h-8'} rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:bg-[#c9a45c] hover:text-white ${
// //           footer ? 'border border-white/20 text-white/60 hover:border-[#c9a45c]' : 'border border-[#082c31]/20 text-[#082c31]'
// //         }`}
// //         href="https://github.com/"
// //         target="_blank"
// //         rel="noreferrer"
// //         aria-label="GitHub"
// //       >
// //         <Github size={footer ? 16 : 14} />
// //       </a>
// //       <a
// //         className={`${footer ? 'w-9 h-9' : 'w-8 h-8'} rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:bg-[#c9a45c] hover:text-white ${
// //           footer ? 'border border-white/20 text-white/60 hover:border-[#c9a45c]' : 'border border-[#082c31]/20 text-[#082c31]'
// //         }`}
// //         href="https://www.linkedin.com/"
// //         target="_blank"
// //         rel="noreferrer"
// //         aria-label="LinkedIn"
// //       >
// //         <Linkedin size={footer ? 16 : 14} />
// //       </a>
// //       <a
// //         className={`${footer ? 'w-9 h-9' : 'w-8 h-8'} rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:bg-[#c9a45c] hover:text-white ${
// //           footer ? 'border border-white/20 text-white/60 hover:border-[#c9a45c]' : 'border border-[#082c31]/20 text-[#082c31]'
// //         }`}
// //         href="mailto:raima.gull@example.com"
// //         aria-label="Email"
// //       >
// //         <Mail size={footer ? 16 : 14} />
// //       </a>
// //     </div>
// //   );
// // }

// // // ============================================
// // // Navbar - With Icons
// // // ============================================
// // function Navbar() {
// //   const [open, setOpen] = useState(false);
// //   const [active, setActive] = useState('home');
// //   const [scrolled, setScrolled] = useState(false);

// //   useEffect(() => {
// //     const onScroll = () => {
// //       setScrolled(window.scrollY > 50);
// //       const current = navItems
// //         .map(({ id }) => document.getElementById(id))
// //         .filter(Boolean)
// //         .reverse()
// //         .find((node) => (node as HTMLElement)?.getBoundingClientRect().top <= 120);
// //       if (current) setActive(current.id);
// //     };
// //     window.addEventListener('scroll', onScroll, { passive: true });
// //     onScroll();
// //     return () => window.removeEventListener('scroll', onScroll);
// //   }, []);

// //   const jump = (id: string) => {
// //     document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
// //     setOpen(false);
// //   };

// //   return (
// //     <motion.header
// //       initial={{ y: -100, opacity: 0 }}
// //       animate={{ y: 0, opacity: 1 }}
// //       transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
// //       className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-4 pt-3 sm:pt-4"
// //     >
// //       <div className="max-w-5xl mx-auto">
// //         <div className={`rounded-2xl transition-all duration-500 shadow-2xl ${
// //           scrolled 
// //             ? 'bg-white/95 backdrop-blur-xl shadow-[0_20px_60px_rgba(8,44,49,0.15)] border border-[#082c31]/5' 
// //             : 'bg-white/80 backdrop-blur-md shadow-[0_10px_40px_rgba(8,44,49,0.1)] border border-[#082c31]/5'
// //         }`}>
// //           <div className="px-3 sm:px-5 lg:px-6">
// //             <div className="flex items-center justify-between h-14 sm:h-16 lg:h-[70px]">
// //               {/* Logo */}
// //               <button
// //                 onClick={() => jump('home')}
// //                 className="flex items-center gap-2 sm:gap-3 group flex-shrink-0"
// //               >
// //                 <div className="w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 rounded-xl bg-[#082c31] flex items-center justify-center shadow-lg shadow-[#082c31]/20 group-hover:scale-105 transition-transform">
// //                   <span className="text-white font-display text-xs sm:text-sm font-bold">RG</span>
// //                 </div>
// //                 <div className="hidden xs:block">
// //                   <span className="block font-display text-sm sm:text-base lg:text-lg tracking-[-0.03em] text-[#082c31] leading-none">
// //                     Raima Gull
// //                   </span>
// //                   <span className="font-code text-[0.4rem] sm:text-[0.45rem] lg:text-[0.5rem] tracking-[0.15em] text-[#8d796d] uppercase">
// //                     Software Engineering Student
// //                   </span>
// //                 </div>
// //               </button>

// //               {/* Desktop Nav - With Icons */}
// //               <nav className="hidden md:flex items-center gap-0.5 lg:gap-1">
// //                 {navItems.map(({ label, id, icon: Icon }) => (
// //                   <button
// //                     key={id}
// //                     onClick={() => jump(id)}
// //                     className={`flex items-center gap-1.5 px-2.5 lg:px-3.5 py-1.5 rounded-full text-[0.6rem] lg:text-xs xl:text-sm font-medium whitespace-nowrap transition-all duration-300 ${
// //                       active === id
// //                         ? 'bg-[#082c31] text-white shadow-lg shadow-[#082c31]/20'
// //                         : 'text-[#594943] hover:bg-[#082c31]/5 hover:text-[#082c31]'
// //                     }`}
// //                   >
// //                     <Icon size={14} className={active === id ? 'text-white' : 'text-[#c9a45c]'} />
// //                     {label}
// //                   </button>
// //                 ))}
// //               </nav>

// //               {/* Mobile Menu Button */}
// //               <button
// //                 className="md:hidden w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center border border-[#082c31]/20 text-[#082c31] hover:bg-[#082c31] hover:text-white transition-all flex-shrink-0"
// //                 onClick={() => setOpen(!open)}
// //               >
// //                 {open ? <X size={18} /> : <Menu size={18} />}
// //               </button>
// //             </div>

// //             {/* Mobile Menu - With Icons */}
// //             <AnimatePresence>
// //               {open && (
// //                 <motion.div
// //                   initial={{ opacity: 0, height: 0 }}
// //                   animate={{ opacity: 1, height: 'auto' }}
// //                   exit={{ opacity: 0, height: 0 }}
// //                   transition={{ duration: 0.3 }}
// //                   className="md:hidden overflow-hidden border-t border-[#082c31]/10"
// //                 >
// //                   <div className="py-2 space-y-0.5">
// //                     {navItems.map(({ label, id, icon: Icon }, index) => (
// //                       <button
// //                         key={id}
// //                         onClick={() => jump(id)}
// //                         className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${
// //                           active === id
// //                             ? 'bg-[#082c31] text-white'
// //                             : 'hover:bg-[#082c31]/5 text-[#2b2421]'
// //                         }`}
// //                       >
// //                         <Icon size={18} className={active === id ? 'text-[#c9a45c]' : 'text-[#c9a45c]'} />
// //                         <span className="font-medium text-sm flex-1 text-left">{label}</span>
// //                         <span className={`font-code text-xs ${active === id ? 'text-[#c9a45c]' : 'text-[#c9a45c]'}`}>
// //                           0{index + 1}
// //                         </span>
// //                       </button>
// //                     ))}
// //                   </div>
// //                 </motion.div>
// //               )}
// //             </AnimatePresence>
// //           </div>
// //         </div>
// //       </div>
// //     </motion.header>
// //   );
// // }

// // // ============================================
// // // Hero Section - Enhanced with Multiple Square Elements
// // // ============================================
// // function Hero() {
// //   const containerRef = useRef<HTMLDivElement>(null);
// //   const { scrollYProgress } = useScroll({
// //     target: containerRef,
// //     offset: ["start start", "end start"]
// //   });
  
// //   const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.98]);

// //   // Floating square data with different sizes, colors, and animations
// //   const floatingSquares = [
// //     { 
// //       size: 'w-20 h-20', 
// //       top: '8%', 
// //       left: '3%', 
// //       color: 'border-[#c9a45c]/30 bg-[#c9a45c]/5',
// //       delay: 0,
// //       duration: 8,
// //       rotation: 45,
// //       icon: Code2,
// //       label: 'React'
// //     },
// //     { 
// //       size: 'w-14 h-14', 
// //       top: '12%', 
// //       right: '6%', 
// //       color: 'border-[#082c31]/20 bg-[#082c31]/5',
// //       delay: 1,
// //       duration: 10,
// //       rotation: -30,
// //       icon: ServerCog,
// //       label: '.NET'
// //     },
// //     { 
// //       size: 'w-24 h-24', 
// //       bottom: '18%', 
// //       left: '2%', 
// //       color: 'border-[#c9a45c]/20 bg-[#c9a45c]/5',
// //       delay: 2,
// //       duration: 12,
// //       rotation: 60,
// //       icon: Database,
// //       label: 'SQL'
// //     },
// //     { 
// //       size: 'w-16 h-16', 
// //       bottom: '22%', 
// //       right: '4%', 
// //       color: 'border-[#082c31]/15 bg-[#082c31]/5',
// //       delay: 0.5,
// //       duration: 9,
// //       rotation: -45,
// //       icon: BrainCircuit,
// //       label: 'AI'
// //     },
// //     { 
// //       size: 'w-12 h-12', 
// //       top: '42%', 
// //       left: '1%', 
// //       color: 'border-[#c9a45c]/25 bg-[#c9a45c]/5',
// //       delay: 1.5,
// //       duration: 7,
// //       rotation: 15,
// //       icon: Smartphone,
// //       label: 'Flutter'
// //     },
// //     { 
// //       size: 'w-18 h-18', 
// //       bottom: '38%', 
// //       right: '1%', 
// //       color: 'border-[#082c31]/25 bg-[#082c31]/5',
// //       delay: 2.5,
// //       duration: 11,
// //       rotation: -60,
// //       icon: Palette,
// //       label: 'Design'
// //     },
// //     { 
// //       size: 'w-10 h-10', 
// //       top: '28%', 
// //       right: '12%', 
// //       color: 'border-[#c9a45c]/20 bg-[#c9a45c]/5',
// //       delay: 0.8,
// //       duration: 6,
// //       rotation: 30,
// //       icon: Shield,
// //       label: 'Secure'
// //     },
// //     { 
// //       size: 'w-22 h-22', 
// //       bottom: '8%', 
// //       left: '18%', 
// //       color: 'border-[#082c31]/10 bg-[#082c31]/5',
// //       delay: 1.8,
// //       duration: 13,
// //       rotation: -20,
// //       icon: Rocket,
// //       label: 'Build'
// //     },
// //     { 
// //       size: 'w-11 h-11', 
// //       top: '55%', 
// //       left: '8%', 
// //       color: 'border-[#c9a45c]/15 bg-[#c9a45c]/5',
// //       delay: 2.2,
// //       duration: 8.5,
// //       rotation: 25,
// //       icon: Zap,
// //       label: 'Fast'
// //     },
// //     { 
// //       size: 'w-15 h-15', 
// //       top: '5%', 
// //       left: '45%', 
// //       color: 'border-[#082c31]/12 bg-[#082c31]/5',
// //       delay: 0.3,
// //       duration: 9.5,
// //       rotation: -40,
// //       icon: Layers,
// //       label: 'Stack'
// //     },
// //     { 
// //       size: 'w-13 h-13', 
// //       bottom: '45%', 
// //       right: '8%', 
// //       color: 'border-[#c9a45c]/18 bg-[#c9a45c]/5',
// //       delay: 1.2,
// //       duration: 7.5,
// //       rotation: 50,
// //       icon: Cloud,
// //       label: 'Cloud'
// //     },
// //     { 
// //       size: 'w-9 h-9', 
// //       top: '70%', 
// //       right: '15%', 
// //       color: 'border-[#082c31]/20 bg-[#082c31]/5',
// //       delay: 0.6,
// //       duration: 5.5,
// //       rotation: -15,
// //       icon: Heart,
// //       label: 'Love'
// //     },
// //   ];

// //   return (
// //     <motion.section
// //       ref={containerRef}
// //       id="home"
// //       className="relative min-h-screen w-full overflow-hidden pt-16 sm:pt-20 lg:pt-24"
// //       style={{ scale: heroScale }}
// //     >
// //       {/* Background */}
// //       <div className="absolute inset-0 bg-gradient-to-br from-[#f7f0e3] via-[#f0e8d8] to-[#e9dbc9]" />
      
// //       {/* Animated Background Elements */}
// //       <div className="absolute inset-0 overflow-hidden">
// //         <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#c9a45c]/10 rounded-full blur-3xl animate-pulse" />
// //         <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#082c31]/5 rounded-full blur-3xl animate-pulse delay-1000" />
// //         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#c9a45c]/5 rounded-full blur-3xl" />
        
// //         {/* Floating Squares - Multiple styled elements */}
// //         {floatingSquares.map((sq, index) => {
// //           const Icon = sq.icon;
// //           return (
// //             <motion.div
// //               key={index}
// //               className={`absolute ${sq.size} rounded-2xl border-2 ${sq.color} backdrop-blur-sm flex flex-col items-center justify-center shadow-lg group cursor-default`}
// //               style={{
// //                 top: sq.top,
// //                 left: sq.left,
// //                 right: sq.right,
// //                 bottom: sq.bottom,
// //               }}
// //               animate={{
// //                 y: [0, -20, 0, 20, 0],
// //                 rotate: [0, sq.rotation, 0, -sq.rotation, 0],
// //                 scale: [1, 1.05, 1, 0.95, 1],
// //               }}
// //               transition={{
// //                 duration: sq.duration,
// //                 repeat: Infinity,
// //                 ease: "easeInOut",
// //                 delay: sq.delay,
// //               }}
// //               whileHover={{
// //                 scale: 1.25,
// //                 rotate: 0,
// //                 borderColor: '#c9a45c',
// //                 backgroundColor: 'rgba(201, 164, 92, 0.2)',
// //                 boxShadow: '0 20px 40px rgba(8,44,49,0.15)',
// //                 transition: { duration: 0.3 }
// //               }}
// //             >
// //               <Icon 
// //                 size={sq.size === 'w-9 h-9' ? 12 : sq.size === 'w-10 h-10' ? 14 : sq.size === 'w-11 h-11' ? 16 : sq.size === 'w-12 h-12' ? 18 : sq.size === 'w-13 h-13' ? 19 : sq.size === 'w-14 h-14' ? 20 : sq.size === 'w-15 h-15' ? 21 : sq.size === 'w-16 h-16' ? 22 : sq.size === 'w-18 h-18' ? 24 : sq.size === 'w-20 h-20' ? 26 : sq.size === 'w-22 h-22' ? 28 : 24} 
// //                 className="text-[#082c31] opacity-70 group-hover:opacity-100 transition-opacity" 
// //               />
// //               <span className={`font-code text-[0.4rem] uppercase tracking-[0.1em] text-[#082c31]/50 mt-1 group-hover:text-[#082c31] transition-colors ${sq.size === 'w-9 h-9' || sq.size === 'w-10 h-10' ? 'hidden' : ''}`}>
// //                 {sq.label}
// //               </span>
// //             </motion.div>
// //           );
// //         })}

// //         {/* Grid Pattern Overlay */}
// //         <div className="absolute inset-0 opacity-[0.03]">
// //           <svg className="w-full h-full">
// //             <pattern id="grid-hero" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
// //               <rect width="60" height="60" fill="none" stroke="#082c31" strokeWidth="0.5" />
// //             </pattern>
// //             <rect width="100%" height="100%" fill="url(#grid-hero)" />
// //           </svg>
// //         </div>

// //         {/* Decorative Circles */}
// //         <motion.div
// //           className="absolute top-1/4 right-8 w-32 h-32 rounded-full border border-[#c9a45c]/10"
// //           animate={{ scale: [1, 1.1, 1], rotate: [0, 180, 360] }}
// //           transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
// //         />
// //         <motion.div
// //           className="absolute bottom-1/3 left-12 w-24 h-24 rounded-full border border-[#082c31]/5"
// //           animate={{ scale: [1, 1.2, 1], rotate: [360, 180, 0] }}
// //           transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
// //         />

// //         {/* Decorative text */}
// //         <div className="absolute right-0 bottom-0 opacity-[0.03] text-[#082c31] font-display text-[15rem] leading-none font-bold select-none pointer-events-none">
// //           RG
// //         </div>
// //       </div>

// //       <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 min-h-screen flex items-center">
// //         <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 lg:gap-20 items-center py-16 lg:py-0">
// //           {/* Left Content */}
// //           <div>
// //             <motion.div
// //               initial={{ opacity: 0, y: 20 }}
// //               animate={{ opacity: 1, y: 0 }}
// //               transition={{ delay: 0.2, duration: 0.6 }}
// //               className="inline-flex items-center gap-3 bg-white/60 backdrop-blur-sm border border-[#c9a45c]/30 rounded-full px-4 py-2 shadow-lg"
// //             >
// //               <span className="w-2 h-2 bg-[#c9a45c] rounded-full animate-pulse" />
// //               <span className="font-code text-[0.6rem] tracking-[0.15em] text-[#082c31] uppercase">
// //                 Available for opportunities
// //               </span>
// //             </motion.div>

// //             <motion.h1
// //               initial={{ opacity: 0, y: 30 }}
// //               animate={{ opacity: 1, y: 0 }}
// //               transition={{ delay: 0.4, duration: 0.8 }}
// //               className="font-display text-4xl sm:text-5xl lg:text-7xl xl:text-8xl leading-[1.05] tracking-[-0.04em] mt-6 text-[#2b2421]"
// //             >
// //               Building{' '}
// //               <span className="text-[#082c31] relative">
// //                 Digital
// //                 <svg className="absolute -bottom-2 left-0 w-full" height="4" viewBox="0 0 200 4">
// //                   <path d="M0 3 L200 3" stroke="#c9a45c" strokeWidth="3" strokeLinecap="round" />
// //                 </svg>
// //               </span>
// //               <br />
// //               Experiences
// //               <br />
// //               <span className="text-[#082c31]">with Code</span> &amp; Creativity
// //             </motion.h1>

// //             <motion.p
// //               initial={{ opacity: 0, y: 20 }}
// //               animate={{ opacity: 1, y: 0 }}
// //               transition={{ delay: 0.6, duration: 0.7 }}
// //               className="mt-6 text-lg text-[#6a5a53] max-w-lg leading-relaxed"
// //             >
// //               Hi, I&apos;m Raima Gull, a Software Engineering student passionate
// //               about building modern web applications, intelligent software
// //               solutions and beautiful digital experiences.
// //             </motion.p>

// //             <motion.div
// //               initial={{ opacity: 0, y: 20 }}
// //               animate={{ opacity: 1, y: 0 }}
// //               transition={{ delay: 0.8, duration: 0.6 }}
// //               className="mt-8 flex flex-wrap gap-4"
// //             >
// //               <button
// //                 onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
// //                 className="px-6 sm:px-8 py-3 sm:py-4 bg-[#082c31] text-white rounded-full font-medium shadow-lg shadow-[#082c31]/20 hover:shadow-[#082c31]/40 hover:scale-105 transition-all duration-300 flex items-center gap-2 text-sm sm:text-base"
// //               >
// //                 View My Work <ArrowUpRight size={16} />
// //               </button>
// //               <button
// //                 onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
// //                 className="px-6 sm:px-8 py-3 sm:py-4 border-2 border-[#082c31]/30 text-[#082c31] rounded-full font-medium hover:bg-[#082c31] hover:text-white hover:border-[#082c31] transition-all duration-300 flex items-center gap-2 text-sm sm:text-base"
// //               >
// //                 Let's Connect <ArrowUpRight size={16} />
// //               </button>
// //             </motion.div>

// //             <motion.div
// //               initial={{ opacity: 0 }}
// //               animate={{ opacity: 1 }}
// //               transition={{ delay: 1, duration: 0.6 }}
// //               className="mt-8 flex items-center gap-4"
// //             >
// //               <span className="font-code text-[0.55rem] uppercase tracking-[0.15em] text-[#957f72]">
// //                 Find me here
// //               </span>
// //               <SocialLinks />
// //             </motion.div>

// //             <motion.div
// //               initial={{ opacity: 0 }}
// //               animate={{ opacity: 1 }}
// //               transition={{ delay: 1.2, duration: 0.6 }}
// //               className="mt-10 flex gap-8"
// //             >
// //               {[
// //                 { number: '5+', label: 'Projects' },
// //                 { number: '6', label: 'Tech Stacks' },
// //                 { number: '100%', label: 'Commitment' },
// //               ].map((stat) => (
// //                 <div key={stat.label}>
// //                   <div className="font-display text-2xl text-[#082c31]">{stat.number}</div>
// //                   <div className="font-code text-[0.55rem] text-[#8d796d] uppercase tracking-wider">{stat.label}</div>
// //                 </div>
// //               ))}
// //             </motion.div>
// //           </div>

// //           {/* Right Content - Code Window with Enhanced Square Elements */}
// //           <motion.div
// //             initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
// //             animate={{ opacity: 1, scale: 1, rotate: 0 }}
// //             transition={{ delay: 0.5, duration: 0.9, ease: [0.34, 1.56, 0.64, 1] }}
// //             className="relative"
// //           >
// //             <div className="relative">
// //               <div className="absolute -inset-4 bg-[#c9a45c]/10 rounded-3xl blur-2xl" />
              
// //               {/* Code Window */}
// //               <div className="relative bg-[#1a1a1a] rounded-2xl shadow-2xl border border-white/5 overflow-hidden">
// //                 <div className="flex items-center justify-between px-5 py-3 bg-[#2a2a2a] border-b border-white/5">
// //                   <div className="flex gap-2">
// //                     <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
// //                     <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
// //                     <div className="w-3 h-3 rounded-full bg-[#28c840]" />
// //                   </div>
// //                   <span className="font-code text-[0.55rem] text-[#6a7a7a]">developer.tsx</span>
// //                   <Terminal size={14} className="text-[#6a7a7a]" />
// //                 </div>

// //                 <div className="p-6 font-code text-sm leading-[2.2]">
// //                   <div><span className="text-[#ff7b89]">const</span> <span className="text-[#c9a45c]">developer</span> <span className="text-[#ff7b89]">=</span> <span className="text-white">{`{`}</span></div>
// //                   <div className="pl-4"><span className="text-[#ff7b89]">name</span>: <span className="text-[#a8d5a2]">"Raima Gull"</span>,</div>
// //                   <div className="pl-4"><span className="text-[#ff7b89]">role</span>: <span className="text-[#a8d5a2]">"Software Engineer"</span>,</div>
// //                   <div className="pl-4"><span className="text-[#ff7b89]">passion</span>: <span className="text-[#a8d5a2]">"Building Digital Experiences"</span>,</div>
// //                   <div className="pl-4"><span className="text-[#ff7b89]">skills</span>: <span className="text-white">[</span></div>
// //                   <div className="pl-8"><span className="text-[#a8d5a2]">"React"</span>, <span className="text-[#a8d5a2]">".NET"</span>, <span className="text-[#a8d5a2]">"Angular"</span>,</div>
// //                   <div className="pl-8"><span className="text-[#a8d5a2]">"SQL"</span>, <span className="text-[#a8d5a2]">"AI"</span>, <span className="text-[#a8d5a2]">"Flutter"</span></div>
// //                   <div className="pl-4"><span className="text-white">]</span>,</div>
// //                   <div className="pl-4"><span className="text-[#ff7b89]">approach</span>: <span className="text-[#a8d5a2]">"Thoughtful by design"</span></div>
// //                   <div><span className="text-white">{`}`}</span><span className="text-white">;</span></div>
// //                   <div className="mt-3 text-[#6a7a7a]">// turning practical ideas into polished software</div>
// //                 </div>

// //                 <motion.div
// //                   className="absolute bottom-6 right-6 w-2 h-4 bg-[#c9a45c]"
// //                   animate={{ opacity: [0, 1, 0] }}
// //                   transition={{ duration: 1, repeat: Infinity }}
// //                 />
// //               </div>

// //               {/* Floating Icons Around Code Window */}
// //               <motion.div
// //                 className="absolute -top-6 -right-6 w-14 h-14 bg-white rounded-xl shadow-xl flex items-center justify-center border border-[#c9a45c]/20"
// //                 animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
// //                 transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
// //               >
// //                 <Code2 size={24} className="text-[#082c31]" />
// //               </motion.div>
// //               <motion.div
// //                 className="absolute -bottom-4 -left-6 w-12 h-12 bg-white rounded-xl shadow-xl flex items-center justify-center border border-[#c9a45c]/20"
// //                 animate={{ y: [0, 10, 0], rotate: [0, -5, 0] }}
// //                 transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
// //               >
// //                 <Cpu size={20} className="text-[#082c31]" />
// //               </motion.div>
// //               <motion.div
// //                 className="absolute top-1/2 -right-8 w-12 h-12 bg-white rounded-xl shadow-xl flex items-center justify-center border border-[#c9a45c]/20"
// //                 animate={{ y: [0, -8, 0], rotate: [0, 10, 0] }}
// //                 transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
// //               >
// //                 <Database size={20} className="text-[#082c31]" />
// //               </motion.div>
              
// //               {/* Extra Small Square near code window */}
// //               <motion.div
// //                 className="absolute -top-3 -left-4 w-10 h-10 bg-white/80 rounded-lg shadow-lg flex items-center justify-center border border-[#c9a45c]/20 backdrop-blur-sm"
// //                 animate={{ 
// //                   y: [0, -6, 0, 6, 0],
// //                   rotate: [0, 15, 0, -15, 0] 
// //                 }}
// //                 transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
// //               >
// //                 <Star size={16} className="text-[#c9a45c]" />
// //               </motion.div>
// //             </div>
// //           </motion.div>
// //         </div>
// //       </div>

// //       {/* Scroll Indicator */}
// //       <motion.div
// //         className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#8d796d]"
// //         initial={{ opacity: 0 }}
// //         animate={{ opacity: 1 }}
// //         transition={{ delay: 1.8, duration: 0.8 }}
// //       >
// //         <div className="w-6 h-10 border-2 border-[#8d796d]/30 rounded-full flex justify-center">
// //           <motion.div
// //             className="w-1 h-3 bg-[#c9a45c] rounded-full mt-2"
// //             animate={{ y: [0, 12, 0] }}
// //             transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
// //           />
// //         </div>
// //         <span className="font-code text-[0.5rem] tracking-[0.15em] uppercase">Scroll</span>
// //       </motion.div>
// //     </motion.section>
// //   );
// // }

// // // ============================================
// // // About Section
// // // ============================================
// // function About() {
// //   return (
// //     <section id="about" className="w-full py-24 lg:py-32 bg-[#f7f0e3]">
// //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// //         <div className="grid lg:grid-cols-5 gap-12 lg:gap-20">
// //           <div className="lg:col-span-3">
// //             <Reveal direction="left" duration={0.8} distance={60}>
// //               <SectionHeading
// //                 number="01"
// //                 eyebrow="A little about me"
// //                 title="A Developer Who Loves Turning Ideas Into Reality."
// //               />
// //               <div className="mt-8 space-y-4 text-[#675750] text-lg leading-relaxed max-w-2xl">
// //                 <p>
// //                   I&apos;m currently pursuing a{' '}
// //                   <strong className="text-[#082c31] font-semibold">
// //                     Higher Diploma in Software Engineering from Aptech
// //                   </strong>
// //                   , after completing my Intermediate education. I enjoy moving between
// //                   the logic of a system and the feeling of an interface.
// //                 </p>
// //                 <p>
// //                   My curiosity lives across software development, web development,
// //                   AI-powered applications and modern UI development. I care about
// //                   understanding the why, solving the hard parts, and building
// //                   practical software solutions that people can actually use.
// //                 </p>
// //               </div>
// //               <div className="mt-8 flex items-start gap-4 p-6 bg-white/60 rounded-2xl border border-[#c9a45c]/20">
// //                 <div className="w-12 h-12 rounded-full bg-[#082c31] flex items-center justify-center flex-shrink-0">
// //                   <User size={20} className="text-[#c9a45c]" />
// //                 </div>
// //                 <div>
// //                   <p className="font-medium text-[#082c31]">A thoughtful engineer in progress.</p>
// //                   <p className="text-[#8d796d] text-sm">Always learning. Always building.</p>
// //                 </div>
// //               </div>
// //             </Reveal>
// //           </div>
// //           <div className="lg:col-span-2">
// //             <Reveal direction="right" delay={0.15} duration={0.8} distance={60}>
// //               <div className="grid gap-3">
// //                 {[
// //                   { label: 'Higher Diploma', desc: 'Software Engineering', sub: 'Aptech · In progress' },
// //                   { label: 'Completed', desc: 'Intermediate', sub: 'A foundation for what comes next' },
// //                   { label: 'Practical Projects', desc: 'Multiple', sub: 'From secure banking to accessible AI' },
// //                 ].map((item, index) => (
// //                   <motion.div
// //                     key={item.label}
// //                     className="bg-white p-6 rounded-2xl border border-[#082c31]/5 hover:border-[#c9a45c]/30 hover:shadow-lg transition-all duration-300"
// //                     whileHover={{ y: -4 }}
// //                   >
// //                     <div className="font-display text-2xl text-[#082c31]">{item.label}</div>
// //                     <div className="font-medium text-[#2b2421]">{item.desc}</div>
// //                     <div className="text-sm text-[#8d796d]">{item.sub}</div>
// //                   </motion.div>
// //                 ))}
// //               </div>
// //             </Reveal>
// //           </div>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }

// // // ============================================
// // // Skills Section
// // // ============================================
// // function Skills() {
// //   return (
// //     <section id="skills" className="w-full py-24 lg:py-32 bg-gradient-to-br from-white to-[#f7f0e3] relative overflow-hidden">
// //       <div className="absolute inset-0 opacity-[0.02]">
// //         <svg className="w-full h-full">
// //           <pattern id="dots-skills" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
// //             <circle cx="20" cy="20" r="1.5" fill="#082c31" />
// //           </pattern>
// //           <rect width="100%" height="100%" fill="url(#dots-skills)" />
// //         </svg>
// //       </div>

// //       <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// //         <Reveal direction="up" duration={0.7}>
// //           <SectionHeading
// //             number="02"
// //             eyebrow="The toolkit"
// //             title="Technology with a reason."
// //             center
// //           />
// //           <p className="mt-4 text-[#75645b] max-w-xl mx-auto text-center text-lg">
// //             A growing, practical toolkit for turning a rough idea into a
// //             considered product — from the interface all the way to the data layer.
// //           </p>
// //         </Reveal>
// //         <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-12" staggerDelay={0.06} direction="up">
// //           {skills.map(({ title, icon: Icon, items, color }) => (
// //             <motion.div
// //               key={title}
// //               className="group bg-white p-6 rounded-2xl border border-[#082c31]/5 hover:border-[#c9a45c]/30 hover:shadow-xl transition-all duration-500 hover:-translate-y-2"
// //             >
// //               <motion.span
// //                 className="inline-flex p-3 rounded-xl bg-[#f7f0e3] shadow-sm mb-4"
// //                 whileHover={{ rotate: -10, scale: 1.1 }}
// //                 transition={{ duration: 0.3 }}
// //                 style={{ color }}
// //               >
// //                 <Icon size={22} strokeWidth={1.7} />
// //               </motion.span>
// //               <h3 className="font-display text-xl text-[#2b2421] mb-3">{title}</h3>
// //               <div className="flex flex-wrap gap-2">
// //                 {items.map((item) => (
// //                   <span
// //                     key={item}
// //                     className="px-3 py-1 bg-[#f7f0e3]/80 rounded-full text-xs font-code text-[#75645b] border border-[#082c31]/5"
// //                   >
// //                     {item}
// //                   </span>
// //                 ))}
// //               </div>
// //             </motion.div>
// //           ))}
// //         </StaggerContainer>
// //       </div>
// //     </section>
// //   );
// // }

// // // ============================================
// // // Projects Section
// // // ============================================
// // function Projects() {
// //   return (
// //     <section id="projects" className="w-full py-24 lg:py-32 bg-[#082c31] relative overflow-hidden">
// //       <div className="absolute inset-0 bg-gradient-to-b from-[#0a3840] to-[#082c31]" />
      
// //       <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// //         <Reveal direction="up" duration={0.7}>
// //           <SectionHeading
// //             number="03"
// //             eyebrow="Selected work"
// //             title="Things I've Built"
// //             light
// //             center
// //           />
// //           <p className="mt-4 text-[#a8978d] max-w-xl mx-auto text-center text-lg">
// //             Projects that sit where useful software, curious thinking and a
// //             little visual care meet.
// //           </p>
// //         </Reveal>
// //         <div className="grid gap-8 mt-12">
// //           {projects.map((project, index) => (
// //             <Reveal
// //               key={project.name}
// //               delay={index * 0.1}
// //               direction={index % 2 === 0 ? 'left' : 'right'}
// //               duration={0.7}
// //               distance={50}
// //             >
// //               <motion.div
// //                 className="grid md:grid-cols-5 gap-0 bg-[#0a3840] rounded-2xl overflow-hidden border border-white/5 hover:border-[#c9a45c]/20 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
// //                 whileHover={{ y: -8 }}
// //               >
// //                 <div className={`md:col-span-2 relative min-h-[240px] bg-gradient-to-br ${project.visual === 'finova' ? 'from-[#1a4a52] to-[#0a3840]' : project.visual === 'khamoshi' ? 'from-[#2a5a62] to-[#0a3840]' : project.visual === 'security' ? 'from-[#1a3a42] to-[#0a3840]' : 'from-[#2a4a52] to-[#0a3840]'}`}>
// //                   <div className="absolute inset-0 flex items-center justify-center">
// //                     <span className="text-7xl font-display text-[#c9a45c]/20">{project.symbol}</span>
// //                   </div>
// //                   <div className="absolute inset-0 flex items-center justify-center p-8">
// //                     <div className="font-code text-sm text-white/70 space-y-1">
// //                       {project.code.map((line) => (
// //                         <div key={line}>
// //                           <span className="text-[#c9a45c]">›</span> {line}
// //                         </div>
// //                       ))}
// //                     </div>
// //                   </div>
// //                 </div>
// //                 <div className="md:col-span-3 p-8 lg:p-10 bg-white/5">
// //                   <span className="font-code text-xs text-[#c9a45c] tracking-wider">{project.index}</span>
// //                   <h3 className="font-display text-2xl lg:text-3xl text-white mt-2">
// //                     {project.name}
// //                     <span className="ml-3 font-code text-xs uppercase tracking-[0.1em] text-[#c9a45c]">
// //                       {project.type}
// //                     </span>
// //                   </h3>
// //                   <p className="text-[#a8978d] mt-3 leading-relaxed">{project.description}</p>
// //                   <div className="flex flex-wrap gap-2 mt-4">
// //                     {project.tech.map((item) => (
// //                       <span
// //                         key={item}
// //                         className="px-3 py-1 bg-white/5 rounded-full text-xs font-code text-[#a8978d] border border-white/5"
// //                       >
// //                         {item}
// //                       </span>
// //                     ))}
// //                   </div>
// //                   <div className="flex gap-4 mt-6">
// //                     <motion.a
// //                       href={project.github}
// //                       target="_blank"
// //                       rel="noreferrer"
// //                       className="text-sm text-white/70 hover:text-[#c9a45c] transition-colors flex items-center gap-2"
// //                       whileHover={{ x: 4 }}
// //                     >
// //                       <Github size={16} /> GitHub
// //                     </motion.a>
// //                     <motion.a
// //                       href="#contact"
// //                       className="text-sm text-white/70 hover:text-[#c9a45c] transition-colors flex items-center gap-2"
// //                       whileHover={{ x: 4 }}
// //                     >
// //                       Discuss a similar idea <ArrowUpRight size={14} />
// //                     </motion.a>
// //                   </div>
// //                 </div>
// //               </motion.div>
// //             </Reveal>
// //           ))}
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }

// // // ============================================
// // // Education Section
// // // ============================================
// // function Education() {
// //   return (
// //     <section id="education" className="w-full py-24 lg:py-32 bg-gradient-to-br from-[#f0e8d8] to-[#e9dbc9]">
// //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// //         <Reveal direction="up" duration={0.7}>
// //           <SectionHeading
// //             number="04"
// //             eyebrow="The foundation"
// //             title="Learning by making."
// //             center
// //           />
// //         </Reveal>
// //         <div className="grid md:grid-cols-2 gap-6 mt-12">
// //           <Reveal direction="left" duration={0.7} distance={50}>
// //             <motion.div
// //               className="bg-white/80 backdrop-blur-sm p-8 lg:p-10 rounded-2xl border border-[#c9a45c]/20 hover:shadow-xl transition-all duration-300"
// //               whileHover={{ y: -6 }}
// //             >
// //               <div className="flex items-center gap-3 mb-4">
// //                 <GraduationCap size={28} className="text-[#082c31]" />
// //                 <h3 className="font-display text-2xl text-[#2b2421]">Higher Diploma</h3>
// //               </div>
// //               <p className="text-[#082c31] font-medium">Software Engineering</p>
// //               <p className="text-[#8d796d] text-sm">Aptech</p>
// //               <ul className="mt-6 space-y-2">
// //                 {[
// //                   'Software Development',
// //                   'Web Development',
// //                   'Programming',
// //                   'Database Development',
// //                   'Application Development',
// //                 ].map((item) => (
// //                   <li key={item} className="flex items-center gap-2 text-[#675750] text-sm">
// //                     <span className="w-1.5 h-1.5 bg-[#c9a45c] rounded-full" />
// //                     {item}
// //                   </li>
// //                 ))}
// //               </ul>
// //             </motion.div>
// //           </Reveal>
// //           <Reveal direction="right" delay={0.15} duration={0.7} distance={50}>
// //             <motion.div
// //               className="bg-white/80 backdrop-blur-sm p-8 lg:p-10 rounded-2xl border border-[#c9a45c]/20 hover:shadow-xl transition-all duration-300"
// //               whileHover={{ y: -6 }}
// //             >
// //               <div className="flex items-center gap-3 mb-4">
// //                 <BookOpen size={28} className="text-[#082c31]" />
// //                 <h3 className="font-display text-2xl text-[#2b2421]">Intermediate</h3>
// //               </div>
// //               <p className="text-[#082c31] font-medium">Completed</p>
// //               <p className="text-[#8d796d] text-sm">A foundation for curiosity</p>
// //               <div className="mt-8 p-4 bg-[#082c31]/5 rounded-xl">
// //                 <p className="font-code text-xs uppercase tracking-[0.15em] text-[#082c31]/60 text-center">
// //                   "The best way to predict the future is to create it."
// //                 </p>
// //               </div>
// //             </motion.div>
// //           </Reveal>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }

// // // ============================================
// // // Experience Section
// // // ============================================
// // function Experience() {
// //   return (
// //     <section id="experience" className="w-full py-24 lg:py-32 bg-[#1a1a1a] relative overflow-hidden">
// //       <div className="absolute inset-0 bg-gradient-to-b from-[#2a2a2a] to-[#1a1a1a]" />
      
// //       <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// //         <Reveal direction="up" duration={0.7}>
// //           <SectionHeading
// //             number="05"
// //             eyebrow="The journey"
// //             title="My Journey"
// //             light
// //             center
// //           />
// //           <p className="mt-4 text-[#8d8d8d] max-w-xl mx-auto text-center text-lg">
// //             Every project is a new reason to learn a little deeper and make
// //             something a little better.
// //           </p>
// //         </Reveal>
        
// //         <div className="grid lg:grid-cols-2 gap-12 mt-12">
// //           <div className="space-y-8">
// //             {[
// //               { year: 'PRESENT', title: 'Software Engineering Education', desc: 'Higher Diploma in Software Engineering — Aptech', icon: GraduationCap },
// //               { year: 'COMPLETED', title: 'Intermediate Education', desc: 'Intermediate — Completed', icon: Award },
// //               { year: 'ONGOING', title: 'Development Journey', desc: 'Learning and building projects using modern technologies.', icon: Coffee },
// //             ].map((item, index) => {
// //               const Icon = item.icon;
// //               return (
// //                 <Reveal
// //                   key={item.title}
// //                   delay={index * 0.15}
// //                   direction="right"
// //                   duration={0.6}
// //                   distance={40}
// //                 >
// //                   <motion.div
// //                     className="flex items-start gap-4 p-6 bg-white/5 rounded-2xl border border-white/5 hover:border-[#c9a45c]/20 transition-all duration-300"
// //                     whileHover={{ x: 6 }}
// //                   >
// //                     <div className="w-12 h-12 rounded-full bg-[#c9a45c]/10 flex items-center justify-center flex-shrink-0">
// //                       <Icon size={20} className="text-[#c9a45c]" />
// //                     </div>
// //                     <div>
// //                       <span className="font-code text-xs text-[#c9a45c] tracking-wider">{item.year}</span>
// //                       <h3 className="text-white font-display text-xl mt-1">{item.title}</h3>
// //                       <p className="text-[#8d8d8d] text-sm">{item.desc}</p>
// //                     </div>
// //                   </motion.div>
// //                 </Reveal>
// //               );
// //             })}
// //           </div>
          
// //           <Reveal direction="left" duration={0.7} distance={50}>
// //             <div className="bg-white/5 rounded-2xl p-8 border border-white/5">
// //               <h3 className="text-white font-display text-2xl mb-6 text-center">Progress</h3>
// //               <div className="space-y-6">
// //                 <div>
// //                   <div className="flex justify-between text-sm text-[#8d8d8d] mb-2">
// //                     <span>Software Engineering</span>
// //                     <span className="text-[#c9a45c]">75%</span>
// //                   </div>
// //                   <div className="h-2 bg-white/10 rounded-full overflow-hidden">
// //                     <motion.div
// //                       className="h-full bg-[#c9a45c] rounded-full"
// //                       initial={{ width: 0 }}
// //                       whileInView={{ width: '75%' }}
// //                       transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
// //                       viewport={{ once: true }}
// //                     />
// //                   </div>
// //                 </div>
// //                 <div>
// //                   <div className="flex justify-between text-sm text-[#8d8d8d] mb-2">
// //                     <span>Project Experience</span>
// //                     <span className="text-[#c9a45c]">60%</span>
// //                   </div>
// //                   <div className="h-2 bg-white/10 rounded-full overflow-hidden">
// //                     <motion.div
// //                       className="h-full bg-[#c9a45c] rounded-full"
// //                       initial={{ width: 0 }}
// //                       whileInView={{ width: '60%' }}
// //                       transition={{ duration: 1.5, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
// //                       viewport={{ once: true }}
// //                     />
// //                   </div>
// //                 </div>
// //                 <div>
// //                   <div className="flex justify-between text-sm text-[#8d8d8d] mb-2">
// //                     <span>AI & ML</span>
// //                     <span className="text-[#c9a45c]">40%</span>
// //                   </div>
// //                   <div className="h-2 bg-white/10 rounded-full overflow-hidden">
// //                     <motion.div
// //                       className="h-full bg-[#c9a45c] rounded-full"
// //                       initial={{ width: 0 }}
// //                       whileInView={{ width: '40%' }}
// //                       transition={{ duration: 1.5, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
// //                       viewport={{ once: true }}
// //                     />
// //                   </div>
// //                 </div>
// //               </div>
// //               <div className="mt-8 p-4 bg-[#c9a45c]/5 rounded-xl border border-[#c9a45c]/10">
// //                 <p className="text-[#8d8d8d] text-sm text-center">
// //                   "The beautiful thing about learning is that nobody can take it away from you."
// //                 </p>
// //               </div>
// //             </div>
// //           </Reveal>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }

// // // ============================================
// // // Services Section - Different Design
// // // ============================================
// // function Services() {
// //   const servicesData = [
// //     { 
// //       title: 'Web Development', 
// //       icon: Globe2, 
// //       description: 'Full-stack web applications with modern frameworks',
// //       features: ['React', 'Angular', '.NET Core', 'REST APIs']
// //     },
// //     { 
// //       title: 'Mobile Apps', 
// //       icon: Smartphone, 
// //       description: 'Cross-platform mobile applications with Flutter',
// //       features: ['Flutter', 'Dart', 'Firebase', 'Push Notifications']
// //     },
// //     { 
// //       title: 'AI Solutions', 
// //       icon: BrainCircuit, 
// //       description: 'Intelligent applications powered by machine learning',
// //       features: ['ONNX', 'TensorFlow.js', 'YAMNet', 'AI Integration']
// //     },
// //     { 
// //       title: 'UI/UX Design', 
// //       icon: Palette, 
// //       description: 'Beautiful, responsive interfaces with great user experience',
// //       features: ['Figma', 'Responsive', 'Animations', 'Accessibility']
// //     },
// //     { 
// //       title: 'Database Design', 
// //       icon: Database, 
// //       description: 'Efficient data storage and management solutions',
// //       features: ['SQL Server', 'MongoDB', 'Firebase', 'Optimization']
// //     },
// //     { 
// //       title: 'Cloud Solutions', 
// //       icon: Cloud, 
// //       description: 'Scalable cloud-based applications and deployments',
// //       features: ['Azure', 'AWS', 'DevOps', 'CI/CD']
// //     },
// //   ];

// //   return (
// //     <section id="services" className="w-full py-24 lg:py-32 bg-gradient-to-br from-[#f7f0e3] to-[#e9dbc9] relative overflow-hidden">
// //       <div className="absolute inset-0 opacity-[0.03]">
// //         <div className="absolute top-10 left-10 w-64 h-64 border border-[#082c31]/10 rounded-full" />
// //         <div className="absolute bottom-10 right-10 w-80 h-80 border border-[#082c31]/10 rounded-full" />
// //         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 border border-[#c9a45c]/10 rounded-full" />
// //       </div>

// //       <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// //         <Reveal direction="up" duration={0.7}>
// //           <SectionHeading
// //             number="06"
// //             eyebrow="What I offer"
// //             title="Services I Provide"
// //             center
// //           />
// //           <p className="mt-4 text-[#75645b] max-w-xl mx-auto text-center text-lg">
// //             From concept to deployment, I deliver complete digital solutions
// //             tailored to your needs.
// //           </p>
// //         </Reveal>

// //         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
// //           {servicesData.map((service, index) => (
// //             <Reveal
// //               key={service.title}
// //               delay={index * 0.08}
// //               direction={index % 2 === 0 ? 'left' : 'right'}
// //               duration={0.6}
// //               distance={40}
// //             >
// //               <motion.div
// //                 className="group bg-white p-6 rounded-2xl border border-[#082c31]/5 hover:border-[#c9a45c]/40 hover:shadow-xl transition-all duration-500 hover:-translate-y-2 relative overflow-hidden"
// //               >
// //                 <div className="absolute -right-10 -top-10 w-32 h-32 bg-[#c9a45c]/5 rounded-full group-hover:scale-150 transition-transform duration-500" />
                
// //                 <motion.div
// //                   className="w-14 h-14 rounded-xl bg-[#082c31] flex items-center justify-center mb-4 relative z-10 group-hover:bg-[#c9a45c] transition-colors duration-300"
// //                   whileHover={{ rotate: -10, scale: 1.1 }}
// //                   transition={{ duration: 0.3 }}
// //                 >
// //                   <service.icon size={24} className="text-white group-hover:text-[#082c31] transition-colors duration-300" />
// //                 </motion.div>
                
// //                 <h3 className="font-display text-xl text-[#2b2421] relative z-10">{service.title}</h3>
// //                 <p className="text-[#8d796d] text-sm mt-2 relative z-10">{service.description}</p>
                
// //                 <div className="flex flex-wrap gap-2 mt-4 relative z-10">
// //                   {service.features.map((feature) => (
// //                     <span
// //                       key={feature}
// //                       className="px-3 py-1 bg-[#f7f0e3] rounded-full text-xs font-code text-[#75645b]"
// //                     >
// //                       {feature}
// //                     </span>
// //                   ))}
// //                 </div>

// //                 <motion.div
// //                   className="mt-4 flex items-center gap-2 text-sm font-medium text-[#082c31] opacity-0 group-hover:opacity-100 transition-opacity duration-300 relative z-10"
// //                   whileHover={{ x: 4 }}
// //                 >
// //                   Learn More <ArrowRight size={14} />
// //                 </motion.div>
// //               </motion.div>
// //             </Reveal>
// //           ))}
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }

// // // ============================================
// // // Why Work With Me - New Design (No Cards)
// // // ============================================
// // function WhyWorkWithMe() {
// //   const reasons = [
// //     {
// //       icon: Target,
// //       title: 'Goal-Oriented',
// //       description: 'I focus on delivering solutions that achieve your business goals. Every line of code is written with purpose.',
// //       color: '#082c31',
// //       bg: 'from-[#082c31] to-[#0a3840]',
// //     },
// //     {
// //       icon: Lightbulb,
// //       title: 'Creative Thinker',
// //       description: 'I bring fresh ideas and innovative approaches to every project, finding elegant solutions to complex problems.',
// //       color: '#c9a45c',
// //       bg: 'from-[#c9a45c] to-[#d4b06a]',
// //     },
// //     {
// //       icon: Handshake,
// //       title: 'Reliable Partner',
// //       description: 'I communicate clearly and deliver on time, every time. Your trust is my priority.',
// //       color: '#082c31',
// //       bg: 'from-[#082c31] to-[#0a3840]',
// //     },
// //     {
// //       icon: Rocket,
// //       title: 'Fast Learner',
// //       description: 'I quickly adapt to new technologies and industry trends, staying ahead of the curve.',
// //       color: '#c9a45c',
// //       bg: 'from-[#c9a45c] to-[#d4b06a]',
// //     },
// //     {
// //       icon: Users,
// //       title: 'User-Centric',
// //       description: 'I build solutions with the end-user experience in mind, creating products people love to use.',
// //       color: '#082c31',
// //       bg: 'from-[#082c31] to-[#0a3840]',
// //     },
// //     {
// //       icon: Trophy,
// //       title: 'Quality Driven',
// //       description: 'I write clean, maintainable code and follow best practices, ensuring long-term success.',
// //       color: '#c9a45c',
// //       bg: 'from-[#c9a45c] to-[#d4b06a]',
// //     },
// //   ];

// //   return (
// //     <section id="whyme" className="w-full py-24 lg:py-32 bg-[#f7f0e3] relative overflow-hidden">
// //       <div className="absolute inset-0 bg-gradient-to-br from-[#f7f0e3] to-[#e9dbc9]" />
      
// //       {/* Decorative elements */}
// //       <div className="absolute inset-0 overflow-hidden">
// //         <div className="absolute -top-20 -right-20 w-96 h-96 bg-[#c9a45c]/5 rounded-full blur-3xl" />
// //         <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-[#082c31]/5 rounded-full blur-3xl" />
// //       </div>

// //       <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// //         <Reveal direction="up" duration={0.7}>
// //           <SectionHeading
// //             number="07"
// //             eyebrow="Why choose me"
// //             title="What Makes Me Different"
// //             center
// //           />
// //           <p className="mt-4 text-[#75645b] max-w-xl mx-auto text-center text-lg">
// //             Here's what sets me apart and why I'm the right choice for your next project.
// //           </p>
// //         </Reveal>

// //         {/* Feature List - No Cards, Just Clean List */}
// //         <div className="mt-16 grid md:grid-cols-2 gap-10">
// //           {reasons.map((item, index) => {
// //             const Icon = item.icon;
// //             return (
// //               <Reveal
// //                 key={item.title}
// //                 delay={index * 0.1}
// //                 direction={index % 2 === 0 ? 'left' : 'right'}
// //                 duration={0.6}
// //                 distance={40}
// //               >
// //                 <motion.div
// //                   className="flex items-start gap-6 group"
// //                   whileHover={{ x: 8 }}
// //                   transition={{ duration: 0.3 }}
// //                 >
// //                   <div className="flex-shrink-0">
// //                     <div 
// //                       className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl"
// //                       style={{ 
// //                         background: index % 2 === 0 ? '#082c31' : '#c9a45c',
// //                       }}
// //                     >
// //                       <Icon size={24} className="text-white" />
// //                     </div>
// //                   </div>
// //                   <div>
// //                     <h3 className="font-display text-2xl text-[#2b2421]">{item.title}</h3>
// //                     <p className="text-[#675750] text-base leading-relaxed mt-1">{item.description}</p>
// //                     <div className="mt-2 flex items-center gap-2 text-sm font-medium text-[#082c31]">
// //                       <span className="w-8 h-0.5 bg-[#c9a45c]" />
// //                       <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">Learn more</span>
// //                       <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
// //                     </div>
// //                   </div>
// //                 </motion.div>
// //               </Reveal>
// //             );
// //           })}
// //         </div>

// //         {/* Trust Badges - Simple Stats */}
// //         <Reveal direction="up" duration={0.7} delay={0.3}>
// //           <div className="mt-20 pt-12 border-t border-[#082c31]/10">
// //             <div className="flex flex-wrap justify-center gap-12">
// //               {[
// //                 { value: '5+', label: 'Projects Completed' },
// //                 { value: '100%', label: 'Client Satisfaction' },
// //                 { value: '2+', label: 'Years of Learning' },
// //                 { value: '6', label: 'Tech Stacks Mastered' },
// //               ].map((stat, index) => (
// //                 <motion.div
// //                   key={stat.label}
// //                   className="text-center"
// //                   initial={{ opacity: 0, y: 20 }}
// //                   whileInView={{ opacity: 1, y: 0 }}
// //                   transition={{ duration: 0.6, delay: index * 0.1 }}
// //                   viewport={{ once: true }}
// //                 >
// //                   <div className="font-display text-4xl text-[#082c31]">{stat.value}</div>
// //                   <div className="font-code text-xs text-[#8d796d] uppercase tracking-wider">{stat.label}</div>
// //                 </motion.div>
// //               ))}
// //             </div>
// //           </div>
// //         </Reveal>

// //         {/* Testimonial/Quote */}
// //         <Reveal direction="up" duration={0.7} delay={0.5}>
// //           <div className="mt-16 text-center max-w-3xl mx-auto">
// //             <Quote size={32} className="mx-auto text-[#c9a45c] opacity-50 mb-4" />
// //             <p className="font-display text-2xl text-[#2b2421] italic leading-relaxed">
// //               "I believe in building software that not only works but also delights. 
// //               Every project is an opportunity to create something meaningful."
// //             </p>
// //             <div className="mt-4 flex items-center justify-center gap-3">
// //               <div className="w-10 h-0.5 bg-[#c9a45c]" />
// //               <span className="font-code text-xs text-[#8d796d] uppercase tracking-wider">My Philosophy</span>
// //               <div className="w-10 h-0.5 bg-[#c9a45c]" />
// //             </div>
// //           </div>
// //         </Reveal>
// //       </div>
// //     </section>
// //   );
// // }

// // // ============================================
// // // Contact Section
// // // ============================================
// // function Contact() {
// //   const [sent, setSent] = useState(false);
// //   const submit = (event: FormEvent<HTMLFormElement>) => {
// //     event.preventDefault();
// //     setSent(true);
// //     event.currentTarget.reset();
// //     setTimeout(() => setSent(false), 5000);
// //   };

// //   return (
// //     <section id="contact" className="w-full py-24 lg:py-32 bg-[#082c31] relative overflow-hidden">
// //       <div className="absolute inset-0 bg-gradient-to-b from-[#0a3840] to-[#082c31]" />
      
// //       <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// //         <Reveal direction="up" duration={0.7}>
// //           <SectionHeading
// //             number="08"
// //             eyebrow="Start a conversation"
// //             title="Let's Build Something Great Together."
// //             light
// //             center
// //           />
// //         </Reveal>
        
// //         <div className="grid lg:grid-cols-2 gap-12 mt-12">
// //           <Reveal direction="left" duration={0.7} distance={50}>
// //             <div className="space-y-6">
// //               <div className="flex items-start gap-4 p-6 bg-white/5 rounded-2xl border border-white/5">
// //                 <div className="w-12 h-12 rounded-full bg-[#c9a45c]/10 flex items-center justify-center flex-shrink-0">
// //                   <Heart size={22} className="text-[#c9a45c]" />
// //                 </div>
// //                 <div>
// //                   <p className="text-[#a8978d] text-lg leading-relaxed">
// //                     Have an idea, project or opportunity? I&apos;d love to connect and
// //                     discuss how we can turn it into a digital experience.
// //                   </p>
// //                 </div>
// //               </div>
              
// //               <div className="space-y-3">
// //                 <motion.a
// //                   href="mailto:raima.gull@example.com"
// //                   className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/5 hover:border-[#c9a45c]/30 hover:bg-white/10 transition-all duration-300"
// //                   whileHover={{ x: 6 }}
// //                 >
// //                   <Mail size={20} className="text-[#c9a45c]" />
// //                   <div>
// //                     <div className="text-xs font-code text-[#8d8d8d] tracking-wider uppercase">Email</div>
// //                     <div className="text-white">raima.gull@example.com</div>
// //                   </div>
// //                   <ArrowUpRight size={16} className="ml-auto text-[#8d8d8d]" />
// //                 </motion.a>
// //                 <motion.a
// //                   href="https://www.linkedin.com/"
// //                   target="_blank"
// //                   rel="noreferrer"
// //                   className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/5 hover:border-[#c9a45c]/30 hover:bg-white/10 transition-all duration-300"
// //                   whileHover={{ x: 6 }}
// //                 >
// //                   <Linkedin size={20} className="text-[#c9a45c]" />
// //                   <div>
// //                     <div className="text-xs font-code text-[#8d8d8d] tracking-wider uppercase">LinkedIn</div>
// //                     <div className="text-white">Let's connect professionally</div>
// //                   </div>
// //                   <ExternalLink size={16} className="ml-auto text-[#8d8d8d]" />
// //                 </motion.a>
// //                 <motion.a
// //                   href="https://github.com/"
// //                   target="_blank"
// //                   rel="noreferrer"
// //                   className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/5 hover:border-[#c9a45c]/30 hover:bg-white/10 transition-all duration-300"
// //                   whileHover={{ x: 6 }}
// //                 >
// //                   <Github size={20} className="text-[#c9a45c]" />
// //                   <div>
// //                     <div className="text-xs font-code text-[#8d8d8d] tracking-wider uppercase">GitHub</div>
// //                     <div className="text-white">See what I'm building</div>
// //                   </div>
// //                   <ExternalLink size={16} className="ml-auto text-[#8d8d8d]" />
// //                 </motion.a>
// //               </div>
// //             </div>
// //           </Reveal>
          
// //           <Reveal direction="right" delay={0.15} duration={0.7} distance={50}>
// //             <form onSubmit={submit} className="bg-white/5 backdrop-blur-sm p-6 lg:p-8 rounded-2xl border border-white/5">
// //               <AnimatePresence>
// //                 {sent && (
// //                   <motion.div
// //                     className="flex items-center gap-3 p-4 bg-[#c9a45c]/10 rounded-xl border border-[#c9a45c]/20 mb-6"
// //                     initial={{ opacity: 0, y: -10 }}
// //                     animate={{ opacity: 1, y: 0 }}
// //                     exit={{ opacity: 0, y: -10 }}
// //                   >
// //                     <CheckCircle2 size={20} className="text-[#c9a45c]" />
// //                     <span className="text-[#a8978d] text-sm">Thank you! I'll get back to you soon.</span>
// //                   </motion.div>
// //                 )}
// //               </AnimatePresence>
              
// //               <div className="space-y-4">
// //                 <div className="grid sm:grid-cols-2 gap-4">
// //                   <div>
// //                     <label className="block text-xs font-code text-[#8d8d8d] tracking-wider uppercase mb-2">Name</label>
// //                     <input
// //                       type="text"
// //                       required
// //                       placeholder="Your name"
// //                       className="w-full px-4 py-3 bg-white/5 rounded-xl border border-white/10 text-white placeholder-[#6a6a6a] focus:border-[#c9a45c] focus:outline-none transition-colors"
// //                     />
// //                   </div>
// //                   <div>
// //                     <label className="block text-xs font-code text-[#8d8d8d] tracking-wider uppercase mb-2">Email</label>
// //                     <input
// //                       type="email"
// //                       required
// //                       placeholder="you@example.com"
// //                       className="w-full px-4 py-3 bg-white/5 rounded-xl border border-white/10 text-white placeholder-[#6a6a6a] focus:border-[#c9a45c] focus:outline-none transition-colors"
// //                     />
// //                   </div>
// //                 </div>
// //                 <div>
// //                   <label className="block text-xs font-code text-[#8d8d8d] tracking-wider uppercase mb-2">Subject</label>
// //                   <input
// //                     type="text"
// //                     required
// //                     placeholder="What shall we make?"
// //                     className="w-full px-4 py-3 bg-white/5 rounded-xl border border-white/10 text-white placeholder-[#6a6a6a] focus:border-[#c9a45c] focus:outline-none transition-colors"
// //                   />
// //                 </div>
// //                 <div>
// //                   <label className="block text-xs font-code text-[#8d8d8d] tracking-wider uppercase mb-2">Message</label>
// //                   <textarea
// //                     rows={4}
// //                     required
// //                     placeholder="Tell me a little about the idea..."
// //                     className="w-full px-4 py-3 bg-white/5 rounded-xl border border-white/10 text-white placeholder-[#6a6a6a] focus:border-[#c9a45c] focus:outline-none transition-colors resize-none"
// //                   />
// //                 </div>
// //                 <button
// //                   type="submit"
// //                   className="w-full py-4 bg-[#c9a45c] text-[#082c31] font-medium rounded-xl hover:bg-[#d4b06a] transition-colors flex items-center justify-center gap-2"
// //                 >
// //                   Send Message <Send size={18} />
// //                 </button>
// //               </div>
// //             </form>
// //           </Reveal>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }

// // // ============================================
// // // Footer
// // // ============================================
// // function Footer() {
// //   return (
// //     <footer className="w-full bg-[#1a1a1a] border-t border-white/5 py-12">
// //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// //         <div className="flex flex-col md:flex-row justify-between items-center gap-6">
// //           <div className="flex items-center gap-3">
// //             <div className="w-10 h-10 rounded-xl bg-[#c9a45c]/10 flex items-center justify-center">
// //               <span className="text-[#c9a45c] font-display text-lg font-bold">RG</span>
// //             </div>
// //             <div>
// //               <div className="text-white font-display text-lg">Raima Gull</div>
// //               <div className="font-code text-[0.5rem] text-[#6a6a6a] uppercase tracking-[0.15em]">
// //                 Software Engineering Student &amp; Developer
// //               </div>
// //             </div>
// //           </div>
          
// //           <nav className="flex flex-wrap justify-center gap-4">
// //             {navItems.map(({ label, id }) => (
// //               <a
// //                 key={id}
// //                 href={`#${id}`}
// //                 className="text-sm text-[#8d8d8d] hover:text-[#c9a45c] transition-colors"
// //               >
// //                 {label}
// //               </a>
// //             ))}
// //           </nav>
// //         </div>
        
// //         <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-8 pt-8 border-t border-white/5">
// //           <span className="text-sm text-[#6a6a6a]">© 2026 Raima Gull. All rights reserved.</span>
// //           <SocialLinks footer />
// //         </div>
// //       </div>
// //     </footer>
// //   );
// // }

// // // ============================================
// // // Marquee
// // // ============================================
// // function Marquee() {
// //   const items = [
// //     'Software Development',
// //     'Beautiful Interfaces',
// //     'Practical Solutions',
// //     'Always Learning',
// //     'Clean Code',
// //     'User Experience',
// //   ];

// //   return (
// //     <div className="w-full overflow-hidden py-4 bg-[#082c31] border-y border-white/5">
// //       <motion.div 
// //         className="flex gap-8 whitespace-nowrap"
// //         animate={{ x: ["0%", "-50%"] }}
// //         transition={{ 
// //           duration: 20, 
// //           repeat: Infinity, 
// //           ease: "linear" 
// //         }}
// //       >
// //         {[...Array(2)].flatMap((_, repeat) =>
// //           items.map((item) => (
// //             <span key={`${item}-${repeat}`} className="flex items-center gap-8 font-code text-sm text-white/50 uppercase tracking-wider">
// //               {item}
// //               <span className="text-[#c9a45c]">✦</span>
// //             </span>
// //           ))
// //         )}
// //       </motion.div>
// //     </div>
// //   );
// // }

// // // ============================================
// // // Home Page
// // // ============================================
// // function Home() {
// //   return (
// //     <div className="w-full bg-[#f7f0e3]">
// //       <Navbar />
// //       <main className="w-full">
// //         <Hero />
// //         <Marquee />
// //         <About />
// //         <Skills />
// //         <Projects />
// //         <Education />
// //         <Experience />
// //         <Services />
// //         <WhyWorkWithMe />
// //         <Contact />
// //       </main>
// //       <Footer />
// //     </div>
// //   );
// // }

// // // ============================================
// // // Router & App
// // // ============================================
// // function Router() {
// //   return (
// //     <Switch>
// //       <Route path="/" component={Home} />
// //       <Route component={NotFound} />
// //     </Switch>
// //   );
// // }

// // function App() {
// //   return (
// //     <QueryClientProvider client={queryClient}>
// //       <TooltipProvider>
// //         <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
// //           <ErrorBoundary>
// //             <Router />
// //           </ErrorBoundary>
// //         </WouterRouter>
// //         <Toaster />
// //       </TooltipProvider>
// //     </QueryClientProvider>
// //   );
// // }

// // export default App;



// import React, { 
//     type FormEvent, 
//     type ReactNode, 
//     useEffect, 
//     useState, 
//     useRef 
//   } from 'react';
//   import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion';
//   import {
//     ArrowDown,
//     ArrowUpRight,
//     BookOpen,
//     BrainCircuit,
//     BriefcaseBusiness,
//     CheckCircle2,
//     Database,
//     ExternalLink,
//     Github,
//     Globe2,
//     GraduationCap,
//     Home as HomeIcon,
//     Linkedin,
//     Mail,
//     Menu,
//     MonitorSmartphone,
//     PanelsTopLeft,
//     Search,
//     Send,
//     ServerCog,
//     Smartphone,
//     Sparkles,
//     Terminal,
//     Workflow,
//     X,
//     Zap,
//     Code2,
//     Layers,
//     Shield,
//     Star,
//     Heart,
//     Coffee,
//     Laptop,
//     User,
//     Award,
//     Cpu,
//     Palette,
//     Rocket,
//     Target,
//     Eye,
//     Compass,
//     Feather,
//     Gem,
//     Crown,
//     Sparkle,
//     Trophy,
//     Users,
//     ThumbsUp,
//     Clock,
//     Lightbulb,
//     Handshake,
//     ArrowRight,
//     Check,
//     Cloud,
//     Quote,
//   } from 'lucide-react';
//   import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
//   import { ErrorBoundary } from '@/components/error-boundary';
//   import { Toaster } from '@/components/ui/toaster';
//   import { TooltipProvider } from '@/components/ui/tooltip';
//   import NotFound from '@/pages/not-found';
//   import { Route, Switch, Router as WouterRouter } from 'wouter';
  
//   const queryClient = new QueryClient();
  
//   // ============================================
//   // Data
//   // ============================================
//   const navItems = [
//     { label: 'Home', id: 'home', icon: HomeIcon },
//     { label: 'About', id: 'about', icon: User },
//     { label: 'Projects', id: 'projects', icon: Code2 },
//     { label: 'Contact', id: 'contact', icon: Mail },
//   ];
  
//   const skills = [
//     {
//       title: 'Frontend Development',
//       icon: PanelsTopLeft,
//       items: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'React', 'Angular 21'],
//       color: '#c9a45c',
//     },
//     {
//       title: 'Backend Development',
//       icon: ServerCog,
//       items: ['C#', 'ASP.NET Core Web API', '.NET', 'Entity Framework Core'],
//       color: '#082c31',
//     },
//     {
//       title: 'Database',
//       icon: Database,
//       items: ['SQL Server', 'MongoDB'],
//       color: '#c9a45c',
//     },
//     {
//       title: 'AI & Machine Learning',
//       icon: BrainCircuit,
//       items: ['ONNX', 'YAMNet', 'TensorFlow.js', 'AI API Integration'],
//       color: '#082c31',
//     },
//     {
//       title: 'Mobile Development',
//       icon: Smartphone,
//       items: ['Flutter', 'Dart'],
//       color: '#c9a45c',
//     },
//     {
//       title: 'Tools & Technologies',
//       icon: Workflow,
//       items: ['Git', 'GitHub', 'Swagger', 'JWT', 'REST APIs', 'Firebase'],
//       color: '#082c31',
//     },
//   ];
  
//   const projects = [
//     {
//       index: '01 / 04',
//       name: 'Finova',
//       type: 'Virtual Banking System',
//       description:
//         'A modern virtual banking application focused on secure digital banking functionality with real-time transactions.',
//       tech: [
//         'ASP.NET Core Web API',
//         'C#',
//         'Entity Framework Core',
//         'SQL Server',
//         'JWT',
//         'Angular',
//       ],
//       visual: 'finova',
//       symbol: '₣',
//       code: ['finova / secure-finance', 'transactions', 'accounts', 'identity'],
//       github: 'https://github.com/',
//     },
//     {
//       index: '02 / 04',
//       name: 'Khamoshi Suno',
//       type: 'Sound, translated',
//       description:
//         'An AI-powered accessibility solution designed to help deaf users interact with important sounds and information.',
//       tech: ['.NET MAUI', 'ONNX', 'YAMNet', 'AI', 'ASP.NET Core'],
//       visual: 'khamoshi',
//       symbol: '◌',
//       code: ['khamoshi-suno / listen', 'sound-detection', 'accessibility', 'real-time'],
//       github: 'https://github.com/',
//     },
//     {
//       index: '03 / 04',
//       name: 'Women Security',
//       type: 'Safety, considered',
//       description:
//         'A safety-focused application designed around emergency assistance and security features for women.',
//       tech: ['.NET', 'REST APIs', 'Mobile UX', 'Security'],
//       visual: 'security',
//       symbol: '✧',
//       code: ['women-security / protect', 'emergency-assist', 'trusted-contacts', 'location'],
//       github: 'https://github.com/',
//     },
//     {
//       index: '04 / 04',
//       name: 'CurrenSee',
//       type: 'Currency, simplified',
//       description:
//         'A modern currency conversion application with a clean mobile interface and live exchange rates.',
//       tech: ['Flutter', 'Dart', 'API Integration'],
//       visual: 'currency',
//       symbol: '↗',
//       code: ['current-see / convert', 'live-rates', 'simple-interface', 'mobile-first'],
//       github: 'https://github.com/',
//     },
//   ];
  
//   // ============================================
//   // Animation Components
//   // ============================================
  
//   function Reveal({
//     children,
//     className = '',
//     delay = 0,
//     direction = 'up',
//     duration = 0.7,
//     distance = 50,
//   }: {
//     children: ReactNode;
//     className?: string;
//     delay?: number;
//     direction?: 'up' | 'down' | 'left' | 'right' | 'scale' | 'fade' | 'zoom';
//     duration?: number;
//     distance?: number;
//   }) {
//     const ref = useRef<HTMLDivElement>(null);
//     const isInView = useInView(ref, { once: true, amount: 0.15 });
  
//     const getVariants = () => {
//       const base = { opacity: 0 };
//       switch (direction) {
//         case 'up': return { initial: { ...base, y: distance }, animate: { opacity: 1, y: 0 } };
//         case 'down': return { initial: { ...base, y: -distance }, animate: { opacity: 1, y: 0 } };
//         case 'left': return { initial: { ...base, x: distance }, animate: { opacity: 1, x: 0 } };
//         case 'right': return { initial: { ...base, x: -distance }, animate: { opacity: 1, x: 0 } };
//         case 'scale': return { initial: { ...base, scale: 0.85 }, animate: { opacity: 1, scale: 1 } };
//         case 'zoom': return { initial: { ...base, scale: 0.7 }, animate: { opacity: 1, scale: 1 } };
//         case 'fade':
//         default: return { initial: { ...base }, animate: { opacity: 1 } };
//       }
//     };
  
//     const variants = getVariants();
  
//     return (
//       <motion.div
//         ref={ref}
//         className={className}
//         initial={variants.initial}
//         animate={isInView ? variants.animate : variants.initial}
//         transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
//       >
//         {children}
//       </motion.div>
//     );
//   }
  
//   function StaggerContainer({
//     children,
//     className = '',
//     delay = 0,
//     staggerDelay = 0.08,
//     direction = 'up',
//   }: {
//     children: ReactNode;
//     className?: string;
//     delay?: number;
//     staggerDelay?: number;
//     direction?: 'up' | 'down' | 'left' | 'right' | 'scale' | 'fade';
//   }) {
//     const ref = useRef<HTMLDivElement>(null);
//     const isInView = useInView(ref, { once: true, amount: 0.1 });
  
//     return (
//       <motion.div ref={ref} className={className}>
//         {React.Children.map(children, (child, index) => (
//           <motion.div
//             key={index}
//             initial={{ opacity: 0, y: 30 }}
//             animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
//             transition={{ 
//               duration: 0.5, 
//               delay: delay + index * staggerDelay,
//               ease: [0.22, 1, 0.36, 1]
//             }}
//           >
//             {child}
//           </motion.div>
//         ))}
//       </motion.div>
//     );
//   }
  
//   function SectionHeading({
//     number,
//     eyebrow,
//     title,
//     light = false,
//     center = false,
//   }: {
//     number: string;
//     eyebrow: string;
//     title: string;
//     light?: boolean;
//     center?: boolean;
//   }) {
//     return (
//       <div className={`${light ? 'text-white' : 'text-[#2b2421]'} ${center ? 'text-center' : ''}`}>
//         <div className={`flex items-center gap-3 mb-4 ${center ? 'justify-center' : ''} ${light ? 'text-[#c9a45c]' : 'text-[#082c31]'}`}>
//           <span className="font-code text-sm font-medium tracking-wider">{number}</span>
//           <span className="w-8 h-px bg-current opacity-50" />
//           <span className="font-code text-xs uppercase tracking-[0.2em]">{eyebrow}</span>
//         </div>
//         <h2 className={`font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-[-0.03em] ${light ? 'text-white' : 'text-[#2b2421]'}`}>
//           {title}
//         </h2>
//       </div>
//     );
//   }
  
//   function SocialLinks({ footer = false }: { footer?: boolean }) {
//     return (
//       <div className={footer ? 'flex gap-3' : 'flex gap-2'}>
//         <a
//           className={`${footer ? 'w-9 h-9' : 'w-8 h-8'} rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:bg-[#c9a45c] hover:text-white ${
//             footer ? 'border border-white/20 text-white/60 hover:border-[#c9a45c]' : 'border border-[#082c31]/20 text-[#082c31]'
//           }`}
//           href="https://github.com/"
//           target="_blank"
//           rel="noreferrer"
//           aria-label="GitHub"
//         >
//           <Github size={footer ? 16 : 14} />
//         </a>
//         <a
//           className={`${footer ? 'w-9 h-9' : 'w-8 h-8'} rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:bg-[#c9a45c] hover:text-white ${
//             footer ? 'border border-white/20 text-white/60 hover:border-[#c9a45c]' : 'border border-[#082c31]/20 text-[#082c31]'
//           }`}
//           href="https://www.linkedin.com/"
//           target="_blank"
//           rel="noreferrer"
//           aria-label="LinkedIn"
//         >
//           <Linkedin size={footer ? 16 : 14} />
//         </a>
//         <a
//           className={`${footer ? 'w-9 h-9' : 'w-8 h-8'} rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:bg-[#c9a45c] hover:text-white ${
//             footer ? 'border border-white/20 text-white/60 hover:border-[#c9a45c]' : 'border border-[#082c31]/20 text-[#082c31]'
//           }`}
//           href="mailto:raima.gull@example.com"
//           aria-label="Email"
//         >
//           <Mail size={footer ? 16 : 14} />
//         </a>
//       </div>
//     );
//   }
  
//   // ============================================
//   // Navbar - With Icons
//   // ============================================
//   function Navbar() {
//     const [open, setOpen] = useState(false);
//     const [active, setActive] = useState('home');
//     const [scrolled, setScrolled] = useState(false);
  
//     useEffect(() => {
//       const onScroll = () => {
//         setScrolled(window.scrollY > 50);
//         const current = navItems
//           .map(({ id }) => document.getElementById(id))
//           .filter(Boolean)
//           .reverse()
//           .find((node) => (node as HTMLElement)?.getBoundingClientRect().top <= 120);
//         if (current) setActive(current.id);
//       };
//       window.addEventListener('scroll', onScroll, { passive: true });
//       onScroll();
//       return () => window.removeEventListener('scroll', onScroll);
//     }, []);
  
//     const jump = (id: string) => {
//       document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
//       setOpen(false);
//     };
  
//     return (
//       <motion.header
//         initial={{ y: -100, opacity: 0 }}
//         animate={{ y: 0, opacity: 1 }}
//         transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
//         className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-4 pt-3 sm:pt-4"
//       >
//         <div className="max-w-5xl mx-auto">
//           <div className={`rounded-2xl transition-all duration-500 shadow-2xl ${
//             scrolled 
//               ? 'bg-white/95 backdrop-blur-xl shadow-[0_20px_60px_rgba(8,44,49,0.15)] border border-[#082c31]/5' 
//               : 'bg-white/80 backdrop-blur-md shadow-[0_10px_40px_rgba(8,44,49,0.1)] border border-[#082c31]/5'
//           }`}>
//             <div className="px-3 sm:px-5 lg:px-6">
//               <div className="flex items-center justify-between h-14 sm:h-16 lg:h-[70px]">
//                 {/* Logo */}
//                 <button
//                   onClick={() => jump('home')}
//                   className="flex items-center gap-2 sm:gap-3 group flex-shrink-0"
//                 >
//                   <div className="w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 rounded-xl bg-[#082c31] flex items-center justify-center shadow-lg shadow-[#082c31]/20 group-hover:scale-105 transition-transform">
//                     <span className="text-white font-display text-xs sm:text-sm font-bold">RG</span>
//                   </div>
//                   <div className="hidden xs:block">
//                     <span className="block font-display text-sm sm:text-base lg:text-lg tracking-[-0.03em] text-[#082c31] leading-none">
//                       Raima Gull
//                     </span>
//                     <span className="font-code text-[0.4rem] sm:text-[0.45rem] lg:text-[0.5rem] tracking-[0.15em] text-[#8d796d] uppercase">
//                       Software Engineering Student
//                     </span>
//                   </div>
//                 </button>
  
//                 {/* Desktop Nav - With Icons */}
//                 <nav className="hidden md:flex items-center gap-0.5 lg:gap-1">
//                   {navItems.map(({ label, id, icon: Icon }) => (
//                     <button
//                       key={id}
//                       onClick={() => jump(id)}
//                       className={`flex items-center gap-1.5 px-2.5 lg:px-3.5 py-1.5 rounded-full text-[0.6rem] lg:text-xs xl:text-sm font-medium whitespace-nowrap transition-all duration-300 ${
//                         active === id
//                           ? 'bg-[#082c31] text-white shadow-lg shadow-[#082c31]/20'
//                           : 'text-[#594943] hover:bg-[#082c31]/5 hover:text-[#082c31]'
//                       }`}
//                     >
//                       <Icon size={14} className={active === id ? 'text-white' : 'text-[#c9a45c]'} />
//                       {label}
//                     </button>
//                   ))}
//                 </nav>
  
//                 {/* Mobile Menu Button */}
//                 <button
//                   className="md:hidden w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center border border-[#082c31]/20 text-[#082c31] hover:bg-[#082c31] hover:text-white transition-all flex-shrink-0"
//                   onClick={() => setOpen(!open)}
//                 >
//                   {open ? <X size={18} /> : <Menu size={18} />}
//                 </button>
//               </div>
  
//               {/* Mobile Menu - With Icons */}
//               <AnimatePresence>
//                 {open && (
//                   <motion.div
//                     initial={{ opacity: 0, height: 0 }}
//                     animate={{ opacity: 1, height: 'auto' }}
//                     exit={{ opacity: 0, height: 0 }}
//                     transition={{ duration: 0.3 }}
//                     className="md:hidden overflow-hidden border-t border-[#082c31]/10"
//                   >
//                     <div className="py-2 space-y-0.5">
//                       {navItems.map(({ label, id, icon: Icon }, index) => (
//                         <button
//                           key={id}
//                           onClick={() => jump(id)}
//                           className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${
//                             active === id
//                               ? 'bg-[#082c31] text-white'
//                               : 'hover:bg-[#082c31]/5 text-[#2b2421]'
//                           }`}
//                         >
//                           <Icon size={18} className={active === id ? 'text-[#c9a45c]' : 'text-[#c9a45c]'} />
//                           <span className="font-medium text-sm flex-1 text-left">{label}</span>
//                           <span className={`font-code text-xs ${active === id ? 'text-[#c9a45c]' : 'text-[#c9a45c]'}`}>
//                             0{index + 1}
//                           </span>
//                         </button>
//                       ))}
//                     </div>
//                   </motion.div>
//                 )}
//               </AnimatePresence>
//             </div>
//           </div>
//         </div>
//       </motion.header>
//     );
//   }
//   // ============================================
// // Hero Section - Enhanced with Square Elements on Both Sides
// // ============================================
// function Hero() {
//     const containerRef = useRef<HTMLDivElement>(null);
//     const { scrollYProgress } = useScroll({
//       target: containerRef,
//       offset: ["start start", "end start"]
//     });
    
//     const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.98]);
  
//     // Square configurations for left and right sides
//     const leftSquares = [
//       { size: 'w-20 h-20', top: '12%', left: '2%', delay: 0, duration: 8, rotate: 45, color: 'border-[#c9a45c]/20', bg: 'bg-[#c9a45c]/5' },
//       { size: 'w-12 h-12', top: '30%', left: '6%', delay: 1.5, duration: 10, rotate: 0, color: 'border-[#082c31]/15', bg: 'bg-[#c9a45c]/5' },
//       { size: 'w-16 h-16', top: '55%', left: '1%', delay: 0.8, duration: 7, rotate: 30, color: 'border-[#c9a45c]/15', bg: 'bg-[#082c31]/5' },
//       { size: 'w-8 h-8', top: '70%', left: '8%', delay: 2, duration: 6, rotate: 0, color: 'border-[#082c31]/20', bg: 'bg-[#c9a45c]/5' },
//     ];
  
//     const rightSquares = [
//       { size: 'w-16 h-16', top: '8%', right: '2%', delay: 0.3, duration: 9, rotate: 30, color: 'border-[#082c31]/15', bg: 'bg-[#082c31]/5' },
//       { size: 'w-12 h-12', top: '65%', right: '6%', delay: 2.2, duration: 8, rotate: 60, color: 'border-[#082c31]/20', bg: 'bg-[#082c31]/5' },
//       { size: 'w-18 h-18', top: '80%', right: '3%', delay: 1.5, duration: 11, rotate: 0, color: 'border-[#c9a45c]/10', bg: 'bg-[#c9a45c]/5' },
//       { size: 'w-8 h-8', top: '15%', right: '12%', delay: 0.9, duration: 6, rotate: 20, color: 'border-[#c9a45c]/25', bg: 'bg-[#c9a45c]/5' },
//       { size: 'w-14 h-14', top: '55%', right: '10%', delay: 2.8, duration: 13, rotate: 45, color: 'border-[#082c31]/10', bg: 'bg-[#082c31]/5' },
//       { size: 'w-6 h-6', top: '35%', right: '15%', delay: 1.2, duration: 5, rotate: 0, color: 'border-[#c9a45c]/30', bg: 'bg-[#c9a45c]/5' },
//     ];
  
//     // Small accent dots
//     const accentDots = [
//       { top: '5%', left: '15%', delay: 0 },
//       { top: '20%', right: '20%', delay: 0.8 },
//       { top: '50%', left: '15%', delay: 1.6 },
//       { top: '70%', right: '18%', delay: 2.4 },
//       { top: '90%', left: '20%', delay: 0.4 },
//       { top: '40%', right: '25%', delay: 1.2 },
//     ];
  
//     return (
//       <motion.section
//         ref={containerRef}
//         id="home"
//         className="relative min-h-screen w-full overflow-hidden pt-16 sm:pt-20 lg:pt-24"
//         style={{ scale: heroScale }}
//       >
//         {/* Background */}
//         <div className="absolute inset-0 bg-gradient-to-br from-[#f7f0e3] via-[#f0e8d8] to-[#e9dbc9]" />
        
//         {/* Animated Background Elements */}
//         <div className="absolute inset-0 overflow-hidden">
//           {/* Large blur circles */}
//           <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#c9a45c]/10 rounded-full blur-3xl animate-pulse" />
//           <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#082c31]/5 rounded-full blur-3xl animate-pulse delay-1000" />
//           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#c9a45c]/5 rounded-full blur-3xl" />
          
//           {/* Left Side Squares */}
//           {leftSquares.map((square, index) => (
//             <motion.div
//               key={`left-${index}`}
//               className={`absolute ${square.size} border-2 ${square.color} ${square.bg} rounded-lg`}
//               style={{
//                 top: square.top,
//                 left: square.left,
//               }}
//               animate={{
//                 y: [0, -20, 0],
//                 rotate: [square.rotate, square.rotate + 10, square.rotate],
//                 scale: [1, 1.05, 1],
//               }}
//               transition={{
//                 duration: square.duration,
//                 repeat: Infinity,
//                 ease: "easeInOut",
//                 delay: square.delay,
//               }}
//             />
//           ))}
  
//           {/* Right Side Squares */}
//           {rightSquares.map((square, index) => (
//             <motion.div
//               key={`right-${index}`}
//               className={`absolute ${square.size} border-2 ${square.color} ${square.bg} rounded-lg`}
//               style={{
//                 top: square.top,
//                 right: square.right,
//               }}
//               animate={{
//                 y: [0, 20, 0],
//                 rotate: [square.rotate, square.rotate - 10, square.rotate],
//                 scale: [1, 1.08, 1],
//               }}
//               transition={{
//                 duration: square.duration,
//                 repeat: Infinity,
//                 ease: "easeInOut",
//                 delay: square.delay,
//               }}
//             />
//           ))}
  
//           {/* Small accent dots */}
//           {accentDots.map((dot, index) => (
//             <motion.div
//               key={`dot-${index}`}
//               className={`absolute w-2 h-2 bg-[#c9a45c]/30 rounded-full`}
//               style={{
//                 top: dot.top,
//                 left: dot.left,
//                 right: dot.right,
//               }}
//               animate={{
//                 scale: [1, 1.8, 1],
//                 opacity: [0.3, 0.8, 0.3],
//               }}
//               transition={{
//                 duration: 3 + Math.random() * 2,
//                 repeat: Infinity,
//                 ease: "easeInOut",
//                 delay: dot.delay,
//               }}
//             />
//           ))}
  
//           {/* Decorative text */}
//           <div className="absolute right-0 bottom-0 opacity-[0.03] text-[#082c31] font-display text-[15rem] leading-none font-bold select-none pointer-events-none">
//             RG
//           </div>
//         </div>
  
//         <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 min-h-screen flex items-center">
//           <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 lg:gap-20 items-center py-16 lg:py-0">
//             {/* Left Content */}
//             <div>
//               <motion.div
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: 0.2, duration: 0.6 }}
//                 className="inline-flex items-center gap-3 bg-white/60 backdrop-blur-sm border border-[#c9a45c]/30 rounded-full px-4 py-2 shadow-lg"
//               >
//                 <span className="w-2 h-2 bg-[#c9a45c] rounded-full animate-pulse" />
//                 <span className="font-code text-[0.6rem] tracking-[0.15em] text-[#082c31] uppercase">
//                   Available for opportunities
//                 </span>
//               </motion.div>
  
//               <motion.h1
//                 initial={{ opacity: 0, y: 30 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: 0.4, duration: 0.8 }}
//                 className="font-display text-4xl sm:text-5xl lg:text-7xl xl:text-8xl leading-[1.05] tracking-[-0.04em] mt-6 text-[#2b2421]"
//               >
//                 Building{' '}
//                 <span className="text-[#082c31] relative">
//                   Digital
//                   <svg className="absolute -bottom-2 left-0 w-full" height="4" viewBox="0 0 200 4">
//                     <path d="M0 3 L200 3" stroke="#c9a45c" strokeWidth="3" strokeLinecap="round" />
//                   </svg>
//                 </span>
//                 <br />
//                 Experiences
//                 <br />
//                 <span className="text-[#082c31]">with Code</span> &amp; Creativity
//               </motion.h1>
  
//               <motion.p
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: 0.6, duration: 0.7 }}
//                 className="mt-6 text-lg text-[#6a5a53] max-w-lg leading-relaxed"
//               >
//                 Hi, I&apos;m Raima Gull, a Software Engineering student passionate
//                 about building modern web applications, intelligent software
//                 solutions and beautiful digital experiences.
//               </motion.p>
  
//               <motion.div
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: 0.8, duration: 0.6 }}
//                 className="mt-8 flex flex-wrap gap-4"
//               >
//                 <button
//                   onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
//                   className="px-6 sm:px-8 py-3 sm:py-4 bg-[#082c31] text-white rounded-full font-medium shadow-lg shadow-[#082c31]/20 hover:shadow-[#082c31]/40 hover:scale-105 transition-all duration-300 flex items-center gap-2 text-sm sm:text-base"
//                 >
//                   View My Work <ArrowUpRight size={16} />
//                 </button>
//                 <button
//                   onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
//                   className="px-6 sm:px-8 py-3 sm:py-4 border-2 border-[#082c31]/30 text-[#082c31] rounded-full font-medium hover:bg-[#082c31] hover:text-white hover:border-[#082c31] transition-all duration-300 flex items-center gap-2 text-sm sm:text-base"
//                 >
//                   Let's Connect <ArrowUpRight size={16} />
//                 </button>
//               </motion.div>
  
//               <motion.div
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 transition={{ delay: 1, duration: 0.6 }}
//                 className="mt-8 flex items-center gap-4"
//               >
//                 <span className="font-code text-[0.55rem] uppercase tracking-[0.15em] text-[#957f72]">
//                   Find me here
//                 </span>
//                 <SocialLinks />
//               </motion.div>
  
//               <motion.div
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 transition={{ delay: 1.2, duration: 0.6 }}
//                 className="mt-10 flex gap-8"
//               >
//                 {[
//                   { number: '5+', label: 'Projects' },
//                   { number: '6', label: 'Tech Stacks' },
//                   { number: '100%', label: 'Commitment' },
//                 ].map((stat) => (
//                   <div key={stat.label}>
//                     <div className="font-display text-2xl text-[#082c31]">{stat.number}</div>
//                     <div className="font-code text-[0.55rem] text-[#8d796d] uppercase tracking-wider">{stat.label}</div>
//                   </div>
//                 ))}
//               </motion.div>
//             </div>
  
//             {/* Right Content - Code Window */}
//             <motion.div
//               initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
//               animate={{ opacity: 1, scale: 1, rotate: 0 }}
//               transition={{ delay: 0.5, duration: 0.9, ease: [0.34, 1.56, 0.64, 1] }}
//               className="relative"
//             >
//               <div className="relative">
//                 <div className="absolute -inset-4 bg-[#c9a45c]/10 rounded-3xl blur-2xl" />
                
//                 <div className="relative bg-[#1a1a1a] rounded-2xl shadow-2xl border border-white/5 overflow-hidden">
//                   <div className="flex items-center justify-between px-5 py-3 bg-[#2a2a2a] border-b border-white/5">
//                     <div className="flex gap-2">
//                       <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
//                       <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
//                       <div className="w-3 h-3 rounded-full bg-[#28c840]" />
//                     </div>
//                     <span className="font-code text-[0.55rem] text-[#6a7a7a]">developer.tsx</span>
//                     <Terminal size={14} className="text-[#6a7a7a]" />
//                   </div>
  
//                   <div className="p-6 font-code text-sm leading-[2.2]">
//                     <div><span className="text-[#ff7b89]">const</span> <span className="text-[#c9a45c]">developer</span> <span className="text-[#ff7b89]">=</span> <span className="text-white">{`{`}</span></div>
//                     <div className="pl-4"><span className="text-[#ff7b89]">name</span>: <span className="text-[#a8d5a2]">"Raima Gull"</span>,</div>
//                     <div className="pl-4"><span className="text-[#ff7b89]">role</span>: <span className="text-[#a8d5a2]">"Software Engineer"</span>,</div>
//                     <div className="pl-4"><span className="text-[#ff7b89]">passion</span>: <span className="text-[#a8d5a2]">"Building Digital Experiences"</span>,</div>
//                     <div className="pl-4"><span className="text-[#ff7b89]">skills</span>: <span className="text-white">[</span></div>
//                     <div className="pl-8"><span className="text-[#a8d5a2]">"React"</span>, <span className="text-[#a8d5a2]">".NET"</span>, <span className="text-[#a8d5a2]">"Angular"</span>,</div>
//                     <div className="pl-8"><span className="text-[#a8d5a2]">"SQL"</span>, <span className="text-[#a8d5a2]">"AI"</span>, <span className="text-[#a8d5a2]">"Flutter"</span></div>
//                     <div className="pl-4"><span className="text-white">]</span>,</div>
//                     <div className="pl-4"><span className="text-[#ff7b89]">approach</span>: <span className="text-[#a8d5a2]">"Thoughtful by design"</span></div>
//                     <div><span className="text-white">{`}`}</span><span className="text-white">;</span></div>
//                     <div className="mt-3 text-[#6a7a7a]">// turning practical ideas into polished software</div>
//                   </div>
  
//                   <motion.div
//                     className="absolute bottom-6 right-6 w-2 h-4 bg-[#c9a45c]"
//                     animate={{ opacity: [0, 1, 0] }}
//                     transition={{ duration: 1, repeat: Infinity }}
//                   />
//                 </div>
  
//                 {/* Floating Icons */}
//                 <motion.div
//                   className="absolute -top-6 -right-6 w-14 h-14 bg-white rounded-xl shadow-xl flex items-center justify-center border border-[#c9a45c]/20"
//                   animate={{ y: [0, -12, 0], rotate: [0, 8, 0] }}
//                   transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
//                 >
//                   <Code2 size={24} className="text-[#082c31]" />
//                 </motion.div>
//                 <motion.div
//                   className="absolute -bottom-4 -left-6 w-12 h-12 bg-white rounded-xl shadow-xl flex items-center justify-center border border-[#c9a45c]/20"
//                   animate={{ y: [0, 12, 0], rotate: [0, -8, 0] }}
//                   transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
//                 >
//                   <Cpu size={20} className="text-[#082c31]" />
//                 </motion.div>
//                 <motion.div
//                   className="absolute top-1/2 -right-8 w-12 h-12 bg-white rounded-xl shadow-xl flex items-center justify-center border border-[#c9a45c]/20"
//                   animate={{ y: [0, -10, 0], rotate: [0, 12, 0] }}
//                   transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
//                 >
//                   <Database size={20} className="text-[#082c31]" />
//                 </motion.div>
//               </div>
//             </motion.div>
//           </div>
//         </div>
  
//         {/* Scroll Indicator */}
//         <motion.div
//           className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#8d796d]"
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 1.8, duration: 0.8 }}
//         >
//           <div className="w-6 h-10 border-2 border-[#8d796d]/30 rounded-full flex justify-center">
//             <motion.div
//               className="w-1 h-3 bg-[#c9a45c] rounded-full mt-2"
//               animate={{ y: [0, 12, 0] }}
//               transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
//             />
//           </div>
//           <span className="font-code text-[0.5rem] tracking-[0.15em] uppercase">Scroll</span>
//         </motion.div>
//       </motion.section>
//     );
//   }
//   // ============================================
//   // About Section
//   // ============================================
//   function About() {
//     return (
//       <section id="about" className="w-full py-24 lg:py-32 bg-[#f7f0e3]">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="grid lg:grid-cols-5 gap-12 lg:gap-20">
//             <div className="lg:col-span-3">
//               <Reveal direction="left" duration={0.8} distance={60}>
//                 <SectionHeading
//                   number="01"
//                   eyebrow="A little about me"
//                   title="A Developer Who Loves Turning Ideas Into Reality."
//                 />
//                 <div className="mt-8 space-y-4 text-[#675750] text-lg leading-relaxed max-w-2xl">
//                   <p>
//                     I&apos;m currently pursuing a{' '}
//                     <strong className="text-[#082c31] font-semibold">
//                       Higher Diploma in Software Engineering from Aptech
//                     </strong>
//                     , after completing my Intermediate education. I enjoy moving between
//                     the logic of a system and the feeling of an interface.
//                   </p>
//                   <p>
//                     My curiosity lives across software development, web development,
//                     AI-powered applications and modern UI development. I care about
//                     understanding the why, solving the hard parts, and building
//                     practical software solutions that people can actually use.
//                   </p>
//                 </div>
//                 <div className="mt-8 flex items-start gap-4 p-6 bg-white/60 rounded-2xl border border-[#c9a45c]/20">
//                   <div className="w-12 h-12 rounded-full bg-[#082c31] flex items-center justify-center flex-shrink-0">
//                     <User size={20} className="text-[#c9a45c]" />
//                   </div>
//                   <div>
//                     <p className="font-medium text-[#082c31]">A thoughtful engineer in progress.</p>
//                     <p className="text-[#8d796d] text-sm">Always learning. Always building.</p>
//                   </div>
//                 </div>
//               </Reveal>
//             </div>
//             <div className="lg:col-span-2">
//               <Reveal direction="right" delay={0.15} duration={0.8} distance={60}>
//                 <div className="grid gap-3">
//                   {[
//                     { label: 'Higher Diploma', desc: 'Software Engineering', sub: 'Aptech · In progress' },
//                     { label: 'Completed', desc: 'Intermediate', sub: 'A foundation for what comes next' },
//                     { label: 'Practical Projects', desc: 'Multiple', sub: 'From secure banking to accessible AI' },
//                   ].map((item, index) => (
//                     <motion.div
//                       key={item.label}
//                       className="bg-white p-6 rounded-2xl border border-[#082c31]/5 hover:border-[#c9a45c]/30 hover:shadow-lg transition-all duration-300"
//                       whileHover={{ y: -4 }}
//                     >
//                       <div className="font-display text-2xl text-[#082c31]">{item.label}</div>
//                       <div className="font-medium text-[#2b2421]">{item.desc}</div>
//                       <div className="text-sm text-[#8d796d]">{item.sub}</div>
//                     </motion.div>
//                   ))}
//                 </div>
//               </Reveal>
//             </div>
//           </div>
//         </div>
//       </section>
//     );
//   }
  
//   // ============================================
//   // Skills Section
//   // ============================================
//   function Skills() {
//     return (
//       <section id="skills" className="w-full py-24 lg:py-32 bg-gradient-to-br from-white to-[#f7f0e3] relative overflow-hidden">
//         <div className="absolute inset-0 opacity-[0.02]">
//           <svg className="w-full h-full">
//             <pattern id="dots-skills" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
//               <circle cx="20" cy="20" r="1.5" fill="#082c31" />
//             </pattern>
//             <rect width="100%" height="100%" fill="url(#dots-skills)" />
//           </svg>
//         </div>
  
//         <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <Reveal direction="up" duration={0.7}>
//             <SectionHeading
//               number="02"
//               eyebrow="The toolkit"
//               title="Technology with a reason."
//               center
//             />
//             <p className="mt-4 text-[#75645b] max-w-xl mx-auto text-center text-lg">
//               A growing, practical toolkit for turning a rough idea into a
//               considered product — from the interface all the way to the data layer.
//             </p>
//           </Reveal>
//           <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-12" staggerDelay={0.06} direction="up">
//             {skills.map(({ title, icon: Icon, items, color }) => (
//               <motion.div
//                 key={title}
//                 className="group bg-white p-6 rounded-2xl border border-[#082c31]/5 hover:border-[#c9a45c]/30 hover:shadow-xl transition-all duration-500 hover:-translate-y-2"
//               >
//                 <motion.span
//                   className="inline-flex p-3 rounded-xl bg-[#f7f0e3] shadow-sm mb-4"
//                   whileHover={{ rotate: -10, scale: 1.1 }}
//                   transition={{ duration: 0.3 }}
//                   style={{ color }}
//                 >
//                   <Icon size={22} strokeWidth={1.7} />
//                 </motion.span>
//                 <h3 className="font-display text-xl text-[#2b2421] mb-3">{title}</h3>
//                 <div className="flex flex-wrap gap-2">
//                   {items.map((item) => (
//                     <span
//                       key={item}
//                       className="px-3 py-1 bg-[#f7f0e3]/80 rounded-full text-xs font-code text-[#75645b] border border-[#082c31]/5"
//                     >
//                       {item}
//                     </span>
//                   ))}
//                 </div>
//               </motion.div>
//             ))}
//           </StaggerContainer>
//         </div>
//       </section>
//     );
//   }
  
//   // ============================================
//   // Projects Section
//   // ============================================
//   function Projects() {
//     return (
//       <section id="projects" className="w-full py-24 lg:py-32 bg-[#082c31] relative overflow-hidden">
//         <div className="absolute inset-0 bg-gradient-to-b from-[#0a3840] to-[#082c31]" />
        
//         <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <Reveal direction="up" duration={0.7}>
//             <SectionHeading
//               number="03"
//               eyebrow="Selected work"
//               title="Things I've Built"
//               light
//               center
//             />
//             <p className="mt-4 text-[#a8978d] max-w-xl mx-auto text-center text-lg">
//               Projects that sit where useful software, curious thinking and a
//               little visual care meet.
//             </p>
//           </Reveal>
//           <div className="grid gap-8 mt-12">
//             {projects.map((project, index) => (
//               <Reveal
//                 key={project.name}
//                 delay={index * 0.1}
//                 direction={index % 2 === 0 ? 'left' : 'right'}
//                 duration={0.7}
//                 distance={50}
//               >
//                 <motion.div
//                   className="grid md:grid-cols-5 gap-0 bg-[#0a3840] rounded-2xl overflow-hidden border border-white/5 hover:border-[#c9a45c]/20 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
//                   whileHover={{ y: -8 }}
//                 >
//                   <div className={`md:col-span-2 relative min-h-[240px] bg-gradient-to-br ${project.visual === 'finova' ? 'from-[#1a4a52] to-[#0a3840]' : project.visual === 'khamoshi' ? 'from-[#2a5a62] to-[#0a3840]' : project.visual === 'security' ? 'from-[#1a3a42] to-[#0a3840]' : 'from-[#2a4a52] to-[#0a3840]'}`}>
//                     <div className="absolute inset-0 flex items-center justify-center">
//                       <span className="text-7xl font-display text-[#c9a45c]/20">{project.symbol}</span>
//                     </div>
//                     <div className="absolute inset-0 flex items-center justify-center p-8">
//                       <div className="font-code text-sm text-white/70 space-y-1">
//                         {project.code.map((line) => (
//                           <div key={line}>
//                             <span className="text-[#c9a45c]">›</span> {line}
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                   </div>
//                   <div className="md:col-span-3 p-8 lg:p-10 bg-white/5">
//                     <span className="font-code text-xs text-[#c9a45c] tracking-wider">{project.index}</span>
//                     <h3 className="font-display text-2xl lg:text-3xl text-white mt-2">
//                       {project.name}
//                       <span className="ml-3 font-code text-xs uppercase tracking-[0.1em] text-[#c9a45c]">
//                         {project.type}
//                       </span>
//                     </h3>
//                     <p className="text-[#a8978d] mt-3 leading-relaxed">{project.description}</p>
//                     <div className="flex flex-wrap gap-2 mt-4">
//                       {project.tech.map((item) => (
//                         <span
//                           key={item}
//                           className="px-3 py-1 bg-white/5 rounded-full text-xs font-code text-[#a8978d] border border-white/5"
//                         >
//                           {item}
//                         </span>
//                       ))}
//                     </div>
//                     <div className="flex gap-4 mt-6">
//                       <motion.a
//                         href={project.github}
//                         target="_blank"
//                         rel="noreferrer"
//                         className="text-sm text-white/70 hover:text-[#c9a45c] transition-colors flex items-center gap-2"
//                         whileHover={{ x: 4 }}
//                       >
//                         <Github size={16} /> GitHub
//                       </motion.a>
//                       <motion.a
//                         href="#contact"
//                         className="text-sm text-white/70 hover:text-[#c9a45c] transition-colors flex items-center gap-2"
//                         whileHover={{ x: 4 }}
//                       >
//                         Discuss a similar idea <ArrowUpRight size={14} />
//                       </motion.a>
//                     </div>
//                   </div>
//                 </motion.div>
//               </Reveal>
//             ))}
//           </div>
//         </div>
//       </section>
//     );
//   }
  
//   // ============================================
//   // Education Section
//   // ============================================
//   function Education() {
//     return (
//       <section id="education" className="w-full py-24 lg:py-32 bg-gradient-to-br from-[#f0e8d8] to-[#e9dbc9]">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <Reveal direction="up" duration={0.7}>
//             <SectionHeading
//               number="04"
//               eyebrow="The foundation"
//               title="Learning by making."
//               center
//             />
//           </Reveal>
//           <div className="grid md:grid-cols-2 gap-6 mt-12">
//             <Reveal direction="left" duration={0.7} distance={50}>
//               <motion.div
//                 className="bg-white/80 backdrop-blur-sm p-8 lg:p-10 rounded-2xl border border-[#c9a45c]/20 hover:shadow-xl transition-all duration-300"
//                 whileHover={{ y: -6 }}
//               >
//                 <div className="flex items-center gap-3 mb-4">
//                   <GraduationCap size={28} className="text-[#082c31]" />
//                   <h3 className="font-display text-2xl text-[#2b2421]">Higher Diploma</h3>
//                 </div>
//                 <p className="text-[#082c31] font-medium">Software Engineering</p>
//                 <p className="text-[#8d796d] text-sm">Aptech</p>
//                 <ul className="mt-6 space-y-2">
//                   {[
//                     'Software Development',
//                     'Web Development',
//                     'Programming',
//                     'Database Development',
//                     'Application Development',
//                   ].map((item) => (
//                     <li key={item} className="flex items-center gap-2 text-[#675750] text-sm">
//                       <span className="w-1.5 h-1.5 bg-[#c9a45c] rounded-full" />
//                       {item}
//                     </li>
//                   ))}
//                 </ul>
//               </motion.div>
//             </Reveal>
//             <Reveal direction="right" delay={0.15} duration={0.7} distance={50}>
//               <motion.div
//                 className="bg-white/80 backdrop-blur-sm p-8 lg:p-10 rounded-2xl border border-[#c9a45c]/20 hover:shadow-xl transition-all duration-300"
//                 whileHover={{ y: -6 }}
//               >
//                 <div className="flex items-center gap-3 mb-4">
//                   <BookOpen size={28} className="text-[#082c31]" />
//                   <h3 className="font-display text-2xl text-[#2b2421]">Intermediate</h3>
//                 </div>
//                 <p className="text-[#082c31] font-medium">Completed</p>
//                 <p className="text-[#8d796d] text-sm">A foundation for curiosity</p>
//                 <div className="mt-8 p-4 bg-[#082c31]/5 rounded-xl">
//                   <p className="font-code text-xs uppercase tracking-[0.15em] text-[#082c31]/60 text-center">
//                     "The best way to predict the future is to create it."
//                   </p>
//                 </div>
//               </motion.div>
//             </Reveal>
//           </div>
//         </div>
//       </section>
//     );
//   }
  
//   // ============================================
//   // Experience Section
//   // ============================================
//   function Experience() {
//     return (
//       <section id="experience" className="w-full py-24 lg:py-32 bg-[#1a1a1a] relative overflow-hidden">
//         <div className="absolute inset-0 bg-gradient-to-b from-[#2a2a2a] to-[#1a1a1a]" />
        
//         <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <Reveal direction="up" duration={0.7}>
//             <SectionHeading
//               number="05"
//               eyebrow="The journey"
//               title="My Journey"
//               light
//               center
//             />
//             <p className="mt-4 text-[#8d8d8d] max-w-xl mx-auto text-center text-lg">
//               Every project is a new reason to learn a little deeper and make
//               something a little better.
//             </p>
//           </Reveal>
          
//           <div className="grid lg:grid-cols-2 gap-12 mt-12">
//             <div className="space-y-8">
//               {[
//                 { year: 'PRESENT', title: 'Software Engineering Education', desc: 'Higher Diploma in Software Engineering — Aptech', icon: GraduationCap },
//                 { year: 'COMPLETED', title: 'Intermediate Education', desc: 'Intermediate — Completed', icon: Award },
//                 { year: 'ONGOING', title: 'Development Journey', desc: 'Learning and building projects using modern technologies.', icon: Coffee },
//               ].map((item, index) => {
//                 const Icon = item.icon;
//                 return (
//                   <Reveal
//                     key={item.title}
//                     delay={index * 0.15}
//                     direction="right"
//                     duration={0.6}
//                     distance={40}
//                   >
//                     <motion.div
//                       className="flex items-start gap-4 p-6 bg-white/5 rounded-2xl border border-white/5 hover:border-[#c9a45c]/20 transition-all duration-300"
//                       whileHover={{ x: 6 }}
//                     >
//                       <div className="w-12 h-12 rounded-full bg-[#c9a45c]/10 flex items-center justify-center flex-shrink-0">
//                         <Icon size={20} className="text-[#c9a45c]" />
//                       </div>
//                       <div>
//                         <span className="font-code text-xs text-[#c9a45c] tracking-wider">{item.year}</span>
//                         <h3 className="text-white font-display text-xl mt-1">{item.title}</h3>
//                         <p className="text-[#8d8d8d] text-sm">{item.desc}</p>
//                       </div>
//                     </motion.div>
//                   </Reveal>
//                 );
//               })}
//             </div>
            
//             <Reveal direction="left" duration={0.7} distance={50}>
//               <div className="bg-white/5 rounded-2xl p-8 border border-white/5">
//                 <h3 className="text-white font-display text-2xl mb-6 text-center">Progress</h3>
//                 <div className="space-y-6">
//                   <div>
//                     <div className="flex justify-between text-sm text-[#8d8d8d] mb-2">
//                       <span>Software Engineering</span>
//                       <span className="text-[#c9a45c]">75%</span>
//                     </div>
//                     <div className="h-2 bg-white/10 rounded-full overflow-hidden">
//                       <motion.div
//                         className="h-full bg-[#c9a45c] rounded-full"
//                         initial={{ width: 0 }}
//                         whileInView={{ width: '75%' }}
//                         transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
//                         viewport={{ once: true }}
//                       />
//                     </div>
//                   </div>
//                   <div>
//                     <div className="flex justify-between text-sm text-[#8d8d8d] mb-2">
//                       <span>Project Experience</span>
//                       <span className="text-[#c9a45c]">60%</span>
//                     </div>
//                     <div className="h-2 bg-white/10 rounded-full overflow-hidden">
//                       <motion.div
//                         className="h-full bg-[#c9a45c] rounded-full"
//                         initial={{ width: 0 }}
//                         whileInView={{ width: '60%' }}
//                         transition={{ duration: 1.5, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
//                         viewport={{ once: true }}
//                       />
//                     </div>
//                   </div>
//                   <div>
//                     <div className="flex justify-between text-sm text-[#8d8d8d] mb-2">
//                       <span>AI & ML</span>
//                       <span className="text-[#c9a45c]">40%</span>
//                     </div>
//                     <div className="h-2 bg-white/10 rounded-full overflow-hidden">
//                       <motion.div
//                         className="h-full bg-[#c9a45c] rounded-full"
//                         initial={{ width: 0 }}
//                         whileInView={{ width: '40%' }}
//                         transition={{ duration: 1.5, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
//                         viewport={{ once: true }}
//                       />
//                     </div>
//                   </div>
//                 </div>
//                 <div className="mt-8 p-4 bg-[#c9a45c]/5 rounded-xl border border-[#c9a45c]/10">
//                   <p className="text-[#8d8d8d] text-sm text-center">
//                     "The beautiful thing about learning is that nobody can take it away from you."
//                   </p>
//                 </div>
//               </div>
//             </Reveal>
//           </div>
//         </div>
//       </section>
//     );
//   }
  
//   // ============================================
//   // Services Section - Different Design
//   // ============================================
//   function Services() {
//     const servicesData = [
//       { 
//         title: 'Web Development', 
//         icon: Globe2, 
//         description: 'Full-stack web applications with modern frameworks',
//         features: ['React', 'Angular', '.NET Core', 'REST APIs']
//       },
//       { 
//         title: 'Mobile Apps', 
//         icon: Smartphone, 
//         description: 'Cross-platform mobile applications with Flutter',
//         features: ['Flutter', 'Dart', 'Firebase', 'Push Notifications']
//       },
//       { 
//         title: 'AI Solutions', 
//         icon: BrainCircuit, 
//         description: 'Intelligent applications powered by machine learning',
//         features: ['ONNX', 'TensorFlow.js', 'YAMNet', 'AI Integration']
//       },
//       { 
//         title: 'UI/UX Design', 
//         icon: Palette, 
//         description: 'Beautiful, responsive interfaces with great user experience',
//         features: ['Figma', 'Responsive', 'Animations', 'Accessibility']
//       },
//       { 
//         title: 'Database Design', 
//         icon: Database, 
//         description: 'Efficient data storage and management solutions',
//         features: ['SQL Server', 'MongoDB', 'Firebase', 'Optimization']
//       },
//       { 
//         title: 'Cloud Solutions', 
//         icon: Cloud, 
//         description: 'Scalable cloud-based applications and deployments',
//         features: ['Azure', 'AWS', 'DevOps', 'CI/CD']
//       },
//     ];
  
//     return (
//       <section id="services" className="w-full py-24 lg:py-32 bg-gradient-to-br from-[#f7f0e3] to-[#e9dbc9] relative overflow-hidden">
//         <div className="absolute inset-0 opacity-[0.03]">
//           <div className="absolute top-10 left-10 w-64 h-64 border border-[#082c31]/10 rounded-full" />
//           <div className="absolute bottom-10 right-10 w-80 h-80 border border-[#082c31]/10 rounded-full" />
//           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 border border-[#c9a45c]/10 rounded-full" />
//         </div>
  
//         <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <Reveal direction="up" duration={0.7}>
//             <SectionHeading
//               number="06"
//               eyebrow="What I offer"
//               title="Services I Provide"
//               center
//             />
//             <p className="mt-4 text-[#75645b] max-w-xl mx-auto text-center text-lg">
//               From concept to deployment, I deliver complete digital solutions
//               tailored to your needs.
//             </p>
//           </Reveal>
  
//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
//             {servicesData.map((service, index) => (
//               <Reveal
//                 key={service.title}
//                 delay={index * 0.08}
//                 direction={index % 2 === 0 ? 'left' : 'right'}
//                 duration={0.6}
//                 distance={40}
//               >
//                 <motion.div
//                   className="group bg-white p-6 rounded-2xl border border-[#082c31]/5 hover:border-[#c9a45c]/40 hover:shadow-xl transition-all duration-500 hover:-translate-y-2 relative overflow-hidden"
//                 >
//                   <div className="absolute -right-10 -top-10 w-32 h-32 bg-[#c9a45c]/5 rounded-full group-hover:scale-150 transition-transform duration-500" />
                  
//                   <motion.div
//                     className="w-14 h-14 rounded-xl bg-[#082c31] flex items-center justify-center mb-4 relative z-10 group-hover:bg-[#c9a45c] transition-colors duration-300"
//                     whileHover={{ rotate: -10, scale: 1.1 }}
//                     transition={{ duration: 0.3 }}
//                   >
//                     <service.icon size={24} className="text-white group-hover:text-[#082c31] transition-colors duration-300" />
//                   </motion.div>
                  
//                   <h3 className="font-display text-xl text-[#2b2421] relative z-10">{service.title}</h3>
//                   <p className="text-[#8d796d] text-sm mt-2 relative z-10">{service.description}</p>
                  
//                   <div className="flex flex-wrap gap-2 mt-4 relative z-10">
//                     {service.features.map((feature) => (
//                       <span
//                         key={feature}
//                         className="px-3 py-1 bg-[#f7f0e3] rounded-full text-xs font-code text-[#75645b]"
//                       >
//                         {feature}
//                       </span>
//                     ))}
//                   </div>
  
//                   <motion.div
//                     className="mt-4 flex items-center gap-2 text-sm font-medium text-[#082c31] opacity-0 group-hover:opacity-100 transition-opacity duration-300 relative z-10"
//                     whileHover={{ x: 4 }}
//                   >
//                     Learn More <ArrowRight size={14} />
//                   </motion.div>
//                 </motion.div>
//               </Reveal>
//             ))}
//           </div>
//         </div>
//       </section>
//     );
//   }
  
//   // ============================================
//   // Why Work With Me - New Design (No Cards)
//   // ============================================
//   function WhyWorkWithMe() {
//     const reasons = [
//       {
//         icon: Target,
//         title: 'Goal-Oriented',
//         description: 'I focus on delivering solutions that achieve your business goals. Every line of code is written with purpose.',
//         color: '#082c31',
//         bg: 'from-[#082c31] to-[#0a3840]',
//       },
//       {
//         icon: Lightbulb,
//         title: 'Creative Thinker',
//         description: 'I bring fresh ideas and innovative approaches to every project, finding elegant solutions to complex problems.',
//         color: '#c9a45c',
//         bg: 'from-[#c9a45c] to-[#d4b06a]',
//       },
//       {
//         icon: Handshake,
//         title: 'Reliable Partner',
//         description: 'I communicate clearly and deliver on time, every time. Your trust is my priority.',
//         color: '#082c31',
//         bg: 'from-[#082c31] to-[#0a3840]',
//       },
//       {
//         icon: Rocket,
//         title: 'Fast Learner',
//         description: 'I quickly adapt to new technologies and industry trends, staying ahead of the curve.',
//         color: '#c9a45c',
//         bg: 'from-[#c9a45c] to-[#d4b06a]',
//       },
//       {
//         icon: Users,
//         title: 'User-Centric',
//         description: 'I build solutions with the end-user experience in mind, creating products people love to use.',
//         color: '#082c31',
//         bg: 'from-[#082c31] to-[#0a3840]',
//       },
//       {
//         icon: Trophy,
//         title: 'Quality Driven',
//         description: 'I write clean, maintainable code and follow best practices, ensuring long-term success.',
//         color: '#c9a45c',
//         bg: 'from-[#c9a45c] to-[#d4b06a]',
//       },
//     ];
  
//     return (
//       <section id="whyme" className="w-full py-24 lg:py-32 bg-[#f7f0e3] relative overflow-hidden">
//         <div className="absolute inset-0 bg-gradient-to-br from-[#f7f0e3] to-[#e9dbc9]" />
        
//         {/* Decorative elements */}
//         <div className="absolute inset-0 overflow-hidden">
//           <div className="absolute -top-20 -right-20 w-96 h-96 bg-[#c9a45c]/5 rounded-full blur-3xl" />
//           <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-[#082c31]/5 rounded-full blur-3xl" />
//         </div>
  
//         <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <Reveal direction="up" duration={0.7}>
//             <SectionHeading
//               number="07"
//               eyebrow="Why choose me"
//               title="What Makes Me Different"
//               center
//             />
//             <p className="mt-4 text-[#75645b] max-w-xl mx-auto text-center text-lg">
//               Here's what sets me apart and why I'm the right choice for your next project.
//             </p>
//           </Reveal>
  
//           {/* Feature List - No Cards, Just Clean List */}
//           <div className="mt-16 grid md:grid-cols-2 gap-10">
//             {reasons.map((item, index) => {
//               const Icon = item.icon;
//               return (
//                 <Reveal
//                   key={item.title}
//                   delay={index * 0.1}
//                   direction={index % 2 === 0 ? 'left' : 'right'}
//                   duration={0.6}
//                   distance={40}
//                 >
//                   <motion.div
//                     className="flex items-start gap-6 group"
//                     whileHover={{ x: 8 }}
//                     transition={{ duration: 0.3 }}
//                   >
//                     <div className="flex-shrink-0">
//                       <div 
//                         className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl"
//                         style={{ 
//                           background: index % 2 === 0 ? '#082c31' : '#c9a45c',
//                         }}
//                       >
//                         <Icon size={24} className="text-white" />
//                       </div>
//                     </div>
//                     <div>
//                       <h3 className="font-display text-2xl text-[#2b2421]">{item.title}</h3>
//                       <p className="text-[#675750] text-base leading-relaxed mt-1">{item.description}</p>
//                       <div className="mt-2 flex items-center gap-2 text-sm font-medium text-[#082c31]">
//                         <span className="w-8 h-0.5 bg-[#c9a45c]" />
//                         <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">Learn more</span>
//                         <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
//                       </div>
//                     </div>
//                   </motion.div>
//                 </Reveal>
//               );
//             })}
//           </div>
  
//           {/* Trust Badges - Simple Stats */}
//           <Reveal direction="up" duration={0.7} delay={0.3}>
//             <div className="mt-20 pt-12 border-t border-[#082c31]/10">
//               <div className="flex flex-wrap justify-center gap-12">
//                 {[
//                   { value: '5+', label: 'Projects Completed' },
//                   { value: '100%', label: 'Client Satisfaction' },
//                   { value: '2+', label: 'Years of Learning' },
//                   { value: '6', label: 'Tech Stacks Mastered' },
//                 ].map((stat, index) => (
//                   <motion.div
//                     key={stat.label}
//                     className="text-center"
//                     initial={{ opacity: 0, y: 20 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     transition={{ duration: 0.6, delay: index * 0.1 }}
//                     viewport={{ once: true }}
//                   >
//                     <div className="font-display text-4xl text-[#082c31]">{stat.value}</div>
//                     <div className="font-code text-xs text-[#8d796d] uppercase tracking-wider">{stat.label}</div>
//                   </motion.div>
//                 ))}
//               </div>
//             </div>
//           </Reveal>
  
//           {/* Testimonial/Quote */}
//           <Reveal direction="up" duration={0.7} delay={0.5}>
//             <div className="mt-16 text-center max-w-3xl mx-auto">
//               <Quote size={32} className="mx-auto text-[#c9a45c] opacity-50 mb-4" />
//               <p className="font-display text-2xl text-[#2b2421] italic leading-relaxed">
//                 "I believe in building software that not only works but also delights. 
//                 Every project is an opportunity to create something meaningful."
//               </p>
//               <div className="mt-4 flex items-center justify-center gap-3">
//                 <div className="w-10 h-0.5 bg-[#c9a45c]" />
//                 <span className="font-code text-xs text-[#8d796d] uppercase tracking-wider">My Philosophy</span>
//                 <div className="w-10 h-0.5 bg-[#c9a45c]" />
//               </div>
//             </div>
//           </Reveal>
//         </div>
//       </section>
//     );
//   }
  
//   // ============================================
//   // Contact Section
//   // ============================================
//   function Contact() {
//     const [sent, setSent] = useState(false);
//     const submit = (event: FormEvent<HTMLFormElement>) => {
//       event.preventDefault();
//       setSent(true);
//       event.currentTarget.reset();
//       setTimeout(() => setSent(false), 5000);
//     };
  
//     return (
//       <section id="contact" className="w-full py-24 lg:py-32 bg-[#082c31] relative overflow-hidden">
//         <div className="absolute inset-0 bg-gradient-to-b from-[#0a3840] to-[#082c31]" />
        
//         <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <Reveal direction="up" duration={0.7}>
//             <SectionHeading
//               number="08"
//               eyebrow="Start a conversation"
//               title="Let's Build Something Great Together."
//               light
//               center
//             />
//           </Reveal>
          
//           <div className="grid lg:grid-cols-2 gap-12 mt-12">
//             <Reveal direction="left" duration={0.7} distance={50}>
//               <div className="space-y-6">
//                 <div className="flex items-start gap-4 p-6 bg-white/5 rounded-2xl border border-white/5">
//                   <div className="w-12 h-12 rounded-full bg-[#c9a45c]/10 flex items-center justify-center flex-shrink-0">
//                     <Heart size={22} className="text-[#c9a45c]" />
//                   </div>
//                   <div>
//                     <p className="text-[#a8978d] text-lg leading-relaxed">
//                       Have an idea, project or opportunity? I&apos;d love to connect and
//                       discuss how we can turn it into a digital experience.
//                     </p>
//                   </div>
//                 </div>
                
//                 <div className="space-y-3">
//                   <motion.a
//                     href="mailto:raima.gull@example.com"
//                     className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/5 hover:border-[#c9a45c]/30 hover:bg-white/10 transition-all duration-300"
//                     whileHover={{ x: 6 }}
//                   >
//                     <Mail size={20} className="text-[#c9a45c]" />
//                     <div>
//                       <div className="text-xs font-code text-[#8d8d8d] tracking-wider uppercase">Email</div>
//                       <div className="text-white">raima.gull@example.com</div>
//                     </div>
//                     <ArrowUpRight size={16} className="ml-auto text-[#8d8d8d]" />
//                   </motion.a>
//                   <motion.a
//                     href="https://www.linkedin.com/"
//                     target="_blank"
//                     rel="noreferrer"
//                     className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/5 hover:border-[#c9a45c]/30 hover:bg-white/10 transition-all duration-300"
//                     whileHover={{ x: 6 }}
//                   >
//                     <Linkedin size={20} className="text-[#c9a45c]" />
//                     <div>
//                       <div className="text-xs font-code text-[#8d8d8d] tracking-wider uppercase">LinkedIn</div>
//                       <div className="text-white">Let's connect professionally</div>
//                     </div>
//                     <ExternalLink size={16} className="ml-auto text-[#8d8d8d]" />
//                   </motion.a>
//                   <motion.a
//                     href="https://github.com/"
//                     target="_blank"
//                     rel="noreferrer"
//                     className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/5 hover:border-[#c9a45c]/30 hover:bg-white/10 transition-all duration-300"
//                     whileHover={{ x: 6 }}
//                   >
//                     <Github size={20} className="text-[#c9a45c]" />
//                     <div>
//                       <div className="text-xs font-code text-[#8d8d8d] tracking-wider uppercase">GitHub</div>
//                       <div className="text-white">See what I'm building</div>
//                     </div>
//                     <ExternalLink size={16} className="ml-auto text-[#8d8d8d]" />
//                   </motion.a>
//                 </div>
//               </div>
//             </Reveal>
            
//             <Reveal direction="right" delay={0.15} duration={0.7} distance={50}>
//               <form onSubmit={submit} className="bg-white/5 backdrop-blur-sm p-6 lg:p-8 rounded-2xl border border-white/5">
//                 <AnimatePresence>
//                   {sent && (
//                     <motion.div
//                       className="flex items-center gap-3 p-4 bg-[#c9a45c]/10 rounded-xl border border-[#c9a45c]/20 mb-6"
//                       initial={{ opacity: 0, y: -10 }}
//                       animate={{ opacity: 1, y: 0 }}
//                       exit={{ opacity: 0, y: -10 }}
//                     >
//                       <CheckCircle2 size={20} className="text-[#c9a45c]" />
//                       <span className="text-[#a8978d] text-sm">Thank you! I'll get back to you soon.</span>
//                     </motion.div>
//                   )}
//                 </AnimatePresence>
                
//                 <div className="space-y-4">
//                   <div className="grid sm:grid-cols-2 gap-4">
//                     <div>
//                       <label className="block text-xs font-code text-[#8d8d8d] tracking-wider uppercase mb-2">Name</label>
//                       <input
//                         type="text"
//                         required
//                         placeholder="Your name"
//                         className="w-full px-4 py-3 bg-white/5 rounded-xl border border-white/10 text-white placeholder-[#6a6a6a] focus:border-[#c9a45c] focus:outline-none transition-colors"
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-xs font-code text-[#8d8d8d] tracking-wider uppercase mb-2">Email</label>
//                       <input
//                         type="email"
//                         required
//                         placeholder="you@example.com"
//                         className="w-full px-4 py-3 bg-white/5 rounded-xl border border-white/10 text-white placeholder-[#6a6a6a] focus:border-[#c9a45c] focus:outline-none transition-colors"
//                       />
//                     </div>
//                   </div>
//                   <div>
//                     <label className="block text-xs font-code text-[#8d8d8d] tracking-wider uppercase mb-2">Subject</label>
//                     <input
//                       type="text"
//                       required
//                       placeholder="What shall we make?"
//                       className="w-full px-4 py-3 bg-white/5 rounded-xl border border-white/10 text-white placeholder-[#6a6a6a] focus:border-[#c9a45c] focus:outline-none transition-colors"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-xs font-code text-[#8d8d8d] tracking-wider uppercase mb-2">Message</label>
//                     <textarea
//                       rows={4}
//                       required
//                       placeholder="Tell me a little about the idea..."
//                       className="w-full px-4 py-3 bg-white/5 rounded-xl border border-white/10 text-white placeholder-[#6a6a6a] focus:border-[#c9a45c] focus:outline-none transition-colors resize-none"
//                     />
//                   </div>
//                   <button
//                     type="submit"
//                     className="w-full py-4 bg-[#c9a45c] text-[#082c31] font-medium rounded-xl hover:bg-[#d4b06a] transition-colors flex items-center justify-center gap-2"
//                   >
//                     Send Message <Send size={18} />
//                   </button>
//                 </div>
//               </form>
//             </Reveal>
//           </div>
//         </div>
//       </section>
//     );
//   }
  
//   // ============================================
//   // Footer
//   // ============================================
//   function Footer() {
//     return (
//       <footer className="w-full bg-[#1a1a1a] border-t border-white/5 py-12">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex flex-col md:flex-row justify-between items-center gap-6">
//             <div className="flex items-center gap-3">
//               <div className="w-10 h-10 rounded-xl bg-[#c9a45c]/10 flex items-center justify-center">
//                 <span className="text-[#c9a45c] font-display text-lg font-bold">RG</span>
//               </div>
//               <div>
//                 <div className="text-white font-display text-lg">Raima Gull</div>
//                 <div className="font-code text-[0.5rem] text-[#6a6a6a] uppercase tracking-[0.15em]">
//                   Software Engineering Student &amp; Developer
//                 </div>
//               </div>
//             </div>
            
//             <nav className="flex flex-wrap justify-center gap-4">
//               {navItems.map(({ label, id }) => (
//                 <a
//                   key={id}
//                   href={`#${id}`}
//                   className="text-sm text-[#8d8d8d] hover:text-[#c9a45c] transition-colors"
//                 >
//                   {label}
//                 </a>
//               ))}
//             </nav>
//           </div>
          
//           <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-8 pt-8 border-t border-white/5">
//             <span className="text-sm text-[#6a6a6a]">© 2026 Raima Gull. All rights reserved.</span>
//             <SocialLinks footer />
//           </div>
//         </div>
//       </footer>
//     );
//   }
  
//   // ============================================
//   // Marquee
//   // ============================================
//   function Marquee() {
//     const items = [
//       'Software Development',
//       'Beautiful Interfaces',
//       'Practical Solutions',
//       'Always Learning',
//       'Clean Code',
//       'User Experience',
//     ];
  
//     return (
//       <div className="w-full overflow-hidden py-4 bg-[#082c31] border-y border-white/5">
//         <motion.div 
//           className="flex gap-8 whitespace-nowrap"
//           animate={{ x: ["0%", "-50%"] }}
//           transition={{ 
//             duration: 20, 
//             repeat: Infinity, 
//             ease: "linear" 
//           }}
//         >
//           {[...Array(2)].flatMap((_, repeat) =>
//             items.map((item) => (
//               <span key={`${item}-${repeat}`} className="flex items-center gap-8 font-code text-sm text-white/50 uppercase tracking-wider">
//                 {item}
//                 <span className="text-[#c9a45c]">✦</span>
//               </span>
//             ))
//           )}
//         </motion.div>
//       </div>
//     );
//   }
  
//   // ============================================
//   // Home Page
//   // ============================================
//   function Home() {
//     return (
//       <div className="w-full bg-[#f7f0e3]">
//         <Navbar />
//         <main className="w-full">
//           <Hero />
//           <Marquee />
//           <About />
//           <Skills />
//           <Projects />
//           <Education />
//           <Experience />
//           <Services />
//           <WhyWorkWithMe />
//           <Contact />
//         </main>
//         <Footer />
//       </div>
//     );
//   }
  
//   // ============================================
//   // Router & App
//   // ============================================
//   function Router() {
//     return (
//       <Switch>
//         <Route path="/" component={Home} />
//         <Route component={NotFound} />
//       </Switch>
//     );
//   }
  
//   function App() {
//     return (
//       <QueryClientProvider client={queryClient}>
//         <TooltipProvider>
//           <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
//             <ErrorBoundary>
//               <Router />
//             </ErrorBoundary>
//           </WouterRouter>
//           <Toaster />
//         </TooltipProvider>
//       </QueryClientProvider>
//     );
//   }
  



import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Skills } from '@/components/sections/Skills';
import { Projects } from '@/components/sections/Projects';
import { Education } from '@/components/sections/Education';
import { Experience } from '@/components/sections/Experience';
import { Services } from '@/components/sections/Services';
import { WhyMe } from '@/components/sections/WhyMe';
import { Contact } from '@/components/sections/Contact';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="w-full bg-[#f7f0e3]">
        <Navbar />
        <main className="w-full">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Education />
          <Experience />
          <Services />
          <WhyMe />
          <Contact />
        </main>
        <Footer />
      </div>
    </QueryClientProvider>
  );
}

export default App;