import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
export function Perspectives() {
  const testimonials = [
  {
    quote:
    'Saya belajar coding lebih banyak dari AI dalam 3 bulan dibandingkan 4 semester di kelas. Tapi saya tetap butuh ijazah untuk lolos seleksi HRD.',
    name: 'Dimas Pratama',
    role: 'Mahasiswa Ilmu Komputer',
    image:
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=400&h=400&fit=crop'
  },
  {
    quote:
    'AI tidak akan menggantikan dosen. Tapi dosen yang menggunakan AI akan menggantikan dosen yang menolak beradaptasi.',
    name: 'Dr. Sarah Wijaya',
    role: 'Guru Besar & Peneliti',
    image:
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&h=400&fit=crop'
  },
  {
    quote:
    'Kami mulai berhenti melihat nama kampus. Jika kandidat punya portofolio kuat hasil kolaborasi dengan AI, mereka yang kami rekrut.',
    name: 'Budi Santoso',
    role: 'VP of Engineering, Tech Startup',
    image:
    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400&h=400&fit=crop'
  }];

  return (
    <section id="perspectives" className="py-24 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-16 md:mb-24">
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4">
            Suara dari Lapangan
          </h2>
          <p className="text-cream-muted max-w-2xl text-lg">
            Perspektif mereka yang berada di garis depan transformasi
            pendidikan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, index) =>
          <motion.div
            key={index}
            initial={{
              opacity: 0,
              y: 30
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
              delay: index * 0.2
            }}
            className="glass-panel p-8 rounded-2xl flex flex-col h-full">
            
              <Quote className="text-white/20 mb-6" size={32} />
              <p className="text-lg leading-relaxed mb-8 flex-grow font-serif italic">
                "{item.quote}"
              </p>

              <div className="flex items-center gap-4 mt-auto pt-6 border-t border-white/10">
                <img
                src={item.image}
                alt={item.name}
                className="w-12 h-12 rounded-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
              
                <div>
                  <h4 className="font-medium text-cream">{item.name}</h4>
                  <p className="text-sm text-cream-muted">{item.role}</p>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}