import { Github, Linkedin, Mail } from 'lucide-react';

export function SocialLinks({ footer = false }) {
  return (
    <div className={footer ? 'flex gap-3' : 'flex gap-2'}>
      <a
        className={`${footer ? 'w-9 h-9' : 'w-8 h-8'} rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:bg-[#c9a45c] hover:text-white ${
          footer ? 'border border-white/20 text-white/60 hover:border-[#c9a45c]' : 'border border-[#082c31]/20 text-[#082c31]'
        }`}
        href="https://github.com/"
        target="_blank"
        rel="noreferrer"
        aria-label="GitHub"
      >
        <Github size={footer ? 16 : 14} />
      </a>
      <a
        className={`${footer ? 'w-9 h-9' : 'w-8 h-8'} rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:bg-[#c9a45c] hover:text-white ${
          footer ? 'border border-white/20 text-white/60 hover:border-[#c9a45c]' : 'border border-[#082c31]/20 text-[#082c31]'
        }`}
        href="https://www.linkedin.com/"
        target="_blank"
        rel="noreferrer"
        aria-label="LinkedIn"
      >
        <Linkedin size={footer ? 16 : 14} />
      </a>
      <a
        className={`${footer ? 'w-9 h-9' : 'w-8 h-8'} rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:bg-[#c9a45c] hover:text-white ${
          footer ? 'border border-white/20 text-white/60 hover:border-[#c9a45c]' : 'border border-[#082c31]/20 text-[#082c31]'
        }`}
        href="mailto:raima.gull@example.com"
        aria-label="Email"
      >
        <Mail size={footer ? 16 : 14} />
      </a>
    </div>
  );
}