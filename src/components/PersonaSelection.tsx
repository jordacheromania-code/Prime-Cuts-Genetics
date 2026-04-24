import { motion } from 'motion/react';
import { 
  User, 
  Users, 
  Building2, 
  Stethoscope, 
  Wrench, 
  Briefcase,
  PhoneCall,
  Search,
  Star,
  MapPin,
  ArrowRight
} from 'lucide-react';
import { UserCategory, SpecialistType } from '../types';

interface PersonaSelectionProps {
  onSelectCategory: (category: UserCategory) => void;
  onCallSpecialist: (type: SpecialistType) => void;
  onOpenRegistration: () => void;
}

const categories = [
  { id: 'FERMIER', label: 'FERMIER', icon: User, description: 'Gestionare fermă și genetică' },
  { id: 'ASOCIATIE_TAURINE', label: 'ASOCIAȚIE TAURINE', icon: Users, description: 'Registru genealogic și suport' },
  { id: 'COOPERATIVA_TAURINE', label: 'COOPERATIVĂ TAURINE', icon: Building2, description: 'Achiziții și vânzări colective' },
  { id: 'MEDIC_VETERINAR', label: 'MEDIC VETERINAR', icon: Stethoscope, description: 'Sănătate și tratamente' },
  { id: 'INGINER_ZOOTEHNIST', label: 'INGINER ZOOTEHNIST', icon: Wrench, description: 'Management zootehnic' },
  { id: 'PROPRIETAR_FERMA', label: 'PROPRIETAR FERMĂ', icon: Briefcase, description: 'Analiză business și investiții' },
];

const specialistActions = [
  { id: 'VETERINAR', label: 'CHEAMĂ UN VETERINAR', icon: Stethoscope, color: 'bg-blue-50 text-blue-700 border-blue-200' },
  { id: 'ZOOTEHNIST', label: 'CHEAMĂ UN ZOOTEHNIST', icon: Wrench, color: 'bg-green-50 text-green-700 border-green-200' },
  { id: 'OPERATOR_AI', label: 'CHEAMĂ UN OPERATOR AI', icon: Search, color: 'bg-orange-50 text-orange-700 border-orange-200' },
];

export default function PersonaSelection({ onSelectCategory, onCallSpecialist, onOpenRegistration }: PersonaSelectionProps) {
  return (
    <div className="min-h-screen bg-brand-surface flex flex-col font-sans">
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-center px-10 py-6 border-b border-brand-border bg-white gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-primary rounded-full flex items-center justify-center">
            <div className="w-4 h-4 border-2 border-white rounded-sm rotate-45"></div>
          </div>
          <span className="text-xl font-bold tracking-tight text-brand-primary font-serif italic uppercase">PRIME CUTS GENETICS</span>
        </div>
        <nav className="flex gap-8 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-muted">
          <a href="#" className="hover:text-brand-primary transition-colors">Genetica</a>
          <a href="#" className="hover:text-brand-primary transition-colors">Tehnologie</a>
          <a href="#" className="hover:text-brand-primary transition-colors">Suport</a>
          <button className="px-5 py-2 bg-brand-primary text-white rounded-full text-[10px] tracking-widest font-bold">CONTUL MEU</button>
        </nav>
      </header>

      <main className="flex-1 flex flex-col lg:flex-row p-8 lg:p-12 gap-8 lg:gap-12 overflow-hidden max-w-[1440px] mx-auto w-full">
        {/* Left Section: Identity Selection */}
        <div className="flex-[1.4] flex flex-col">
          <div className="mb-8">
            <span className="text-[10px] font-bold text-brand-secondary uppercase tracking-[0.3em]">Ecosistem Profesional</span>
            <h1 className="text-5xl font-light text-brand-text mt-2">
              SUNT <span className="font-serif italic text-brand-primary">...</span>
            </h1>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
            {categories.map((cat, index) => {
              const Icon = cat.icon;
              const isLast = index === categories.length - 1;
              return (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => onSelectCategory(cat.id as UserCategory)}
                  className={`group p-8 rounded-3xl border transition-all cursor-pointer flex flex-col justify-between ${
                    isLast 
                    ? 'bg-brand-primary text-white border-brand-primary' 
                    : 'bg-white border-brand-border hover:border-brand-primary hover:shadow-lg'
                  }`}
                >
                  <div className={`text-4xl mb-6 ${isLast ? '' : 'grayscale group-hover:grayscale-0 transition-all'}`}>
                    {cat.id === 'FERMIER' && '🚜'}
                    {cat.id === 'ASOCIATIE_TAURINE' && '🏛️'}
                    {cat.id === 'COOPERATIVA_TAURINE' && '🤝'}
                    {cat.id === 'MEDIC_VETERINAR' && '🩺'}
                    {cat.id === 'INGINER_ZOOTEHNIST' && '📊'}
                    {cat.id === 'PROPRIETAR_FERMA' && '🏡'}
                  </div>
                  <div>
                    <h3 className={`font-bold text-xl uppercase tracking-tight ${isLast ? 'text-white' : ''}`}>{cat.label}</h3>
                    <p className={`text-[10px] uppercase tracking-widest mt-2 ${isLast ? 'text-emerald-100 opacity-70' : 'text-brand-muted'}`}>
                      {cat.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Right Section: FarmCall 24/24 */}
        <div className="flex-1 flex flex-col">
          <div className="mb-4">
            <span className="text-[10px] font-bold text-brand-secondary uppercase tracking-[0.3em]">Servicii Rapide</span>
            <h2 className="text-4xl font-light text-brand-text mt-2 italic font-serif">FarmCall 24/24</h2>
          </div>
          
          <p className="text-[11px] text-brand-muted font-medium mb-8 leading-relaxed italic">
            Platformă de tip marketplace unde poți solicita contra-cost serviciul necesar direct la ferma ta. Selectează specialistul dorit din baza noastră de date, vizualizează tarifele și rating-ul, apoi "cheamă" expertul cu un singur click. Un proces rapid și transparent, inspirat de modelul Uber/Bolt.
          </p>

          <div className="bg-[#F1F1EB] rounded-[2.5rem] p-8 border border-brand-border flex-1 flex flex-col gap-5">
            {specialistActions.map((action) => {
              const Icon = action.id === 'VETERINAR' ? '🚑' : action.id === 'ZOOTEHNIST' ? '📋' : '🧪';
              const iconBg = action.id === 'VETERINAR' ? 'bg-red-50 text-red-600' : action.id === 'ZOOTEHNIST' ? 'bg-blue-50 text-blue-600' : 'bg-emerald-50 text-emerald-600';
              const badge = action.id === 'VETERINAR' ? '12 Disponibili' : action.id === 'ZOOTEHNIST' ? '8 Disponibili' : 'Ocupat: 20 min';

              return (
                <button
                  key={action.id}
                  onClick={() => onCallSpecialist(action.id as SpecialistType)}
                  className="bg-white p-6 rounded-2xl flex items-center gap-5 border border-brand-border shadow-sm cursor-pointer hover:bg-stone-50 transition-colors text-left"
                >
                  <div className={`w-16 h-16 ${iconBg} rounded-full flex items-center justify-center text-3xl shrink-0`}>
                    {Icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center mb-1">
                      <h4 className="font-bold text-xs uppercase tracking-widest">
                        {action.id === 'VETERINAR' ? 'Medic Veterinar' : action.id === 'ZOOTEHNIST' ? 'Inginer Zootehnist' : 'Operator AI'}
                      </h4>
                      <span className={`text-[9px] px-2 py-1 rounded-full font-bold uppercase tracking-tighter ${action.id === 'OPERATOR_AI' ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'}`}>
                        {badge}
                      </span>
                    </div>
                    <p className="text-[11px] text-brand-muted font-medium truncate">
                      {action.id === 'VETERINAR' && 'Intervenții chirurgicale și urgențe'}
                      {action.id === 'ZOOTEHNIST' && 'Optimizare furajare și selecție'}
                      {action.id === 'OPERATOR_AI' && 'Inseminări și transfer embrionar'}
                    </p>
                  </div>
                  <ArrowRight size={16} className="text-brand-muted shrink-0" />
                </button>
              );
            })}

            {/* Specialist Registration Call-to-Action */}
            <div className="mt-auto p-8 bg-brand-primary rounded-3xl text-white">
              <h4 className="font-serif italic text-xl leading-tight mb-3">Vrei să devii partener autorizat?</h4>
              <p className="text-[10px] opacity-70 uppercase tracking-[0.2em] mb-6">DIPLOMĂ / LICENȚĂ / ACREDITARE</p>
              <button 
                onClick={onOpenRegistration}
                className="w-full py-4 bg-brand-secondary text-white rounded-xl text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#8D7554] transition-colors"
              >
                APLICĂ PENTRU ÎNSCRIERE
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Footer Bar */}
      <footer className="px-10 py-6 border-t border-brand-border flex flex-col md:flex-row justify-between items-center bg-white text-[10px] font-bold text-brand-secondary uppercase tracking-[0.2em] gap-4">
        <span>© 2026 Prime Cuts Genetics • Romania</span>
        <div className="flex flex-wrap justify-center gap-6">
          <span className="cursor-pointer hover:text-brand-primary">Termeni și Condiții</span>
          <span className="cursor-pointer hover:text-brand-primary">Politica de Confidențialitate</span>
          <span className="text-brand-primary">Contact Rapid: 0800-BOVINA</span>
        </div>
      </footer>
    </div>
  );
}
