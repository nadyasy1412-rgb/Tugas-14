import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquarePlus } from 'lucide-react';
export function CTA() {
  return (
    <section id="cta" className="relative py-32 overflow-hidden">
      {/* Dark Navy Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-900 to-[#0a1128]" />

      {/* Subtle Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.h2
          initial={{
            opacity: 0,
            y: 20
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 0.6
          }}
          className="text-4xl md:text-6xl font-serif font-bold mb-8 text-balance">
          
          Siap ikut menentukan masa depan pendidikan?
        </motion.h2>

        <motion.p
          initial={{
            opacity: 0,
            y: 20
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 0.6,
            delay: 0.1
          }}
          className="text-xl text-cream-muted mb-12 max-w-2xl mx-auto">
          
          Bergabunglah dalam diskusi terbuka bersama ribuan mahasiswa, dosen,
          dan praktisi industri.
        </motion.p>

        <motion.div
          initial={{
            opacity: 0,
            scale: 0.9
          }}
          whileInView={{
            opacity: 1,
            scale: 1
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 0.6,
            delay: 0.2
          }}>
          
          <button className="group relative inline-flex items-center justify-center px-8 py-4 font-semibold text-white transition-all duration-200 bg-blue-600 rounded-full hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600 focus:ring-offset-navy-950">
            <span className="absolute inset-0 w-full h-full -mt-1 rounded-full opacity-30 bg-gradient-to-b from-transparent via-transparent to-black"></span>
            <span className="relative flex items-center gap-2">
              Gabung Diskusi <MessageSquarePlus size={20} />
            </span>

            {/* Glow Effect */}
            <div className="absolute inset-0 rounded-full ring-2 ring-white/20 group-hover:ring-white/40 transition-all duration-300" />
            <div className="absolute -inset-1 rounded-full bg-blue-400/20 blur-md group-hover:bg-blue-400/30 transition-all duration-300 -z-10" />
          </button>
        </motion.div>
      </div>
    </section>);

}