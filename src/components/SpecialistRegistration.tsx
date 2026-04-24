import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, Send, Upload, FileText, Briefcase, GraduationCap, Award } from 'lucide-react';

interface SpecialistRegistrationProps {
  onBack: () => void;
}

export default function SpecialistRegistration({ onBack }: SpecialistRegistrationProps) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-brand-surface flex items-center justify-center p-6">
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white p-12 rounded-[3.5rem] shadow-xl text-center max-w-lg border border-brand-border"
        >
          <div className="w-20 h-20 bg-emerald-50 text-brand-primary rounded-full flex items-center justify-center mx-auto mb-8 border border-emerald-100">
            <Send size={32} />
          </div>
          <h2 className="text-3xl font-light mb-4 font-serif italic text-brand-primary">Cerere Trimisă!</h2>
          <p className="text-brand-muted font-medium mb-10 text-sm leading-relaxed">
            Echipa noastră de administratori va verifica documentele încărcate și te va contacta în cel mai scurt timp pentru confirmare.
          </p>
          <button 
            onClick={onBack}
            className="bg-brand-primary text-white px-12 py-4 rounded-xl font-bold text-[10px] uppercase tracking-[0.2em] hover:bg-opacity-90 transition-all"
          >
            Înapoi la Platformă
          </button>
        </motion.div>
      </div>
    );
  }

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
          <ChevronLeft size={16} /> Renunță
        </button>
      </header>

      <main className="flex-1 p-8 lg:p-16 max-w-4xl mx-auto w-full">
        <div className="bg-white rounded-[3.5rem] p-10 md:p-16 border border-brand-border shadow-sm">
          <header className="mb-14">
            <span className="text-[10px] font-bold text-brand-secondary uppercase tracking-[0.3em] mb-2 block">Parteneriat Profesional</span>
            <h1 className="font-serif text-5xl font-light text-brand-primary mb-6 italic tracking-tight">Înscriere Specialist</h1>
            <p className="text-brand-muted text-sm font-medium leading-relaxed max-w-xl">
              Toate acreditările sunt verificate manual pentru a asigura calitatea serviciilor oferite în ecosistemul Prime Cuts Genetics.
            </p>
          </header>

          <form onSubmit={handleSubmit} className="space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-[9px] font-bold uppercase tracking-[0.2em] text-brand-secondary ml-1">Nume Complet</label>
                <input required type="text" className="w-full bg-brand-surface border border-brand-border rounded-xl p-4 text-sm font-medium focus:ring-1 focus:ring-brand-primary focus:border-brand-primary outline-none transition-all" placeholder="Ex: Dr. Ioan Vasilescu" />
              </div>
              <div className="space-y-3">
                <label className="text-[9px] font-bold uppercase tracking-[0.2em] text-brand-secondary ml-1">Meserie / Categorie</label>
                <select required className="w-full bg-brand-surface border border-brand-border rounded-xl p-4 text-sm font-medium focus:ring-1 focus:ring-brand-primary focus:border-brand-primary outline-none transition-all">
                  <option value="">Alege categoria...</option>
                  <option value="vet">Medic Veterinar</option>
                  <option value="zoo">Inginer Zootehnist</option>
                  <option value="ai">Operator AI</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-[9px] font-bold uppercase tracking-[0.2em] text-brand-secondary ml-1">Nr. Licență / Autorizare</label>
                <div className="relative">
                  <Award className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-muted opacity-50" size={16} />
                  <input required type="text" className="w-full bg-brand-surface border border-brand-border rounded-xl p-4 pl-12 text-sm font-medium focus:ring-1 focus:ring-brand-primary focus:border-brand-primary outline-none transition-all" placeholder="Ex: VET-99210" />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-[9px] font-bold uppercase tracking-[0.2em] text-brand-secondary ml-1">Localitate Principală</label>
                <input required type="text" className="w-full bg-brand-surface border border-brand-border rounded-xl p-4 text-sm font-medium focus:ring-1 focus:ring-brand-primary focus:border-brand-primary outline-none transition-all" placeholder="Ex: Sibiu" />
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-[9px] font-bold uppercase tracking-[0.2em] text-brand-secondary ml-1">Facultate / Curs absolvit</label>
              <div className="relative">
                <GraduationCap className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-muted opacity-50" size={18} />
                <input required type="text" className="w-full bg-brand-surface border border-brand-border rounded-xl p-4 pl-12 text-sm font-medium focus:ring-1 focus:ring-brand-primary focus:border-brand-primary outline-none transition-all" placeholder="Ex: FMV Cluj-Napoca" />
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-[9px] font-bold uppercase tracking-[0.2em] text-brand-secondary ml-1">Documente Atestatoare (DIPLOMĂ / LICENȚĂ)</label>
              <div className="border border-dashed border-brand-border bg-brand-surface rounded-[2rem] p-12 text-center hover:bg-white transiton-all cursor-pointer group">
                <Upload className="mx-auto text-brand-muted group-hover:text-brand-primary transition-colors mb-4 opacity-40 group-hover:opacity-100" size={32} />
                <p className="font-bold text-[10px] text-brand-muted uppercase tracking-widest">Încarcă documentele necesare</p>
                <p className="text-[9px] text-brand-muted mt-2 opacity-60">PDF, JPG sau PNG (Max 10MB)</p>
              </div>
            </div>

            <button type="submit" className="w-full bg-brand-primary text-white py-5 rounded-xl font-bold text-[10px] tracking-[0.25em] hover:bg-opacity-95 hover:shadow-lg transition-all uppercase">
              TRIMITE SOLICITAREA DE ACCES
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
