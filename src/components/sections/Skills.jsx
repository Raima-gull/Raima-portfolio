// import { motion } from 'framer-motion';
// import { Reveal } from '@/components/animations/Reveal';
// import { StaggerContainer } from '@/components/animations/StaggerContainer';
// import { SectionHeading } from '@/components/shared/SectionHeading';
// import { skillsData } from '@/data';

// export function Skills() {
//   return (
//     <section id="skills" className="w-full py-24 lg:py-32 bg-gradient-to-br from-white to-[#f7f0e3] relative overflow-hidden">
//       <div className="absolute inset-0 opacity-[0.02]">
//         <svg className="w-full h-full">
//           <pattern id="dots-skills" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
//             <circle cx="20" cy="20" r="1.5" fill="#082c31" />
//           </pattern>
//           <rect width="100%" height="100%" fill="url(#dots-skills)" />
//         </svg>
//       </div>

//       <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <Reveal direction="up" duration={0.7}>
//           <SectionHeading
//             number="02"
//             eyebrow="The toolkit"
//             title="Technology with a reason."
//             center
//           />
//           <p className="mt-4 text-[#75645b] max-w-xl mx-auto text-center text-lg">
//             A growing, practical toolkit for turning a rough idea into a
//             considered product — from the interface all the way to the data layer.
//           </p>
//         </Reveal>
//         <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-12" staggerDelay={0.06}>
//           {skillsData.map(({ title, icon: Icon, items, color }) => (
//             <motion.div
//               key={title}
//               className="group bg-white p-6 rounded-2xl border border-[#082c31]/5 hover:border-[#c9a45c]/30 hover:shadow-xl transition-all duration-500 hover:-translate-y-2"
//             >
//               <motion.span
//                 className="inline-flex p-3 rounded-xl bg-[#f7f0e3] shadow-sm mb-4"
//                 whileHover={{ rotate: -10, scale: 1.1 }}
//                 transition={{ duration: 0.3 }}
//                 style={{ color }}
//               >
//                 <Icon size={22} strokeWidth={1.7} />
//               </motion.span>
//               <h3 className="font-display text-xl text-[#2b2421] mb-3">{title}</h3>
//               <div className="flex flex-wrap gap-2">
//                 {items.map((item) => (
//                   <span
//                     key={item}
//                     className="px-3 py-1 bg-[#f7f0e3]/80 rounded-full text-xs font-code text-[#75645b] border border-[#082c31]/5"
//                   >
//                     {item}
//                   </span>
//                 ))}
//               </div>
//             </motion.div>
//           ))}
//         </StaggerContainer>
//       </div>
//     </section>
//   );
// }


import React from 'react';
import { motion } from 'framer-motion';
import { Reveal } from '@/components/animations/Reveal';
import { StaggerContainer } from '@/components/animations/StaggerContainer';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { skillsData } from '@/data';

export function Skills() {
  return (
    <section id="skills" className="w-full py-24 lg:py-32 bg-gradient-to-br from-white to-[#f7f0e3] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <svg className="w-full h-full">
          <pattern id="dots-skills" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <circle cx="20" cy="20" r="1.5" fill="#082c31" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#dots-skills)" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <Reveal direction="up" duration={0.7}>
          <SectionHeading
            number="02"
            eyebrow="The toolkit"
            title="Technology with a reason."
            center
          />
          <p className="mt-4 text-[#75645b] max-w-xl mx-auto text-center text-lg">
            A growing, practical toolkit for turning a rough idea into a
            considered product — from the interface all the way to the data layer.
          </p>
        </Reveal>

        {/* Skills Grid */}
        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-12" staggerDelay={0.06}>
          {skillsData.map(({ title, icon: Icon, items, color }) => (
            <motion.div
              key={title}
              className="group bg-white p-6 rounded-2xl border border-[#082c31]/5 hover:border-[#c9a45c]/30 hover:shadow-xl transition-all duration-500 hover:-translate-y-2"
            >
              <motion.span
                className="inline-flex p-3 rounded-xl bg-[#f7f0e3] shadow-sm mb-4"
                whileHover={{ rotate: -10, scale: 1.1 }}
                transition={{ duration: 0.3 }}
                style={{ color }}
              >
                <Icon size={22} strokeWidth={1.7} />
              </motion.span>
              <h3 className="font-display text-xl text-[#2b2421] mb-3">{title}</h3>
              <div className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1 bg-[#f7f0e3]/80 rounded-full text-xs font-code text-[#75645b] border border-[#082c31]/5"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}