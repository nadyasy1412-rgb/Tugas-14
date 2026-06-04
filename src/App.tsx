import React from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Stats } from './components/Stats';
import { Debate } from './components/Debate';
import { Perspectives } from './components/Perspectives';
import { Timeline } from './components/Timeline';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';
export function App() {
  return (
    <div className="min-h-screen bg-navy-950 text-cream selection:bg-accent-cyan/30 selection:text-white font-sans overflow-x-hidden">
      <Navigation />

      <main>
        <Hero />
        <Stats />
        <Debate />
        <Perspectives />
        <Timeline />
        <CTA />
      </main>

      <Footer />
    </div>);

}