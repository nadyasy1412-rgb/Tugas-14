import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, BookOpen, CheckCircle2 } from 'lucide-react';
export function Debate() {
  const aiClaims = [
  'Belajar mandiri 10x lebih cepat dengan tutor personal 24/7.',
  'Akses pengetahuan global tanpa biaya kuliah selangit.',
  'Kurikulum dinamis yang update real-time sesuai tren industri.',
  'Fokus pada skill praktis, bukan sekadar teori hafalan.'];

  const kampusClaims = [
  'Sertifikasi dan gelar yang diakui secara legal & institusional.',
  'Jaringan alumni dan komunitas yang membuka pintu karier.',
  'Pembentukan karakter, etika, dan kedewasaan emosional.',
  'Fasilitas fisik: lab, perpustakaan, dan ruang kolaborasi.'];

  return (
    <section id="debate" className="py-24 md:py-32 bg-navy-900/50 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16 md:mb-24">
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">
            Dua Sisi Mata Uang
          </h2>
          <p className="text-cream-muted max-w-2xl mx-auto text-lg">
            Perdebatan bukan lagi tentang siapa yang lebih baik, tapi bagaimana
            keduanya akan mendefinisikan ulang makna "belajar".
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          {/* AI Column */}
          <motion.div
            initial={{
              opacity: 0,
              x: -30
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.8
            }}
            className="glass-panel p-8 md:p-12 rounded-3xl relative overflow-hidden group">
            
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent-cyan/10 rounded-full blur-[80px] group-hover:bg-accent-cyan/20 transition-colors duration-700" />

            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-accent-cyan/10 flex items-center justify-center mb-8 border border-accent-cyan/20">
                <Cpu className="text-accent-cyan" size={28} />
              </div>
              <h3 className="text-2xl md:text-3xl font-serif font-bold mb-8">
                Argumen AI
              </h3>

              <ul className="space-y-6">
                {aiClaims.map((claim, idx) =>
                <li key={idx} className="flex items-start gap-4">
                    <CheckCircle2
                    className="text-accent-cyan shrink-0 mt-1"
                    size={20} />
                  
                    <span className="text-cream-muted leading-relaxed">
                      {claim}
                    </span>
                  </li>
                )}
              </ul>
            </div>
          </motion.div>

          {/* Kampus Column */}
          <motion.div
            initial={{
              opacity: 0,
              x: 30
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.8
            }}
            className="glass-panel p-8 md:p-12 rounded-3xl relative overflow-hidden group">
            
            <div className="absolute top-0 left-0 w-64 h-64 bg-accent-amber/10 rounded-full blur-[80px] group-hover:bg-accent-amber/20 transition-colors duration-700" />

            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-accent-amber/10 flex items-center justify-center mb-8 border border-accent-amber/20">
                <BookOpen className="text-accent-amber" size={28} />
              </div>
              <h3 className="text-2xl md:text-3xl font-serif font-bold mb-8">
                Argumen Kampus
              </h3>

              <ul className="space-y-6">
                {kampusClaims.map((claim, idx) =>
                <li key={idx} className="flex items-start gap-4">
                    <CheckCircle2
                    className="text-accent-amber shrink-0 mt-1"
                    size={20} />
                  
                    <span className="text-cream-muted leading-relaxed">
                      {claim}
                    </span>
                  </li>
                )}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>);

}