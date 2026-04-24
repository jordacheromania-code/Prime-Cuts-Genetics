import { motion } from 'motion/react';
import { ChevronRight, Dna } from 'lucide-react';

interface LandingPageProps {
  onEnter: () => void;
}

export default function LandingPage({ onEnter }: LandingPageProps) {
  return (
    <div className="relative min-h-screen overflow-hidden flex flex-col items-center justify-center bg-brand-primary text-brand-surface px-6">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <pattern id="grid" width="12" height="12" patternUnits="userSpaceOnUse">
            <path d="M 12 0 L 0 0 0 12" fill="none" stroke="currentColor" strokeWidth="0.3" />
          </pattern>
          <rect width="100" height="100" fill="url(#grid)" />
        </svg>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="z-10 text-center max-w-4xl"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="inline-block mb-10"
        >
          <Dna size={70} className="text-brand-secondary" />
        </motion.div>
        
        <h1 className="font-serif text-6xl md:text-8xl font-light mb-8 tracking-tighter leading-none italic">
          PRIME CUTS<br />
          <span className="text-brand-secondary not-italic font-display font-medium">GENETICS</span>
        </h1>
        
        <p className="font-sans text-lg md:text-xl font-light mb-14 max-w-2xl mx-auto opacity-70 leading-relaxed tracking-wide">
          Excelență în genetică bovină și servicii profesionale integrate pentru ecosistemul zootehnic modern.
        </p>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onEnter}
          className="group relative inline-flex items-center gap-4 bg-brand-secondary text-brand-surface px-12 py-5 rounded-full font-bold text-lg transition-all hover:bg-[#8D7554] cursor-pointer uppercase tracking-[0.2em]"
        >
          INTRĂ
          <ChevronRight className="group-hover:translate-x-1 transition-transform" size={20} />
        </motion.button>
      </motion.div>

      <div className="absolute bottom-10 left-10 text-xs font-mono opacity-50 uppercase tracking-widest hidden md:block">
        © 2026 Prime Cuts / Premium Bovine Solutions
      </div>
      
      <div className="absolute bottom-10 right-10 flex gap-6 text-xs font-mono opacity-50 uppercase tracking-widest hidden md:block">
        <span>Optimization: Ultra</span>
        <span>Standard: Global</span>
      </div>
    </div>
  );
}
