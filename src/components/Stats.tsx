import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView, useSpring, useTransform } from 'framer-motion';
function AnimatedNumber({
  value,
  suffix = '',
  prefix = ''




}: {value: number;suffix?: string;prefix?: string;}) {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: '-100px'
  });
  const spring = useSpring(0, {
    duration: 2000,
    bounce: 0
  });
  const display = useTransform(spring, (current) => Math.round(current));
  useEffect(() => {
    if (isInView) {
      spring.set(value);
    }
  }, [isInView, spring, value]);
  return (
    <span ref={ref} className="inline-flex">
      {prefix}
      <motion.span>{display}</motion.span>
      {suffix}
    </span>);

}
export function Stats() {
  const stats = [
  {
    value: 73,
    suffix: '%',
    label: 'Mahasiswa',
    description:
    'Pernah menggunakan AI generatif untuk menyelesaikan tugas kuliah.'
  },
  {
    value: 150,
    prefix: 'Rp ',
    suffix: 'jt',
    label: 'Biaya Rata-rata',
    description:
    'Estimasi biaya pendidikan S1 di Indonesia yang terus meningkat.'
  },
  {
    value: 40,
    suffix: '%',
    label: 'Pekerjaan Rentan',
    description:
    'Pekerjaan lulusan baru yang berisiko tinggi digantikan oleh otomasi AI.'
  },
  {
    value: 2030,
    label: 'Titik Balik',
    description:
    'Tahun prediksi WEF di mana gelar tradisional mulai kehilangan relevansi utamanya.'
  }];

  return (
    <section
      id="stats"
      className="py-24 md:py-32 relative border-t border-white/5">
      
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-16 md:mb-24">
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4">
            Realita di Lapangan
          </h2>
          <p className="text-cream-muted max-w-2xl text-lg">
            Angka tidak berbohong. Lanskap pendidikan tinggi sedang mengalami
            disrupsi terbesar sejak revolusi industri.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) =>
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
              margin: '-50px'
            }}
            transition={{
              duration: 0.6,
              delay: index * 0.1
            }}
            className="flex flex-col">
            
              <div className="text-5xl md:text-6xl font-serif font-bold text-white mb-2 tracking-tight">
                <AnimatedNumber
                value={stat.value}
                prefix={stat.prefix}
                suffix={stat.suffix} />
              
              </div>
              <div className="text-accent-amber font-medium mb-3 text-sm uppercase tracking-wider">
                {stat.label}
              </div>
              <p className="text-cream-muted leading-relaxed text-sm md:text-base">
                {stat.description}
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}