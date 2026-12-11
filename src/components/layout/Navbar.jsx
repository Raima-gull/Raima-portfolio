import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { navItems } from '@/data';

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      const current = navItems
        .map(({ id }) => document.getElementById(id))
        .filter(Boolean)
        .reverse()
        .find((node) => node?.getBoundingClientRect().top <= 120);
      if (current) setActive(current.id);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const jump = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-4 pt-3 sm:pt-4"
    >
      <div className="max-w-5xl mx-auto">
        <div className={`rounded-2xl transition-all duration-500 shadow-2xl ${
          scrolled 
            ? 'bg-white/95 backdrop-blur-xl shadow-[0_20px_60px_rgba(8,44,49,0.15)] border border-[#082c31]/5' 
            : 'bg-white/80 backdrop-blur-md shadow-[0_10px_40px_rgba(8,44,49,0.1)] border border-[#082c31]/5'
        }`}>
          <div className="px-3 sm:px-5 lg:px-6">
            <div className="flex items-center justify-between h-14 sm:h-16 lg:h-[70px]">
              {/* Logo */}
              <button
                onClick={() => jump('home')}
                className="flex items-center gap-2 sm:gap-3 group flex-shrink-0"
              >
                <div className="w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 rounded-xl bg-[#082c31] flex items-center justify-center shadow-lg shadow-[#082c31]/20 group-hover:scale-105 transition-transform">
                  <span className="text-white font-display text-xs sm:text-sm font-bold">RG</span>
                </div>
                <div className="hidden xs:block">
                  <span className="block font-display text-sm sm:text-base lg:text-lg tracking-[-0.03em] text-[#082c31] leading-none">
                    Raima Gull
                  </span>
                  <span className="font-code text-[0.4rem] sm:text-[0.45rem] lg:text-[0.5rem] tracking-[0.15em] text-[#8d796d] uppercase">
                    Software Engineering Student
                  </span>
                </div>
              </button>

              {/* Desktop Nav */}
              <nav className="hidden md:flex items-center gap-0.5 lg:gap-1">
                {navItems.map(({ label, id, icon: Icon }) => (
                  <button
                    key={id}
                    onClick={() => jump(id)}
                    className={`flex items-center gap-1.5 px-2.5 lg:px-3.5 py-1.5 rounded-full text-[0.6rem] lg:text-xs xl:text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                      active === id
                        ? 'bg-[#082c31] text-white shadow-lg shadow-[#082c31]/20'
                        : 'text-[#594943] hover:bg-[#082c31]/5 hover:text-[#082c31]'
                    }`}
                  >
                    <Icon size={14} className={active === id ? 'text-white' : 'text-[#c9a45c]'} />
                    {label}
                  </button>
                ))}
              </nav>

              {/* Mobile Menu Button */}
              <button
                className="md:hidden w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center border border-[#082c31]/20 text-[#082c31] hover:bg-[#082c31] hover:text-white transition-all flex-shrink-0"
                onClick={() => setOpen(!open)}
              >
                {open ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
              {open && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="md:hidden overflow-hidden border-t border-[#082c31]/10"
                >
                  <div className="py-2 space-y-0.5">
                    {navItems.map(({ label, id, icon: Icon }, index) => (
                      <button
                        key={id}
                        onClick={() => jump(id)}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${
                          active === id
                            ? 'bg-[#082c31] text-white'
                            : 'hover:bg-[#082c31]/5 text-[#2b2421]'
                        }`}
                      >
                        <Icon size={18} className={active === id ? 'text-[#c9a45c]' : 'text-[#c9a45c]'} />
                        <span className="font-medium text-sm flex-1 text-left">{label}</span>
                        <span className={`font-code text-xs ${active === id ? 'text-[#c9a45c]' : 'text-[#c9a45c]'}`}>
                          0{index + 1}
                        </span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.header>
  );
}