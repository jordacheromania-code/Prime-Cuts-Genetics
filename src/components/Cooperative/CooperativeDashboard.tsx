import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  Users, 
  Truck, 
  Droplets, 
  ClipboardCheck, 
  FileSignature, 
  Wallet, 
  PieChart, 
  ShoppingCart, 
  Receipt, 
  ShieldCheck, 
  MessageSquare, 
  Target,
  Search,
  Plus,
  Upload,
  ChevronRight,
  Filter,
  MapPin,
  TrendingUp,
  BarChart3
} from 'lucide-react';
import { Member, CooperativeRoute, BulkPurchase } from '../../types';

interface CooperativeDashboardProps {
  onBack: () => void;
}

type CooperativeSection = 
  | 'OVERVIEW'
  | 'MEMBERS'
  | 'MILK_COLLECTION'
  | 'ANIMAL_DELIVERY'
  | 'CONTRACTS'
  | 'PAYMENTS'
  | 'PERFORMANCE'
  | 'LOGISTICS'
  | 'PURCHASING'
  | 'ACCOUNTING'
  | 'COMPLIANCE'
  | 'COMMUNICATION'
  | 'OPERATIONS';

export default function CooperativeDashboard({ onBack }: CooperativeDashboardProps) {
  const [activeSection, setActiveSection] = useState<CooperativeSection>('OVERVIEW');

  const sections = [
    { id: 'OVERVIEW', label: 'Tablou de Bord', shortLabel: 'Tablou', icon: BarChart3 },
    { id: 'MEMBERS', label: 'Membri & Ferme', shortLabel: 'Membri', icon: Users },
    { id: 'MILK_COLLECTION', label: 'Colectare Lapte', shortLabel: 'Lapte', icon: Droplets },
    { id: 'ANIMAL_DELIVERY', label: 'Livrare Animale', shortLabel: 'Animale', icon: Truck },
    { id: 'CONTRACTS', label: 'Contracte & Vânzări', shortLabel: 'Contracte', icon: FileSignature },
    { id: 'PAYMENTS', label: 'Plăți Membri', shortLabel: 'Plăți', icon: Wallet },
    { id: 'PERFORMANCE', label: 'Profitabilitate', shortLabel: 'Profit', icon: PieChart },
    { id: 'LOGISTICS', label: 'Logistică & Rute', shortLabel: 'Rute', icon: Truck },
    { id: 'PURCHASING', label: 'Achiziții Comune', shortLabel: 'Achiziții', icon: ShoppingCart },
    { id: 'ACCOUNTING', label: 'Facturare & Contabilitate', shortLabel: 'Contabil', icon: Receipt },
    { id: 'COMPLIANCE', label: 'Documente & Conformitate', shortLabel: 'Acte', icon: ShieldCheck },
    { id: 'COMMUNICATION', label: 'Comunicare', shortLabel: 'Mesaje', icon: MessageSquare },
    { id: 'OPERATIONS', label: 'Coordonare Operațională', shortLabel: 'Ops', icon: Target },
  ];

  return (
    <div className="min-h-screen bg-[#F0F2F5] flex flex-col font-sans">
      <header className="px-10 py-6 border-b border-brand-border bg-white flex items-center justify-between sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-brand-primary rounded-lg flex items-center justify-center">
            <TrendingUp size={18} className="text-white" />
          </div>
          <span className="text-lg font-bold tracking-tight text-brand-primary font-serif italic uppercase">PRIME CUTS • COOPERATIVĂ</span>
        </div>
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-brand-muted font-bold text-[10px] uppercase tracking-widest hover:text-brand-primary transition-all"
        >
          <ChevronLeft size={16} /> Portal Principal
        </button>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Navigation Sidebar */}
        <aside className="w-80 bg-white border-r border-brand-border overflow-y-auto hidden lg:block">
          <nav className="p-6 space-y-1">
            {sections.map((section) => {
              const Icon = section.icon;
              return (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id as CooperativeSection)}
                  className={`w-full flex items-center gap-3 px-5 py-4 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${
                    activeSection === section.id 
                    ? 'bg-brand-primary text-white shadow-lg' 
                    : 'text-brand-muted hover:bg-brand-surface hover:text-brand-text'
                  }`}
                >
                  <Icon size={18} />
                  {section.label}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Mobile Navigation */}
        <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-brand-border z-30 p-2 overflow-x-auto">
          <div className="flex gap-2">
            {sections.map((section) => {
              const Icon = section.icon;
              return (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id as CooperativeSection)}
                  className={`flex flex-col items-center justify-center min-w-[70px] p-2 rounded-lg transition-all ${
                    activeSection === section.id 
                    ? 'bg-brand-primary text-white' 
                    : 'text-brand-muted'
                  }`}
                >
                  <Icon size={18} />
                  <span className="text-[7px] font-bold uppercase tracking-widest mt-1">{section.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-8 lg:p-14 pb-32 lg:pb-14">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {activeSection === 'OVERVIEW' && <OverviewUI setSection={setActiveSection} />}
              {activeSection === 'MEMBERS' && <MembersUI />}
              {activeSection === 'MILK_COLLECTION' && <MilkUI />}
              {activeSection === 'PAYMENTS' && <PaymentsUI />}
              {activeSection === 'LOGISTICS' && <LogisticsUI />}
              {!['OVERVIEW', 'MEMBERS', 'MILK_COLLECTION', 'PAYMENTS', 'LOGISTICS'].includes(activeSection) && 
                <ComingSoonUI label={sections.find(s => s.id === activeSection)?.label || activeSection} />
              }
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

function OverviewUI({ setSection }: { setSection: (s: CooperativeSection) => void }) {
  return (
    <div className="space-y-12">
      <header>
        <span className="text-[10px] font-bold text-brand-primary uppercase tracking-[0.4em] mb-4 block">Coordonare Generală</span>
        <h1 className="text-5xl font-light text-brand-text italic font-serif">Management Cooperativă</h1>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-[2.5rem] border border-brand-border shadow-sm flex flex-col justify-between">
           <div className="flex justify-between items-start">
             <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center text-2xl">👨‍🌾</div>
             <span className="text-[9px] font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full uppercase">86% Capacitate</span>
           </div>
           <div className="mt-8">
             <h3 className="font-bold text-xs uppercase tracking-widest text-brand-muted">Membri Activi</h3>
             <p className="text-4xl font-serif italic text-brand-text mt-2">52 <span className="text-sm not-italic text-brand-muted">Ferme</span></p>
           </div>
           <button onClick={() => setSection('MEMBERS')} className="mt-8 text-[10px] font-bold uppercase tracking-widest text-brand-primary flex items-center gap-2">
             Vezi Listă <ChevronRight size={14} />
           </button>
        </div>

        <div className="bg-brand-primary p-8 rounded-[2.5rem] text-white shadow-xl flex flex-col justify-between">
           <div className="flex justify-between items-start">
             <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-2xl">🥛</div>
             <span className="text-[9px] font-bold text-emerald-300 bg-white/10 px-3 py-1 rounded-full uppercase">Producție Stabilă</span>
           </div>
           <div className="mt-8">
             <h3 className="font-bold text-xs uppercase tracking-widest opacity-60">Colectare Azi</h3>
             <p className="text-4xl font-serif italic mt-2">18,450 <span className="text-sm not-italic opacity-60">Litri</span></p>
           </div>
           <button onClick={() => setSection('MILK_COLLECTION')} className="mt-8 text-[10px] font-bold uppercase tracking-widest text-emerald-300 flex items-center gap-2">
             Detalii Colectare <ChevronRight size={14} />
           </button>
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] border border-brand-border shadow-sm flex flex-col justify-between">
           <div className="flex justify-between items-start">
             <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-full flex items-center justify-center text-2xl">🚛</div>
             <span className="text-[9px] font-bold text-orange-600 bg-orange-50 px-3 py-1 rounded-full uppercase">4 Rute Active</span>
           </div>
           <div className="mt-8">
             <h3 className="font-bold text-xs uppercase tracking-widest text-brand-muted">Rute Logistice</h3>
             <p className="text-4xl font-serif italic text-brand-text mt-2">12 <span className="text-sm not-italic text-brand-muted">Livrări programate</span></p>
           </div>
           <button onClick={() => setSection('LOGISTICS')} className="mt-8 text-[10px] font-bold uppercase tracking-widest text-brand-primary flex items-center gap-2">
             Management Rute <ChevronRight size={14} />
           </button>
        </div>
      </div>

      <div className="bg-white p-12 rounded-[3.5rem] border border-brand-border shadow-sm">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h3 className="text-2xl font-serif italic">Sincronizare Coordonare</h3>
            <p className="text-xs text-brand-muted font-bold uppercase tracking-widest mt-1">Încarcă rapoarte, contracte sau facturi pt integrare AI</p>
          </div>
          <button className="flex items-center gap-3 px-8 py-4 bg-brand-surface border border-brand-border rounded-2xl text-[10px] font-bold uppercase tracking-widest hover:bg-white transition-all shadow-sm">
            <Upload size={18} /> Procesează Document
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           <div className="p-8 bg-brand-surface rounded-3xl border border-brand-border">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] mb-4">Alerte Producție</h4>
              <div className="space-y-4">
                 <div className="flex items-center gap-3 text-xs bg-white p-3 rounded-xl border border-brand-border">
                    <div className="w-2 h-2 rounded-full bg-red-500"></div>
                    <p>Scădere colectare la "Ferma Stejarul" (-15%). Verifică status.</p>
                 </div>
                 <div className="flex items-center gap-3 text-xs bg-white p-3 rounded-xl border border-brand-border">
                    <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                    <p>Contractul cu ProceLact expiră în 10 zile. Re-negociază.</p>
                 </div>
              </div>
           </div>
           <div className="p-8 bg-brand-surface rounded-3xl border border-brand-border flex items-center justify-center text-center">
              <div>
                <Target className="mx-auto text-brand-muted mb-4 opacity-50" size={32} />
                <p className="text-sm font-bold opacity-60 uppercase tracking-widest leading-relaxed">
                  Planificare Automată activă pentru <br/> <strong>Săptămâna 18</strong>
                </p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}

function MembersUI() {
  return (
    <div className="space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <span className="text-[10px] font-bold text-brand-primary uppercase tracking-[0.4em]">Resurse Membri</span>
          <h1 className="text-4xl font-light text-brand-text italic font-serif">Management Membri & Ferme</h1>
        </div>
        <div className="flex gap-4">
          <div className="relative text-brand-muted">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2" size={16} />
            <input className="bg-white border border-brand-border rounded-xl py-3 pl-10 pr-4 text-xs outline-none focus:ring-1 focus:ring-brand-primary" placeholder="Caută fermier..." />
          </div>
          <button className="bg-brand-primary text-white p-3 rounded-xl shadow-lg">
            <Plus size={20} />
          </button>
        </div>
      </header>

      <div className="bg-white rounded-[3rem] border border-brand-border shadow-sm overflow-hidden overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-brand-surface border-b border-brand-border">
            <tr>
              <th className="p-6 text-[10px] font-bold uppercase tracking-widest text-brand-muted">Fermier / Farmă</th>
              <th className="p-6 text-[10px] font-bold uppercase tracking-widest text-brand-muted">Status Cotizație</th>
              <th className="p-6 text-[10px] font-bold uppercase tracking-widest text-brand-muted">Capacitate (capete)</th>
              <th className="p-6 text-[10px] font-bold uppercase tracking-widest text-brand-muted">Producție medie</th>
              <th className="p-6 text-[10px] font-bold uppercase tracking-widest text-brand-muted">Ultima livrare</th>
              <th className="p-6"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-border">
            {[1, 2, 3, 4, 5].map(i => (
              <tr key={i} className="hover:bg-brand-surface/30 transition-all">
                <td className="p-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-brand-surface rounded-full flex items-center justify-center font-bold text-xs">F{i}</div>
                    <div>
                      <p className="text-sm font-bold">Ionescu Adrian</p>
                      <p className="text-[10px] text-brand-muted font-bold uppercase tracking-[0.1em]">Ferma Speranța {i}</p>
                    </div>
                  </div>
                </td>
                <td className="p-6">
                  <span className={`px-3 py-1 rounded-full text-[9px] font-bold tracking-tight ${i % 2 === 0 ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-600'}`}>
                    {i % 2 === 0 ? 'LA ZI' : 'RESTANT'}
                  </span>
                </td>
                <td className="p-6 text-sm font-medium">120 Capete</td>
                <td className="p-6 text-sm font-medium">850 L / zi</td>
                <td className="p-6 text-sm font-medium">Ieri • 1,200 L</td>
                <td className="p-6 text-right">
                  <button className="text-brand-muted hover:text-brand-primary transition-all">
                    <ChevronRight size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function MilkUI() {
  return (
    <div className="space-y-8">
      <header>
        <span className="text-[10px] font-bold text-brand-primary uppercase tracking-[0.3em]">Lanț de Aprovizionare</span>
        <h1 className="text-4xl font-light text-brand-text italic font-serif text-brand-primary">Colectare Lapte Zilnică</h1>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-8">
           <div className="bg-white p-8 rounded-[2.5rem] border border-brand-border shadow-sm">
              <h3 className="text-lg font-serif italic mb-6">Introducere Rapidă</h3>
              <form className="space-y-4">
                 <div className="space-y-2">
                    <label className="text-[10px] font-bold text-brand-muted uppercase tracking-widest ml-1">Selectează Fermier</label>
                    <select className="w-full bg-brand-surface border border-brand-border rounded-xl p-4 text-sm font-medium outline-none">
                       <option>Popescu Vasile</option>
                       <option>Stan Marin</option>
                    </select>
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-bold text-brand-muted uppercase tracking-widest ml-1">Cantitate (Litri)</label>
                    <input type="number" className="w-full bg-brand-surface border border-brand-border rounded-xl p-4 text-sm font-medium outline-none" placeholder="Ex: 1200" />
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                   <div className="space-y-2">
                      <label className="text-[10px] font-bold text-brand-muted uppercase tracking-widest ml-1">Grăsime %</label>
                      <input className="w-full bg-brand-surface border border-brand-border rounded-xl p-4 text-sm font-medium" placeholder="4.2" />
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] font-bold text-brand-muted uppercase tracking-widest ml-1">Proteină %</label>
                      <input className="w-full bg-brand-surface border border-brand-border rounded-xl p-4 text-sm font-medium" placeholder="3.5" />
                   </div>
                 </div>
                 <button className="w-full bg-brand-primary text-white py-5 rounded-2xl text-[10px] font-bold uppercase tracking-[0.2em] mt-4 shadow-lg">Salvează Colectare</button>
              </form>
           </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-[3rem] border border-brand-border shadow-sm flex flex-col">
           <div className="p-8 border-b border-brand-border flex justify-between items-center bg-brand-surface/50">
              <h3 className="text-xl font-serif italic">Borderou Colectare Azi</h3>
              <div className="flex gap-3">
                 <button className="p-3 bg-white border border-brand-border rounded-xl"><Filter size={16}/></button>
                 <button className="p-3 bg-white border border-brand-border rounded-xl flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest">
                   <Upload size={16}/> Încarcă Scan
                 </button>
              </div>
           </div>
           <div className="flex-1 overflow-y-auto">
              <div className="divide-y divide-brand-border px-8">
                 {[1, 2, 3, 4, 5, 6].map(i => (
                   <div key={i} className="py-6 flex justify-between items-center group cursor-pointer">
                      <div className="flex items-center gap-4">
                         <div className="w-2 h-2 rounded-full bg-brand-primary"></div>
                         <div>
                            <p className="text-sm font-bold">Ferma Agrolact {i}</p>
                            <p className="text-[9px] text-brand-muted font-bold uppercase tracking-widest">08:30 • Ruta Transilvania Nord</p>
                         </div>
                      </div>
                      <div className="text-right">
                         <p className="text-sm font-bold text-brand-primary">1,450 L</p>
                         <p className="text-[9px] text-brand-muted font-bold uppercase tracking-widest">4.1% Grăsime • 3.2% Prot.</p>
                      </div>
                   </div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}

function PaymentsUI() {
  return (
    <div className="space-y-8">
      <header>
        <span className="text-[10px] font-bold text-brand-primary uppercase tracking-[0.3em]">Sistem Financiar</span>
        <h1 className="text-4xl font-light text-brand-text italic font-serif">Decontări Către Membri</h1>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
         <div className="lg:col-span-1 bg-brand-primary p-12 rounded-[3.5rem] text-white flex flex-col justify-between shadow-2xl relative overflow-hidden">
            <TrendingUp size={120} className="absolute -bottom-10 -right-10 opacity-10" />
            <div className="relative z-10">
               <span className="text-[10px] font-bold opacity-60 uppercase tracking-widest">Total De Achitat</span>
               <div className="text-5xl font-serif italic mt-2">1.2M <span className="text-xl opacity-60 not-italic">RON</span></div>
               <p className="text-xs opacity-70 mt-6 font-medium leading-relaxed uppercase tracking-widest italic">Calculat Automat: <br/> Cantitate × Preț ÷ Calitate</p>
            </div>
            <button className="mt-12 w-full py-5 bg-white text-brand-primary rounded-2xl text-[10px] font-bold uppercase tracking-[0.2em] shadow-lg hover:-translate-y-1 transition-all">Generează Plăți</button>
         </div>

         <div className="lg:col-span-3 bg-white rounded-[3.5rem] border border-brand-border shadow-sm flex flex-col">
            <div className="p-8 border-b border-brand-border flex justify-between items-center sticky top-0 bg-white z-10">
               <h3 className="text-xl font-serif italic">Situație Financiară Membri</h3>
               <button className="text-[10px] font-bold uppercase tracking-widest text-[#666] border-b-2 border-brand-primary pb-1">Luna Curentă</button>
            </div>
            <div className="flex-1 overflow-y-auto">
               <div className="divide-y divide-brand-border px-8">
                 {[1, 2, 3, 4, 5].map(i => (
                    <div key={i} className="py-8 flex justify-between items-center group">
                       <div className="flex items-center gap-6">
                          <div className="w-14 h-14 bg-brand-surface rounded-2xl flex items-center justify-center font-serif italic text-xl">M{i}</div>
                          <div>
                             <p className="text-base font-bold">Membru {i} - Cooperativă</p>
                             <p className="text-xs text-brand-muted font-bold uppercase tracking-widest mt-1">Status: <span className="text-emerald-600">Confirmat pt plată</span></p>
                          </div>
                       </div>
                       <div className="flex items-center gap-12">
                          <div className="text-center hidden md:block">
                             <p className="text-[10px] text-brand-muted font-bold uppercase tracking-widest mb-1">Volum</p>
                             <p className="text-sm font-bold">45,000 L</p>
                          </div>
                          <div className="text-right">
                             <p className="text-xs text-brand-muted font-bold uppercase tracking-widest mb-1">Total Brut</p>
                             <p className="text-xl font-serif italic text-brand-primary">125,000 RON</p>
                          </div>
                          <button className="p-3 bg-brand-surface rounded-xl flex items-center justify-center text-brand-muted hover:bg-brand-primary hover:text-white transition-all shadow-sm">
                             <Receipt size={20} />
                          </button>
                       </div>
                    </div>
                 ))}
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}

function LogisticsUI() {
  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <span className="text-[10px] font-bold text-brand-primary uppercase tracking-[0.4em]">Optimizare Flux</span>
          <h1 className="text-4xl font-light text-brand-text italic font-serif">Logistică, Rute & Transport</h1>
        </div>
        <button className="px-8 py-4 bg-brand-primary text-white rounded-2xl text-[10px] font-bold uppercase tracking-widest shadow-xl flex items-center gap-3">
          <Truck size={18} /> Planificare Camion Nou
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <div className="bg-white p-12 rounded-[4rem] border border-brand-border shadow-sm">
            <h3 className="text-2xl font-serif italic mb-8">Rute de Colectare Active</h3>
            <div className="space-y-6">
               {[
                 { id: 'RT-101', name: 'Ruta Nord - Sibiu', status: 'Pe Traseu', pct: 45, driver: 'Mihai D.' },
                 { id: 'RT-102', name: 'Ruta Centru - Brașov', status: 'Finalizat', pct: 100, driver: 'Ioan G.' },
                 { id: 'RT-105', name: 'Ruta Est - Covasna', status: 'În Așteptare', pct: 0, driver: 'Radu S.' },
               ].map(r => (
                 <div key={r.id} className="p-6 bg-brand-surface rounded-3xl border border-brand-border">
                    <div className="flex justify-between items-center mb-6">
                       <div className="flex items-center gap-3">
                          <div className={`w-2 h-2 rounded-full ${r.status === 'Pe Traseu' ? 'bg-orange-500 animate-pulse' : r.status === 'Finalizat' ? 'bg-emerald-500' : 'bg-brand-muted'}`}></div>
                          <span className="text-[10px] font-bold uppercase tracking-widest">{r.status}</span>
                       </div>
                       <span className="text-[10px] font-bold text-brand-muted uppercase">{r.id}</span>
                    </div>
                    <div className="flex justify-between items-end">
                       <div>
                          <p className="text-lg font-bold">{r.name}</p>
                          <p className="text-xs text-brand-muted mt-1">Șofer: {r.driver}</p>
                       </div>
                       <div className="text-right">
                          <p className="text-xs font-bold text-brand-primary mb-2">{r.pct}%</p>
                          <div className="w-32 h-1.5 bg-white rounded-full overflow-hidden">
                             <div className="bg-brand-primary h-full" style={{ width: `${r.pct}%` }}></div>
                          </div>
                       </div>
                    </div>
                 </div>
               ))}
            </div>
         </div>

         <div className="bg-[#1a1a1a] p-12 rounded-[4rem] text-white flex flex-col justify-between shadow-2xl relative overflow-hidden">
           <MapPin className="absolute top-10 right-10 text-brand-primary opacity-20" size={80} />
           <div>
              <h3 className="text-3xl font-serif italic mb-6">Optimizare AI Rute</h3>
              <p className="text-sm opacity-60 leading-relaxed font-medium">Sistemul nostru recalculează în timp real cel mai eficient traseu bazat pe cantitățile raportate de fermieri și programările abatoarelor.</p>
           </div>
           <div className="mt-12 space-y-6">
              <div className="flex justify-between items-center text-xs border-b border-white/10 pb-4">
                 <span className="opacity-60">Economie Combustibil (Luna Aceasta)</span>
                 <span className="text-emerald-400 font-bold uppercase tracking-widest">+12.5%</span>
              </div>
              <div className="flex justify-between items-center text-xs border-b border-white/10 pb-4">
                 <span className="opacity-60">Grad Ocupare Transport Animale</span>
                 <span className="text-brand-primary font-bold uppercase tracking-widest">94%</span>
              </div>
              <button className="w-full py-5 bg-brand-primary rounded-2xl text-[10px] font-bold uppercase tracking-[0.2em] shadow-lg hover:shadow-2xl transition-all">Vizualizează Hartă Rute</button>
           </div>
         </div>
      </div>
    </div>
  );
}

function ComingSoonUI({ label }: { label: string }) {
  return (
    <div className="h-[60vh] flex flex-col items-center justify-center text-center relative overflow-hidden bg-white rounded-[4rem] border border-brand-border shadow-sm">
      <div className="absolute top-0 left-0 w-full h-1 bg-brand-primary animate-pulse"></div>
      <div className="w-24 h-24 bg-brand-surface rounded-full flex items-center justify-center mb-8 shadow-inner">
         <Search className="text-brand-muted opacity-20" size={40} />
      </div>
      <h2 className="font-serif italic text-4xl text-brand-primary mb-4 tracking-tight">{label}</h2>
      <p className="text-[10px] font-bold text-brand-muted uppercase tracking-[0.5em] mb-12">Modul Operațional în curs de configurare</p>
      
      <div className="max-w-md bg-brand-surface p-8 rounded-3xl border border-brand-border">
        <h4 className="text-xs font-bold uppercase tracking-widest mb-4 italic">Capabilități în Lucru</h4>
        <ul className="text-[9px] text-brand-muted uppercase font-bold space-y-3 leading-loose tracking-widest">
           <li>• Procesare Documente Excel/PDF (Facturi & Contracte)</li>
           <li>• Trasabilitate Automată prin scanare QR</li>
           <li>• Optimizare Logistică în timp real</li>
           <li>• Comunicare Directă prin Notificări Push</li>
        </ul>
      </div>
    </div>
  );
}
