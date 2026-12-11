// import { motion } from 'framer-motion';
// import { Github, ArrowUpRight } from 'lucide-react';
// import { Reveal } from '@/components/animations/Reveal';
// import { SectionHeading } from '@/components/shared/SectionHeading';
// import { projectsData } from '@/data';

// export function Projects() {
//   return (
//     <section id="projects" className="w-full py-24 lg:py-32 bg-[#082c31] relative overflow-hidden">
//       <div className="absolute inset-0 bg-gradient-to-b from-[#0a3840] to-[#082c31]" />
      
//       <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <Reveal direction="up" duration={0.7}>
//           <SectionHeading
//             number="03"
//             eyebrow="Selected work"
//             title="Things I've Built"
//             light
//             center
//           />
//           <p className="mt-4 text-[#a8978d] max-w-xl mx-auto text-center text-lg">
//             Projects that sit where useful software, curious thinking and a
//             little visual care meet.
//           </p>
//         </Reveal>
//         <div className="grid gap-8 mt-12">
//           {projectsData.map((project, index) => (
//             <Reveal
//               key={project.name}
//               delay={index * 0.1}
//               direction={index % 2 === 0 ? 'left' : 'right'}
//               duration={0.7}
//               distance={50}
//             >
//               <motion.div
//                 className="grid md:grid-cols-5 gap-0 bg-[#0a3840] rounded-2xl overflow-hidden border border-white/5 hover:border-[#c9a45c]/20 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
//                 whileHover={{ y: -8 }}
//               >
//                 <div className={`md:col-span-2 relative min-h-[240px] bg-gradient-to-br ${
//                   project.visual === 'finova' ? 'from-[#1a4a52] to-[#0a3840]' : 
//                   project.visual === 'khamoshi' ? 'from-[#2a5a62] to-[#0a3840]' : 
//                   project.visual === 'security' ? 'from-[#1a3a42] to-[#0a3840]' : 
//                   'from-[#2a4a52] to-[#0a3840]'
//                 }`}>
//                   <div className="absolute inset-0 flex items-center justify-center">
//                     <span className="text-7xl font-display text-[#c9a45c]/20">{project.symbol}</span>
//                   </div>
//                   <div className="absolute inset-0 flex items-center justify-center p-8">
//                     <div className="font-code text-sm text-white/70 space-y-1">
//                       {project.code.map((line) => (
//                         <div key={line}>
//                           <span className="text-[#c9a45c]">›</span> {line}
//                         </div>
//                       ))}
//                     </div>
//                   </div>
//                 </div>
//                 <div className="md:col-span-3 p-8 lg:p-10 bg-white/5">
//                   <span className="font-code text-xs text-[#c9a45c] tracking-wider">{project.index}</span>
//                   <h3 className="font-display text-2xl lg:text-3xl text-white mt-2">
//                     {project.name}
//                     <span className="ml-3 font-code text-xs uppercase tracking-[0.1em] text-[#c9a45c]">
//                       {project.type}
//                     </span>
//                   </h3>
//                   <p className="text-[#a8978d] mt-3 leading-relaxed">{project.description}</p>
//                   <div className="flex flex-wrap gap-2 mt-4">
//                     {project.tech.map((item) => (
//                       <span
//                         key={item}
//                         className="px-3 py-1 bg-white/5 rounded-full text-xs font-code text-[#a8978d] border border-white/5"
//                       >
//                         {item}
//                       </span>
//                     ))}
//                   </div>
//                   <div className="flex gap-4 mt-6">
//                     <motion.a
//                       href={project.github}
//                       target="_blank"
//                       rel="noreferrer"
//                       className="text-sm text-white/70 hover:text-[#c9a45c] transition-colors flex items-center gap-2"
//                       whileHover={{ x: 4 }}
//                     >
//                       <Github size={16} /> GitHub
//                     </motion.a>
//                     <motion.a
//                       href="#contact"
//                       className="text-sm text-white/70 hover:text-[#c9a45c] transition-colors flex items-center gap-2"
//                       whileHover={{ x: 4 }}
//                     >
//                       Discuss a similar idea <ArrowUpRight size={14} />
//                     </motion.a>
//                   </div>
//                 </div>
//               </motion.div>
//             </Reveal>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }


import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { Github, ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/animations/Reveal';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { projectsData } from '@/data';

export function Projects() {
  return (
    <section id="projects" className="w-full py-24 lg:py-32 bg-[#082c31] relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a3840] to-[#082c31]" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal direction="up" duration={0.7}>
          <SectionHeading
            number="03"
            eyebrow="Selected work"
            title="Things I've Built"
            light
            center
          />
          <p className="mt-4 text-[#a8978d] max-w-xl mx-auto text-center text-lg">
            Projects that sit where useful software, curious thinking and a
            little visual care meet.
          </p>
        </Reveal>
        
        <div className="grid gap-8 mt-12">
          {projectsData.map((project, index) => (
            <Reveal
              key={project.name}
              delay={index * 0.1}
              direction={index % 2 === 0 ? 'left' : 'right'}
              duration={0.7}
              distance={50}
            >
              <motion.div
                className="grid md:grid-cols-5 gap-0 bg-[#0a3840] rounded-2xl overflow-hidden border border-white/5 hover:border-[#c9a45c]/20 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
                whileHover={{ y: -8 }}
              >
                {/* Project Visual */}
                <div className={`md:col-span-2 relative min-h-[240px] bg-gradient-to-br ${
                  project.visual === 'finova' ? 'from-[#1a4a52] to-[#0a3840]' : 
                  project.visual === 'khamoshi' ? 'from-[#2a5a62] to-[#0a3840]' : 
                  project.visual === 'security' ? 'from-[#1a3a42] to-[#0a3840]' : 
                  'from-[#2a4a52] to-[#0a3840]'
                }`}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-7xl font-display text-[#c9a45c]/20">{project.symbol}</span>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center p-8">
                    <div className="font-code text-sm text-white/70 space-y-1">
                      {project.code.map((line) => (
                        <div key={line}>
                          <span className="text-[#c9a45c]">›</span> {line}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Project Content */}
                <div className="md:col-span-3 p-8 lg:p-10 bg-white/5">
                  <span className="font-code text-xs text-[#c9a45c] tracking-wider">{project.index}</span>
                  <h3 className="font-display text-2xl lg:text-3xl text-white mt-2">
                    {project.name}
                    <span className="ml-3 font-code text-xs uppercase tracking-[0.1em] text-[#c9a45c]">
                      {project.type}
                    </span>
                  </h3>
                  <p className="text-[#a8978d] mt-3 leading-relaxed">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mt-4">
                    {project.tech.map((item) => (
                      <span
                        key={item}
                        className="px-3 py-1 bg-white/5 rounded-full text-xs font-code text-[#a8978d] border border-white/5"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex gap-4 mt-6">
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm text-white/70 hover:text-[#c9a45c] transition-colors flex items-center gap-2"
                      whileHover={{ x: 4 }}
                    >
                      <Github size={16} /> GitHub
                    </motion.a>
                    <Link
                      href="/contact"
                      className="text-sm text-white/70 hover:text-[#c9a45c] transition-colors flex items-center gap-2"
                    >
                      Discuss a similar idea <ArrowUpRight size={14} />
                    </Link>
                  </div>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}