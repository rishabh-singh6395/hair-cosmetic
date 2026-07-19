import React, { useState } from 'react';
import { Mail, ArrowRight } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer id="app-footer" className="bg-primary text-surface py-16 md:py-24 border-t border-editorial">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Newsletter & Editorial Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-surface/10">
          <div className="lg:col-span-5 space-y-4">
            <h3 className="font-serif text-2xl tracking-tight text-surface font-light">The Luminous Journal</h3>
            <p className="text-surface/70 text-xs max-w-sm font-serif leading-relaxed">
              Subscribe to receive our clinical formulations, hair science journals, and exclusive editorial announcements.
            </p>
          </div>
          
          <div className="lg:col-span-7 flex flex-col justify-center">
            {subscribed ? (
              <div id="newsletter-success" className="text-surface/90 text-[10px] font-bold tracking-super uppercase">
                FORMULA REGISTERED. Welcome to the Luminous Editorial circle.
              </div>
            ) : (
              <form id="newsletter-form" onSubmit={handleSubmit} className="relative max-w-md w-full">
                <input
                  type="email"
                  placeholder="ENTER YOUR EMAIL"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-transparent border-b border-surface/30 py-3 pr-10 text-[10px] font-bold tracking-editorial text-surface placeholder-surface/40 focus:outline-none focus:border-surface transition-colors"
                  required
                />
                <button
                  type="submit"
                  className="absolute right-0 top-1/2 -translate-y-1/2 text-surface/60 hover:text-surface transition-colors cursor-pointer"
                  aria-label="Subscribe"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Navigation Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-16 text-[9px] font-bold tracking-editorial text-surface/60">
          <div className="space-y-4">
            <h4 className="text-surface font-serif text-xs font-light mb-6 tracking-tight">Formulas</h4>
            <ul className="space-y-3">
              <li><button className="hover:text-surface transition-colors text-left cursor-pointer uppercase">REVITALIZING CLEANSE</button></li>
              <li><button className="hover:text-surface transition-colors text-left cursor-pointer uppercase">MOISTURE SURGE</button></li>
              <li><button className="hover:text-surface transition-colors text-left cursor-pointer uppercase">VOLUME INFUSION</button></li>
              <li><button className="hover:text-surface transition-colors text-left cursor-pointer uppercase">LUSTRE HAIR OIL</button></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-surface font-serif text-xs font-light mb-6 tracking-tight">Editorial</h4>
            <ul className="space-y-3">
              <li><button className="hover:text-surface transition-colors text-left cursor-pointer uppercase">HAIR PHILOSOPHY</button></li>
              <li><button className="hover:text-surface transition-colors text-left cursor-pointer uppercase">CLINICAL STUDIES</button></li>
              <li><button className="hover:text-surface transition-colors text-left cursor-pointer uppercase">INGREDIENT GLOSSARY</button></li>
              <li><button className="hover:text-surface transition-colors text-left cursor-pointer uppercase">THE RITUALS</button></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-surface font-serif text-xs font-light mb-6 tracking-tight">Support</h4>
            <ul className="space-y-3">
              <li><button className="hover:text-surface transition-colors text-left cursor-pointer uppercase">CUSTOMER CARE</button></li>
              <li><button className="hover:text-surface transition-colors text-left cursor-pointer uppercase">SHIPPING & RETURNS</button></li>
              <li><button className="hover:text-surface transition-colors text-left cursor-pointer uppercase">STOCKISTS</button></li>
              <li><button className="hover:text-surface transition-colors text-left cursor-pointer uppercase">CONTACT</button></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-surface font-serif text-xs font-light mb-6 tracking-tight">Legal</h4>
            <ul className="space-y-3">
              <li><button className="hover:text-surface transition-colors text-left cursor-pointer uppercase">PRIVACY POLICY</button></li>
              <li><button className="hover:text-surface transition-colors text-left cursor-pointer uppercase">TERMS OF SERVICE</button></li>
              <li><button className="hover:text-surface transition-colors text-left cursor-pointer uppercase">ACCESSIBILITY</button></li>
              <li><button className="hover:text-surface transition-colors text-left cursor-pointer uppercase">ACCORD</button></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between pt-8 border-t border-surface/10 text-[9px] font-bold tracking-super text-surface/40">
          <p>© {new Date().getFullYear()} LUMINOUS HAIR. ALL RIGHTS RESERVED.</p>
          <p className="mt-4 md:mt-0">DESIGNED BY AURA EDITORIAL • LONDON</p>
        </div>

      </div>
    </footer>
  );
};
