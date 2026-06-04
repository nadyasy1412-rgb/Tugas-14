import React from 'react';
import { Twitter, Linkedin, Youtube } from 'lucide-react';
export function Footer() {
  return (
    <footer className="relative border-t border-white/5 glass-panel">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Left: Logo */}
          <div className="flex-shrink-0">
            <a
              href="#home"
              className="text-2xl font-serif font-bold tracking-tight flex items-center gap-2">
              
              Kampus<span className="text-accent-cyan">.AI</span>
            </a>
          </div>

          {/* Middle: Nav */}
          <nav className="flex flex-wrap justify-center gap-6 text-sm font-medium text-cream-muted">
            <a href="#home" className="hover:text-cream transition-colors">
              Beranda
            </a>
            <a href="#stats" className="hover:text-cream transition-colors">
              Isu
            </a>
            <a
              href="#perspectives"
              className="hover:text-cream transition-colors">
              
              Perspektif
            </a>
            <a href="#timeline" className="hover:text-cream transition-colors">
              Data
            </a>
            <a href="#cta" className="hover:text-cream transition-colors">
              Diskusi
            </a>
          </nav>

          {/* Right: Socials */}
          <div className="flex items-center gap-4 text-cream-muted">
            <a
              href="#"
              className="hover:text-accent-cyan transition-colors p-2 rounded-full hover:bg-white/5">
              
              <Twitter size={20} />
            </a>
            <a
              href="#"
              className="hover:text-accent-cyan transition-colors p-2 rounded-full hover:bg-white/5">
              
              <Linkedin size={20} />
            </a>
            <a
              href="#"
              className="hover:text-accent-amber transition-colors p-2 rounded-full hover:bg-white/5">
              
              <Youtube size={20} />
            </a>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 text-center text-sm text-cream-muted/60">
          <p>
            © 2026 Kampus.AI · Dibuat dengan ❤️ untuk masa depan pendidikan.
          </p>
        </div>
      </div>
    </footer>);

}