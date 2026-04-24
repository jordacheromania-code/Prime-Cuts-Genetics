import { motion } from 'motion/react';
import { Specialist, SpecialistType } from '../types';
import { Star, MapPin, ChevronLeft, Phone, Mail, Award } from 'lucide-react';

interface SpecialistListProps {
  type: SpecialistType;
  onBack: () => void;
}

// Mock data for specialists
const MOCK_SPECIALISTS: Specialist[] = [
  {
    id: '1',
    name: 'Dr. Andrei Popescu',
    type: 'VETERINAR',
    rating: 4.9,
    location: 'Sibiu, RO',
    bio: 'Peste 15 ani experiență în bovine de carne și lapte.',
    licenseNumber: 'VET-123456'
  },
  {
    id: '2',
    name: 'Ing. Elena Ionescu',
    type: 'ZOOTEHNIST',
    rating: 4.8,
    location: 'Brașov, RO',
    bio: 'Expert în managementul nutriției și ameliorare genetică.',
    licenseNumber: 'ZOO-789012'
  },
  {
    id: '3',
    name: 'Marius Stan',
    type: 'OPERATOR_AI',
    rating: 5.0,
    location: 'Arad, RO',
    bio: 'Certificat internațional pentru inseminare artificială.',
    licenseNumber: 'AI-456123'
  },
];

export default function SpecialistList({ type, onBack }: SpecialistListProps) {
  const filtered = MOCK_SPECIALISTS.filter(s => s.type === type);

  return (
    <div className="min-h-screen bg-brand-surface flex flex-col font-sans">
      <header className="px-10 py-6 border-b border-brand-border bg-white flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-brand-primary rounded-full flex items-center justify-center">
            <div className="w-3 h-3 border border-white rounded-sm rotate-45"></div>
          </div>
          <span className="text-lg font-bold tracking-tight text-brand-primary font-serif italic uppercase">PRIME CUTS</span>
        </div>
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-brand-muted font-bold text-[10px] uppercase tracking-widest hover:text-brand-primary transition-all"
        >
          <ChevronLeft size={16} /> Înapoi
        </button>
      </header>

      <main className="flex-1 p-8 lg:p-12 max-w-5xl mx-auto w-full">
        <div className="mb-12">
          <span className="text-[10px] font-bold text-brand-secondary uppercase tracking-[0.3em]">Specialiști Autorizați</span>
          <h1 className="text-4xl font-light text-brand-text mt-2 italic font-serif">
            {type === 'VETERINAR' ? 'Medici Veterinari' : type === 'ZOOTEHNIST' ? 'Ingineri Zootehniști' : 'Operatori AI'}
          </h1>
        </div>

        <div className="space-y-6">
          {filtered.length > 0 ? (
            filtered.map((specialist, index) => (
              <motion.div
                key={specialist.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-[2.5rem] border border-brand-border shadow-sm flex flex-col md:flex-row gap-8 items-start md:items-center hover:shadow-md transition-shadow"
              >
                <div className="w-24 h-24 bg-brand-surface rounded-full flex items-center justify-center text-3xl font-serif italic text-brand-primary border border-brand-border shrink-0">
                  {specialist.name.charAt(0)}
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-2">
                    <h3 className="text-2xl font-bold uppercase tracking-tight">{specialist.name}</h3>
                    <div className="flex items-center gap-1.5 bg-yellow-50 text-yellow-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-tighter">
                      <Star size={12} fill="currentColor" /> {specialist.rating}
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-5 text-[10px] uppercase tracking-[0.1em] font-bold text-brand-muted mb-4 opacity-80">
                    <div className="flex items-center gap-1.5">
                      <MapPin size={14} className="text-brand-secondary" /> {specialist.location}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Award size={14} className="text-brand-secondary" /> Licență: {specialist.licenseNumber}
                    </div>
                  </div>
                  
                  <p className="text-sm text-brand-muted mb-6 max-w-xl font-medium leading-relaxed">"{specialist.bio}"</p>

                  <div className="flex gap-4">
                    <button className="flex-1 md:flex-none flex items-center justify-center gap-3 bg-brand-primary text-white px-10 py-4 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-opacity-95 transition-all">
                      <Phone size={16} /> Contact
                    </button>
                    <button className="flex-1 md:flex-none flex items-center justify-center gap-3 border border-brand-border px-10 py-4 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-brand-surface transition-all">
                      <Mail size={16} /> Mesaj
                    </button>
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="bg-white p-16 rounded-[3rem] text-center border-2 border-dashed border-brand-border">
              <p className="text-brand-muted font-bold uppercase tracking-widest text-xs">Momentan nu există specialiști disponibili.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
