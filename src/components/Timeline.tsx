import React from 'react';
import { motion } from 'framer-motion';
export function Timeline() {
  const events = [
  {
    year: '2020',
    title: 'Era Pra-Disrupsi',
    description:
    'Pendidikan online mulai dinormalisasi karena pandemi, namun struktur gelar tradisional masih sangat dominan.'
  },
  {
    year: '2022',
    title: 'Kejutan ChatGPT',
    description:
    'Peluncuran model bahasa besar yang memicu kepanikan akademik terkait plagiarisme dan esai buatan mesin.'
  },
  {
    year: '2024',
    title: 'Adaptasi & Integrasi',
    description:
    'Universitas progresif mulai memasukkan AI literacy ke dalam kurikulum wajib, bukan lagi melarangnya.'
  },
  {
    year: '2030',
    title: 'Gelar Mikro & Personalisasi',
    description:
    'Prediksi: Pergeseran masif dari gelar 4 tahun menuju micro-credentials yang dipandu sepenuhnya oleh AI tutor.'
  }];

  return (
    <section
      id="timeline"
      className="py-24 md:py-32 bg-navy-900/30 relative border-y border-white/5">
      
      <div className="max-w-3xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16 md:mb-24">
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4">
            Garis Waktu Disrupsi
          </h2>
          <p className="text-cream-muted text-lg">
            Bagaimana kita sampai di titik ini, dan ke mana arah selanjutnya.
          </p>
        </div>

        <div className="relative border-l border-white/10 ml-4 md:ml-0 md:border-l-0">
          {/* Desktop Center Line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2" />

          <div className="space-y-12 md:space-y-24">
            {events.map((event, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={index}
                  initial={{
                    opacity: 0,
                    y: 20
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0
                  }}
                  viewport={{
                    once: true,
                    margin: '-100px'
                  }}
                  transition={{
                    duration: 0.6
                  }}
                  className={`relative flex flex-col md:flex-row items-start md:items-center ${isEven ? 'md:flex-row-reverse' : ''}`}>
                  
                  {/* Timeline Dot */}
                  <div className="absolute left-[-21px] md:left-1/2 md:-translate-x-1/2 w-10 h-10 rounded-full bg-navy-950 border-4 border-white/10 flex items-center justify-center z-10">
                    <div className="w-2 h-2 rounded-full bg-accent-cyan" />
                  </div>

                  {/* Content */}
                  <div
                    className={`ml-8 md:ml-0 md:w-1/2 ${isEven ? 'md:pl-16' : 'md:pr-16 text-left md:text-right'}`}>
                    
                    <span className="text-accent-cyan font-serif text-xl italic mb-2 block">
                      {event.year}
                    </span>
                    <h3 className="text-2xl font-bold mb-3">{event.title}</h3>
                    <p className="text-cream-muted leading-relaxed">
                      {event.description}
                    </p>
                  </div>
                </motion.div>);

            })}
          </div>
        </div>
      </div>
    </section>);

}