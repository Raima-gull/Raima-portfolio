import { navItems } from '@/data';
import { SocialLinks } from '@/components/shared/SocialLinks';

export function Footer() {
  return (
    <footer className="w-full bg-[#1a1a1a] border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#c9a45c]/10 flex items-center justify-center">
              <span className="text-[#c9a45c] font-display text-lg font-bold">RG</span>
            </div>
            <div>
              <div className="text-white font-display text-lg">Raima Gull</div>
              <div className="font-code text-[0.5rem] text-[#6a6a6a] uppercase tracking-[0.15em]">
                Software Engineering Student &amp; Developer
              </div>
            </div>
          </div>
          
          <nav className="flex flex-wrap justify-center gap-4">
            {navItems.map(({ label, id }) => (
              <a
                key={id}
                href={`#${id}`}
                className="text-sm text-[#8d8d8d] hover:text-[#c9a45c] transition-colors"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
        
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-8 pt-8 border-t border-white/5">
          <span className="text-sm text-[#6a6a6a]">© 2026 Raima Gull. All rights reserved.</span>
          <SocialLinks footer />
        </div>
      </div>
    </footer>
  );
}