import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Cpu } from 'lucide-react';
export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      
      {/* Abstract Background Split */}
      <div className="absolute inset-0 flex opacity-30 pointer-events-none">
        <div className="w-1/2 h-full bg-gradient-to-r from-accent-amber/20 to-transparent blur-[120px]" />
        <div className="w-1/2 h-full bg-gradient-to-l from-accent-cyan/20 to-transparent blur-[120px]" />
      </div>

      {/* Grid Texture */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-[0.03] mix-blend-overlay pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.8
            }}
            className="flex items-center gap-3 mb-8 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-sm font-medium">
            
            <span className="flex items-center gap-2 text-accent-amber">
              <BookOpen size={16} /> Kampus
            </span>
            <span className="text-cream-muted italic">vs</span>
            <span className="flex items-center gap-2 text-accent-cyan">
              <Cpu size={16} /> AI
            </span>
          </motion.div>

          <motion.h1
            initial={{
              opacity: 0,
              y: 30
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.8,
              delay: 0.1
            }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold leading-[1.1] tracking-tight mb-6 text-balance">
            
            Siapa yang Akan <br className="hidden md:block" />
            <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-cream to-cream-muted">
              Bertahan?
            </span>
          </motion.h1>

          <motion.p
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.8,
              delay: 0.2
            }}
            className="text-lg md:text-xl text-cream-muted max-w-2xl mb-10 leading-relaxed text-balance">
            
            Ketika ChatGPT bisa menulis tesis dalam hitungan detik dan otomasi
            mengancam gelar sarjana, apakah universitas masih menjadi pemegang
            monopoli ilmu pengetahuan?
          </motion.p>

          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.8,
              delay: 0.3
            }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            
            <a
              href="#debate"
              className="w-full sm:w-auto px-8 py-4 bg-white text-navy-950 rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-cream transition-all hover:scale-105 active:scale-95">
              
              Baca Manifesto <ArrowRight size={18} />
            </a>
            <a
              href="#stats"
              className="w-full sm:w-auto px-8 py-4 border border-white/20 text-cream rounded-full font-medium flex items-center justify-center hover:bg-white/5 transition-all">
              
              Lihat Data
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{
          opacity: 0
        }}
        animate={{
          opacity: 1
        }}
        transition={{
          delay: 1,
          duration: 1
        }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-cream-muted/50">
        
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-current to-transparent" />
      </motion.div>
    </section>);

}