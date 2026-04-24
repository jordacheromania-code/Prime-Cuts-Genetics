import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  BarChart3, 
  Users, 
  TrendingUp, 
  Wheat, 
  Calculator, 
  Dna, 
  LineChart, 
  Activity, 
  Target, 
  Calendar, 
  DollarSign, 
  Layers, 
  FileText,
  Search,
  Plus,
  Upload,
  ChevronRight,
  Filter,
  PieChart,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { AnimalGroup, FeedingRecipe, KPIReport } from '../../types';

interface EngineerDashboardProps {
  onBack: () => void;
}

type EngineerSection = 
  | 'OVERVIEW'
  | 'HERD_STRUCTURE'
  | 'PRODUCTION'
  | 'FEEDING'
  | 'FEED_EFFICIENCY'
  | 'REPRODUCTION'
  | 'GROWTH'
  | 'HEALTH_CORRELATION'
  | 'KPI'
  | 'TECH_PLANNING'
  | 'TECH_COSTS'
  | 'GROUP_MONITORING'
  | 'MANAGEMENT_REPORTS';

export default function EngineerDashboard({ onBack }: EngineerDashboardProps) {
  const [activeSection, setActiveSection] = useState<EngineerSection>('OVERVIEW');

  const sections = [
    { id: 'OVERVIEW', label: 'Tablou de Bord', shortLabel: 'Tablou', icon: BarChart3 },
    { id: 'HERD_STRUCTURE', label: 'Structură Efectiv', shortLabel: 'Structură', icon: Users },
    { id: 'PRODUCTION', label: 'Monitorizare Producție', shortLabel: 'Producție', icon: TrendingUp },
    { id: 'FEEDING', label: 'Furajare & Rații', shortLabel: 'Furajare', icon: Wheat },
    { id: 'FEED_EFFICIENCY', label: 'Eficiență Furaj', shortLabel: 'Eficiență', icon: Calculator },
    { id: 'REPRODUCTION', label: 'Reproducție & Genetică', shortLabel: 'Genetică', icon: Dna },
    { id: 'GROWTH', label: 'Creștere & Dezvoltare', shortLabel: 'Creștere', icon: LineChart },
    { id: 'HEALTH_CORRELATION', label: 'Corelare Sănătate', shortLabel: 'Corelare', icon: Activity },
    { id: 'KPI', label: 'KPI-uri Performanță', shortLabel: 'KPI', icon: Target },
    { id: 'TECH_PLANNING', label: 'Planificare Tehnologică', shortLabel: 'Plan', icon: Calendar },
    { id: 'TECH_COSTS', label: 'Costuri Tehnice', shortLabel: 'Costuri', icon: DollarSign },
    { id: 'GROUP_MONITORING', label: 'Monitorizare Loturi', shortLabel: 'Loturi', icon: Layers },
    { id: 'MANAGEMENT_REPORTS', label: 'Rapoarte Management', shortLabel: 'Rapoarte', icon: FileText },
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FA] flex flex-col font-sans">
      <header className="px-10 py-6 border-b border-brand-border bg-white flex items-center justify-between sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#4A5568] rounded flex items-center justify-center">
            <LineChart size={18} className="text-white" />
          </div>
          <span className="text-lg font-bold tracking-tight text-[#2D3748] font-serif italic uppercase">PRIME CUTS • INGINER ZOOTEHNIST</span>
        </div>
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-brand-muted font-bold text-[10px] uppercase tracking-widest hover:text-brand-primary transition-all"
        >
          <ChevronLeft size={16} /> Portal Principal
        </button>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar Nav */}
        <aside className="w-80 bg-white border-r border-brand-border overflow-y-auto hidden lg:block">
          <nav className="p-6 space-y-1">
            {sections.map((section) => {
              const Icon = section.icon;
              return (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id as EngineerSection)}
                  className={`w-full flex items-center gap-3 px-5 py-4 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${
                    activeSection === section.id 
                    ? 'bg-[#2D3748] text-white shadow-lg' 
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

        {/* Mobile Nav */}
        <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-brand-border z-30 p-2 overflow-x-auto shadow-[0_-5px_20px_rgba(0,0,0,0.05)]">
          <div className="flex gap-2">
            {sections.map((section) => {
              const Icon = section.icon;
              return (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id as EngineerSection)}
                  className={`flex flex-col items-center justify-center min-w-[75px] p-2 rounded-lg transition-all ${
                    activeSection === section.id 
                    ? 'bg-[#2D3748] text-white' 
                    : 'text-brand-muted'
                  }`}
                >
                  <Icon size={18} />
                  <span className="text-[7px] font-bold uppercase tracking-widest mt-1 text-center">{section.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-8 lg:p-14 pb-32 lg:pb-14">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              {activeSection === 'OVERVIEW' && <OverviewUI setSection={setActiveSection} />}
              {activeSection === 'HERD_STRUCTURE' && <HerdStructureUI />}
              {activeSection === 'PRODUCTION' && <ProductionUI />}
              {activeSection === 'FEEDING' && <FeedingUI />}
              {activeSection === 'KPI' && <KPIUI />}
              {!['OVERVIEW', 'HERD_STRUCTURE', 'PRODUCTION', 'FEEDING', 'KPI'].includes(activeSection) && 
                <ComingSoonUI label={sections.find(s => s.id === activeSection)?.label || activeSection} />
              }
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

function OverviewUI({ setSection }: { setSection: (s: EngineerSection) => void }) {
  return (
    <div className="space-y-12">
      <header>
        <span className="text-[10px] font-bold text-[#4A5568] uppercase tracking-[0.4em] mb-4 block">Optimizare Zootehnică</span>
        <h1 className="text-5xl font-light text-[#1A202C] italic font-serif">Panou Control Inginer</h1>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Efectiv Total', val: '450', unit: 'Capete', trend: '+5', icon: '🐄', id: 'HERD_STRUCTURE' },
          { label: 'Litri / Vacă', val: '32.5', unit: 'Media Zilei', trend: 'high', icon: '🥛', id: 'PRODUCTION' },
          { label: 'Cost Furaj', val: '12.4', unit: 'RON / Cap', trend: 'low', icon: '🌾', id: 'TECH_COSTS' },
          { label: 'Fertilitate', val: '78%', unit: 'Succes', trend: 'high', icon: '🧬', id: 'REPRODUCTION' },
        ].map(card => (
          <div key={card.id} className="bg-white p-8 rounded-[2rem] border border-brand-border shadow-sm flex flex-col justify-between hover:shadow-md transition-all group">
            <div className="text-3xl mb-6 grayscale group-hover:grayscale-0 transition-all">{card.icon}</div>
            <div>
              <h3 className="font-bold text-[10px] uppercase tracking-widest text-[#718096]">{card.label}</h3>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-4xl font-serif italic text-[#2D3748]">{card.val}</span>
                <span className="text-[10px] font-bold text-[#718096] uppercase tracking-tighter">{card.unit}</span>
              </div>
            </div>
            <button 
              onClick={() => setSection(card.id as EngineerSection)}
              className="mt-8 text-[10px] font-bold uppercase tracking-widest text-[#2D3748] flex items-center gap-2 border-b border-transparent hover:border-[#2D3748] w-fit"
            >
              Analiză Detalii <ChevronRight size={14} />
            </button>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-[#2D3748] p-12 rounded-[3rem] text-white shadow-2xl">
           <h3 className="text-2xl font-serif italic mb-8">Eficiență Furaj vs Producție</h3>
           <div className="h-64 flex items-center justify-center text-white/30 font-bold text-xs uppercase tracking-widest border border-white/5 rounded-3xl">
              Grafic Corelație (Integrare D3.js)
           </div>
           <div className="mt-8 grid grid-cols-2 gap-6">
              <div className="p-4 bg-white/5 rounded-2xl">
                 <p className="text-[10px] font-bold uppercase opacity-50 mb-1">Randament</p>
                 <p className="text-xl font-serif">1.45 kg / FUM</p>
              </div>
              <div className="p-4 bg-white/5 rounded-2xl">
                 <p className="text-[10px] font-bold uppercase opacity-50 mb-1">Cost / Litru</p>
                 <p className="text-xl font-serif text-emerald-400">1.85 RON</p>
              </div>
           </div>
        </div>

        <div className="bg-white p-12 rounded-[3rem] border border-brand-border shadow-sm flex flex-col justify-between">
           <div>
              <h3 className="text-2xl font-serif italic mb-6">Recomandări Management</h3>
              <div className="space-y-6">
                 {[
                   { t: 'Ajustare Rație Grupa L1', desc: 'Creșterea nivelului de proteină pentru a corela cu sporul mediu scăzut.', urgency: 'HIGH' },
                   { t: 'Analiză Dynamică Tineret', desc: '3 loturi prezintă întârziere în dezvoltare față de standardul de rasă.', urgency: 'MED' },
                 ].map((r, i) => (
                   <div key={i} className="flex gap-4 items-start">
                      <div className={`w-2 h-2 rounded-full mt-2 ${r.urgency === 'HIGH' ? 'bg-red-500' : 'bg-orange-500'}`}></div>
                      <div>
                         <p className="text-sm font-bold">{r.t}</p>
                         <p className="text-xs text-brand-muted mt-1 leading-relaxed">{r.desc}</p>
                      </div>
                   </div>
                 ))}
              </div>
           </div>
           <button className="mt-8 px-10 py-4 bg-[#F7FAFC] border border-brand-border rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-[#EDF2F7] transition-all">
              Generează Raport Complet
           </button>
        </div>
      </div>
    </div>
  );
}

function HerdStructureUI() {
  return (
    <div className="space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <span className="text-[10px] font-bold text-[#4A5568] uppercase tracking-[0.4em]">Dinamică Efectiv</span>
          <h1 className="text-4xl font-light text-[#1A202C] italic font-serif">Structură Efectiv Animale</h1>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-[#2D3748] text-white rounded-xl text-[10px] font-bold uppercase tracking-widest shadow-md">
           <Upload size={16} /> Import Registru
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         {[
           { label: 'Lactație', val: 180, pct: '40%', color: 'bg-emerald-500' },
           { label: 'Tineret', val: 220, pct: '49%', color: 'bg-blue-500' },
           { label: 'Îngrășare', val: 50, pct: '11%', color: 'bg-orange-500' },
         ].map(u => (
           <div key={u.label} className="bg-white p-8 rounded-3xl border border-brand-border shadow-sm">
              <div className="flex justify-between items-center mb-4">
                 <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#718096]">{u.label}</h4>
                 <span className="text-xs font-bold text-[#2D3748]">{u.pct}</span>
              </div>
              <div className="flex items-baseline gap-2">
                 <span className="text-3xl font-serif italic">{u.val}</span>
                 <span className="text-[10px] font-bold text-brand-muted uppercase">Capete</span>
              </div>
              <div className="w-full bg-[#F7FAFC] h-1.5 rounded-full mt-6 overflow-hidden">
                 <div className={`${u.color} h-full`} style={{ width: u.pct }}></div>
              </div>
           </div>
         ))}
      </div>

      <div className="bg-white p-8 rounded-[2.5rem] border border-brand-border shadow-sm">
         <h3 className="text-xl font-serif italic mb-8">Distribuție pe Vârstă (Luni)</h3>
         <div className="h-48 flex items-end gap-2 border-b border-brand-border pb-4">
            {[45, 60, 32, 85, 40, 25, 90, 55, 30, 48].map((h, i) => (
              <div key={i} className="flex-1 bg-brand-surface rounded-t-lg transition-all hover:bg-[#2D3748] group relative" style={{ height: `${h}%` }}>
                 <div className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-[#2D3748] text-white text-[8px] font-bold rounded opacity-0 group-hover:opacity-100 transition-all">
                    {h} Cap
                 </div>
              </div>
            ))}
         </div>
      </div>
    </div>
  );
}

function ProductionUI() {
  return (
    <div className="space-y-8">
      <header>
        <span className="text-[10px] font-bold text-[#4A5568] uppercase tracking-[0.4em]">Performanță Output</span>
        <h1 className="text-4xl font-light text-[#1A202C] italic font-serif">Monitorizare Producție</h1>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <div className="bg-white p-10 rounded-[3rem] border border-brand-border shadow-sm">
            <h3 className="text-xl font-serif italic mb-6">Producție Lapte pe Grup</h3>
            <div className="space-y-6">
               {[
                 { group: 'Grup Lactație 1 (Vârf)', avg: '42.5 L', trend: 'UP' },
                 { group: 'Grup Lactație 2 (Medie)', avg: '28.9 L', trend: 'STABLE' },
                 { group: 'Grup Tineret (Primipare)', avg: '22.4 L', trend: 'DOWN' },
               ].map(g => (
                 <div key={g.group} className="flex justify-between items-center p-4 bg-brand-surface rounded-2xl">
                    <div>
                       <p className="text-sm font-bold">{g.group}</p>
                       <p className="text-[9px] text-[#718096] font-bold uppercase tracking-widest mt-1">Ultima lună</p>
                    </div>
                    <div className="text-right">
                       <p className="text-lg font-serif italic text-[#2D3748]">{g.avg}</p>
                       <div className="flex items-center justify-end gap-1 mt-1">
                          {g.trend === 'UP' && <ArrowUpRight size={12} className="text-emerald-500" />}
                          {g.trend === 'DOWN' && <ArrowDownRight size={12} className="text-red-500" />}
                          <span className={`text-[8px] font-bold ${g.trend === 'UP' ? 'text-emerald-500' : g.trend === 'DOWN' ? 'text-red-500' : 'text-brand-muted'}`}>
                             {g.trend === 'UP' ? '+2.4%' : g.trend === 'DOWN' ? '-1.8%' : 'CONSTR.'}
                          </span>
                       </div>
                    </div>
                 </div>
               ))}
            </div>
         </div>

         <div className="bg-white p-10 rounded-[3rem] border border-brand-border shadow-sm">
            <h3 className="text-xl font-serif italic mb-6">Spor Mediu Zilnic (Carne)</h3>
            <div className="space-y-8">
               <div className="text-center p-8 bg-[#F7FAFC] rounded-3xl border border-brand-border">
                  <span className="text-[10px] font-bold uppercase text-[#718096] tracking-[0.2em]">Media Lot Tineret Mascul</span>
                  <div className="text-4xl font-serif italic text-emerald-600 mt-2">1,250 gr / zi</div>
                  <button className="mt-6 text-[9px] font-bold uppercase tracking-widest text-brand-primary">Vezi Istoric loturi</button>
               </div>
               <div className="flex items-center gap-6 p-4">
                  <div className="text-orange-500"><Activity size={24} /></div>
                  <p className="text-[10px] font-bold text-brand-muted uppercase tracking-widest leading-relaxed">
                    Sistemul a detectat o scădere de 12% la lotul "Îngrășare 4". <br/>
                    <strong>Cauza probabilă:</strong> Calitate siloz porumb.
                  </p>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}

function FeedingUI() {
  return (
    <div className="space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <span className="text-[10px] font-bold text-[#4A5568] uppercase tracking-[0.4em]">Nutriție</span>
          <h1 className="text-4xl font-light text-[#1A202C] italic font-serif">Furajare & Rații</h1>
        </div>
        <button className="px-8 py-4 bg-[#2D3748] text-white rounded-2xl text-[10px] font-bold uppercase tracking-widest shadow-xl">
           <Plus size={18} /> Gândire Rație Nouă
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <div className="bg-white p-12 rounded-[3.5rem] border border-brand-border shadow-sm">
            <h3 className="text-2xl font-serif italic mb-8">Rații Active pe Categorii</h3>
            <div className="space-y-8">
               {['Vaci Lactație', 'Vaci Gestație', 'Tineret 6-12 luni'].map(cat => (
                 <div key={cat} className="group cursor-pointer">
                    <div className="flex justify-between items-center mb-3">
                       <h4 className="text-sm font-bold text-[#2D3748]">{cat}</h4>
                       <span className="text-[10px] font-bold text-[#718096] uppercase group-hover:text-brand-primary transition-all">Detalii Ingrediente</span>
                    </div>
                    <div className="w-full bg-[#F7FAFC] h-3 rounded-full flex overflow-hidden border border-brand-border">
                       <div className="bg-emerald-500 h-full w-[35%]"></div>
                       <div className="bg-blue-400 h-full w-[45%]"></div>
                       <div className="bg-orange-300 h-full w-[20%]"></div>
                    </div>
                    <div className="flex gap-4 mt-3">
                       <div className="flex items-center gap-1 text-[8px] font-bold uppercase text-[#718096]">
                          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div> Siloz
                       </div>
                       <div className="flex items-center gap-1 text-[8px] font-bold uppercase text-[#718096]">
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-400"></div> Fân
                       </div>
                       <div className="flex items-center gap-1 text-[8px] font-bold uppercase text-[#718096]">
                          <div className="w-1.5 h-1.5 rounded-full bg-orange-300"></div> Conc.
                       </div>
                       <span className="ml-auto text-[10px] font-bold text-[#2D3748] uppercase tracking-tighter">14.50 RON / Cap</span>
                    </div>
                 </div>
               ))}
            </div>
         </div>

         <div className="bg-[#2D3748] p-12 rounded-[3.5rem] text-white flex flex-col justify-between shadow-2xl relative overflow-hidden">
            <Wheat className="absolute top-10 right-10 opacity-10" size={100} />
            <div>
               <h3 className="text-3xl font-serif italic mb-6">AI Optimized Ratio</h3>
               <p className="text-sm opacity-60 leading-relaxed font-medium">Recomandare bazată pe costurile actuale ale materiilor prime din stoc și necesarul energetic raportat la producția curentă.</p>
            </div>
            <div className="mt-12 p-8 bg-white/5 rounded-3xl border border-white/10">
               <div className="flex justify-between items-center mb-6">
                  <span className="text-[10px] font-bold uppercase opacity-50">Economie Potențială</span>
                  <span className="text-emerald-400 font-bold uppercase tracking-widest text-lg">-1.20 RON / Cap</span>
               </div>
               <p className="text-xs opacity-50 leading-loose uppercase tracking-widest italic">Înlocuire 15% proteină din porumb cu leguminoase stoc.</p>
               <button className="mt-8 w-full py-4 bg-white text-[#2D3748] rounded-xl text-[10px] font-bold uppercase tracking-widest">Aplică Rația Sugerată</button>
            </div>
         </div>
      </div>
    </div>
  );
}

function KPIUI() {
  return (
    <div className="space-y-8">
      <header>
        <span className="text-[10px] font-bold text-[#4A5568] uppercase tracking-[0.4em]">Indicatori de Performanță</span>
        <h1 className="text-4xl font-light text-[#1A202C] italic font-serif text-[#2D3748]">KPI-uri & Eficiență Fermă</h1>
      </header>

      <div className="bg-white p-12 rounded-[4rem] border border-brand-border shadow-sm">
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            {[
              { label: 'Litri / Vacă (Lact.)', val: '33.9', unit: 'L', status: 'OPTIM' },
              { label: 'Cost Producție / L', val: '1.45', unit: 'RON', status: 'GOOD' },
              { label: 'Mortalitate', val: '1.2%', unit: 'Total', status: 'PERFECT' },
              { label: 'Fertilitate (CR)', val: '55%', unit: 'Rată', status: 'ATENTIE' },
            ].map(kpi => (
              <div key={kpi.label} className="space-y-4">
                 <div className="w-20 h-20 bg-brand-surface rounded-full flex items-center justify-center mx-auto shadow-inner">
                    <PieChart className="text-[#2D3748] opacity-20" />
                 </div>
                 <div>
                    <p className="text-[10px] font-bold text-brand-muted uppercase tracking-widest mb-1">{kpi.label}</p>
                    <p className="text-3xl font-serif italic text-[#2D3748]">{kpi.val} <span className="text-xs not-italic">{kpi.unit}</span></p>
                 </div>
                 <div className={`text-[8px] font-bold px-2 py-1 rounded inline-block tracking-tighter ${kpi.status === 'OPTIM' || kpi.status === 'PERFECT' ? 'bg-emerald-100 text-emerald-700' : 'bg-orange-100 text-orange-700'}`}>
                    {kpi.status}
                 </div>
              </div>
            ))}
         </div>
      </div>
    </div>
  );
}

function ComingSoonUI({ label }: { label: string }) {
  return (
    <div className="h-[60vh] flex flex-col items-center justify-center text-center relative overflow-hidden bg-white rounded-[4rem] border border-brand-border shadow-sm">
      <div className="absolute top-0 left-0 w-full h-1 bg-[#2D3748] animate-pulse"></div>
      <div className="w-24 h-24 bg-brand-surface rounded-full flex items-center justify-center mb-8 shadow-inner">
         <Search className="text-brand-muted opacity-20" size={40} />
      </div>
      <h2 className="font-serif italic text-4xl text-[#2D3748] mb-4 tracking-tight">{label}</h2>
      <p className="text-[10px] font-bold text-brand-muted uppercase tracking-[0.5em] mb-12">Modul Inginerie în curs de activare</p>
      
      <div className="max-w-md bg-brand-surface p-8 rounded-3xl border border-brand-border">
        <h4 className="text-xs font-bold uppercase tracking-widest mb-4 italic">Capabilități în Lucru</h4>
        <ul className="text-[9px] text-brand-muted uppercase font-bold space-y-3 leading-loose tracking-widest">
           <li>• Calcul Automat Rații Furajare (Optimizare Cost/Nutrienți)</li>
           <li>• Corelare Automată Sănătate-Producție</li>
           <li>• Generare Rapoarte Tehnice de Management</li>
           <li>• Planificare Tehnologică Multianuală</li>
        </ul>
      </div>
    </div>
  );
}
