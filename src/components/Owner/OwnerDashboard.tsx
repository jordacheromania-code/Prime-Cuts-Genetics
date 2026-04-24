import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  BarChart3, 
  Wallet, 
  TrendingUp, 
  LineChart, 
  Target, 
  AlertTriangle, 
  Users, 
  Copy, 
  Binary, 
  PiggyBank, 
  FileText, 
  ShieldCheck,
  Search,
  Plus,
  Upload,
  ChevronRight,
  Filter,
  ArrowUpRight,
  ArrowDownRight,
  DollarSign,
  Maximize2
} from 'lucide-react';
import { OwnerInvestment, TeamMember } from '../../types';

interface OwnerDashboardProps {
  onBack: () => void;
}

type OwnerSection = 
  | 'OVERVIEW'
  | 'FINANCIAL'
  | 'DETAILED_COSTS'
  | 'PRODUCTION_PERFORMANCE'
  | 'KPI'
  | 'RISK_ALERTS'
  | 'TEAM_PERFORMANCE'
  | 'FARM_COMPARISON'
  | 'FORECAST'
  | 'INVESTMENTS'
  | 'EXECUTIVE_REPORTS'
  | 'CONTROL';

export default function OwnerDashboard({ onBack }: OwnerDashboardProps) {
  const [activeSection, setActiveSection] = useState<OwnerSection>('OVERVIEW');

  const sections = [
    { id: 'OVERVIEW', label: 'Dashboard General', shortLabel: 'General', icon: BarChart3 },
    { id: 'FINANCIAL', label: 'Financiar Real', shortLabel: 'Finante', icon: Wallet },
    { id: 'DETAILED_COSTS', label: 'Costuri Detaliate', shortLabel: 'Costuri', icon: PiggyBank },
    { id: 'PRODUCTION_PERFORMANCE', label: 'Performanță Producție', shortLabel: 'Productie', icon: TrendingUp },
    { id: 'KPI', label: 'KPI-uri Cheie', shortLabel: 'KPI', icon: Target },
    { id: 'RISK_ALERTS', label: 'Alerte de Risc', shortLabel: 'Alerte', icon: AlertTriangle },
    { id: 'TEAM_PERFORMANCE', label: 'Performanță Echipă', shortLabel: 'Echipa', icon: Users },
    { id: 'FARM_COMPARISON', label: 'Performanță pe Fermă', shortLabel: 'Ferme', icon: Copy },
    { id: 'FORECAST', label: 'Proiecții & Forecast', shortLabel: 'Estimari', icon: Binary },
    { id: 'INVESTMENTS', label: 'Investiții & ROI', shortLabel: 'ROI', icon: DollarSign },
    { id: 'EXECUTIVE_REPORTS', label: 'Rapoarte Executive', shortLabel: 'Rapoarte', icon: FileText },
    { id: 'CONTROL', label: 'Control & Transparență', shortLabel: 'Control', icon: ShieldCheck },
  ];

  return (
    <div className="min-h-screen bg-[#F0F4F8] flex flex-col font-sans text-[#1A202C]">
      <header className="px-10 py-6 border-b border-brand-border bg-white flex items-center justify-between sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#2C5282] rounded flex items-center justify-center">
            <BarChart3 size={18} className="text-white" />
          </div>
          <span className="text-lg font-bold tracking-tight text-[#2D3748] font-serif italic uppercase">PRIME CUTS • PROPRIETAR FERMĂ</span>
        </div>
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-brand-muted font-bold text-[10px] uppercase tracking-widest hover:text-[#2C5282] transition-all"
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
                  onClick={() => setActiveSection(section.id as OwnerSection)}
                  className={`w-full flex items-center gap-3 px-5 py-4 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${
                    activeSection === section.id 
                    ? 'bg-[#2C5282] text-white shadow-lg' 
                    : 'text-[#718096] hover:bg-brand-surface hover:text-[#2D3748]'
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
                  onClick={() => setActiveSection(section.id as OwnerSection)}
                  className={`flex flex-col items-center justify-center min-w-[70px] p-2 rounded-lg transition-all ${
                    activeSection === section.id 
                    ? 'bg-[#2C5282] text-white' 
                    : 'text-[#718096]'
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
              {activeSection === 'FINANCIAL' && <FinancialUI />}
              {activeSection === 'DETAILED_COSTS' && <DetailedCostsUI />}
              {activeSection === 'KPI' && <KPIUI />}
              {activeSection === 'INVESTMENTS' && <InvestmentsUI />}
              {!['OVERVIEW', 'FINANCIAL', 'DETAILED_COSTS', 'KPI', 'INVESTMENTS'].includes(activeSection) && 
                <ComingSoonUI label={sections.find(s => s.id === activeSection)?.label || activeSection} />
              }
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

function OverviewUI({ setSection }: { setSection: (s: OwnerSection) => void }) {
  return (
    <div className="space-y-12">
      <header>
        <span className="text-[10px] font-bold text-[#2C5282] uppercase tracking-[0.4em] mb-4 block">Visibilitate Totală</span>
        <h1 className="text-5xl font-light text-[#1A202C] italic font-serif">Management Strategic</h1>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-8 rounded-[2.5rem] border border-brand-border shadow-sm flex flex-col justify-between">
           <div className="flex justify-between items-start">
             <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center text-2xl">📈</div>
             <span className="text-[9px] font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full uppercase">+12% vs Luna Trecută</span>
           </div>
           <div className="mt-8">
             <h3 className="font-bold text-[10px] uppercase tracking-widest text-[#718096]">Profit Net (Lună)</h3>
             <p className="text-3xl font-serif italic text-[#2D3748] mt-2">145,200 <span className="text-sm not-italic text-[#718096]">RON</span></p>
           </div>
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] border border-brand-border shadow-sm flex flex-col justify-between">
           <div className="flex justify-between items-start">
             <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center text-2xl">🐄</div>
           </div>
           <div className="mt-8">
             <h3 className="font-bold text-[10px] uppercase tracking-widest text-[#718096]">Efectiv Animale</h3>
             <p className="text-3xl font-serif italic text-[#2D3748] mt-2">1,240 <span className="text-sm not-italic text-[#718096]">Capete</span></p>
           </div>
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] border border-brand-border shadow-sm flex flex-col justify-between">
           <div className="flex justify-between items-start">
             <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-full flex items-center justify-center text-2xl">🥛</div>
           </div>
           <div className="mt-8">
             <h3 className="font-bold text-[10px] uppercase tracking-widest text-[#718096]">Producție Totală</h3>
             <p className="text-3xl font-serif italic text-[#2D3748] mt-2">420,500 <span className="text-sm not-italic text-[#718096]">Litri</span></p>
           </div>
        </div>

        <div className="bg-[#2C5282] p-8 rounded-[2.5rem] text-white shadow-xl flex flex-col justify-between">
           <div className="flex justify-between items-start">
             <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-2xl">⚠️</div>
             <span className="text-[9px] font-bold text-orange-300 bg-white/10 px-3 py-1 rounded-full uppercase">3 Alerte Risc</span>
           </div>
           <div className="mt-8">
             <h3 className="font-bold text-[10px] uppercase tracking-widest opacity-60">Costuri Majore</h3>
             <p className="text-3xl font-serif italic mt-2">85,400 <span className="text-sm not-italic opacity-60">RON</span></p>
           </div>
           <button onClick={() => setSection('RISK_ALERTS')} className="mt-6 text-[10px] font-bold uppercase tracking-widest text-orange-300 flex items-center gap-2">
             Analiză Risc <ChevronRight size={14} />
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-12 rounded-[3.5rem] border border-brand-border shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-2xl font-serif italic">Situație Financiară</h3>
            <Maximize2 className="text-[#A0AEC0]" size={20} />
          </div>
          <div className="space-y-6">
            <div className="flex justify-between items-end border-b border-[#EDF2F7] pb-4">
              <span className="text-sm font-bold opacity-60">Venituri (Vânzări)</span>
              <span className="text-lg font-serif italic text-emerald-600">320,000 RON</span>
            </div>
            <div className="flex justify-between items-end border-b border-[#EDF2F7] pb-4">
              <span className="text-sm font-bold opacity-60">Cheltuieli Operative</span>
              <span className="text-lg font-serif italic text-red-500">174,800 RON</span>
            </div>
            <div className="flex justify-between items-end pt-4">
              <span className="text-lg font-bold">Profit Brut</span>
              <span className="text-2xl font-serif italic text-[#2C5282]">145,200 RON</span>
            </div>
          </div>
          <button onClick={() => setSection('FINANCIAL')} className="mt-10 w-full py-5 bg-[#F7FAFC] border border-[#E2E8F0] rounded-2xl text-[10px] font-bold uppercase tracking-widest hover:bg-[#EDF2F7] transition-all">
            Vezi Raport Financiar Detaliat
          </button>
        </div>

        <div className="bg-white p-12 rounded-[3.5rem] border border-brand-border shadow-sm">
          <h3 className="text-2xl font-serif italic mb-8">Performanță Echipa Management</h3>
          <div className="space-y-8">
             {[
               { name: 'Dr. Ionescu', role: 'Vet. Manager', perf: 98 },
               { name: 'Ing. Stan', role: 'Prod. Manager', perf: 92 },
             ].map((m, i) => (
               <div key={i} className="flex items-center gap-6">
                  <div className="w-14 h-14 bg-[#F0F4F8] rounded-2xl flex items-center justify-center font-bold text-lg text-[#2C5282]">{m.name.charAt(4)}</div>
                  <div className="flex-1">
                     <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-bold">{m.name}</span>
                        <span className="text-xs font-bold text-[#2C5282]">{m.perf}%</span>
                     </div>
                     <div className="w-full bg-[#EDF2F7] h-2 rounded-full overflow-hidden">
                        <div className="bg-[#2C5282] h-full" style={{ width: `${m.perf}%` }}></div>
                     </div>
                  </div>
               </div>
             ))}
          </div>
          <button onClick={() => setSection('TEAM_PERFORMANCE')} className="mt-10 text-[10px] font-bold uppercase tracking-widest text-[#2C5282] flex items-center gap-2">
             Evaluări & Rezultate <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}

function FinancialUI() {
  return (
    <div className="space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <span className="text-[10px] font-bold text-[#2C5282] uppercase tracking-[0.4em]">Control Bugetar</span>
          <h1 className="text-4xl font-light text-[#1A202C] italic font-serif">Financiar Real</h1>
        </div>
        <button className="flex items-center gap-3 px-8 py-4 bg-white border border-[#E2E8F0] rounded-2xl text-[10px] font-bold uppercase tracking-widest shadow-sm hover:shadow-md transition-all">
          <Upload size={18} /> Importă Extras / Facturi
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-emerald-600 p-10 rounded-[3rem] text-white shadow-xl">
             <h4 className="text-[10px] font-bold uppercase opacity-60 tracking-widest mb-4">Venituri Totale</h4>
             <p className="text-4xl font-serif italic">845,000 <span className="text-sm not-italic opacity-60">RON</span></p>
             <div className="mt-8 space-y-4">
               <div className="flex justify-between items-center text-xs opacity-80 border-b border-white/10 pb-2">
                 <span>Vânzare Lapte</span>
                 <span className="font-bold">520,000 RON</span>
               </div>
               <div className="flex justify-between items-center text-xs opacity-80 border-b border-white/10 pb-2">
                 <span>Vânzare Carne</span>
                 <span className="font-bold">280,000 RON</span>
               </div>
               <div className="flex justify-between items-center text-xs opacity-80">
                 <span>Subvenții & Altele</span>
                 <span className="font-bold">45,000 RON</span>
               </div>
             </div>
          </div>

          <div className="bg-white p-10 rounded-[3rem] border border-[#E2E8F0] shadow-sm">
             <h4 className="text-[10px] font-bold uppercase text-[#718096] tracking-widest mb-4">Cheltuieli Operative</h4>
             <p className="text-4xl font-serif italic text-red-500">420,000 <span className="text-sm not-italic text-[#718096]">RON</span></p>
             <div className="mt-8 space-y-4">
               <div className="flex justify-between items-center text-xs text-[#2D3748] border-b border-[#EDF2F7] pb-2">
                 <span>Furaje & Nutriție</span>
                 <span className="font-bold uppercase tracking-tighter">210,000 RON</span>
               </div>
               <div className="flex justify-between items-center text-xs text-[#2D3748] border-b border-[#EDF2F7] pb-2">
                 <span>Salarii & Muncă</span>
                 <span className="font-bold uppercase tracking-tighter">120,000 RON</span>
               </div>
               <div className="flex justify-between items-center text-xs text-[#2D3748]">
                 <span>Medicamente / Vet</span>
                 <span className="font-bold uppercase tracking-tighter">90,000 RON</span>
               </div>
             </div>
          </div>
        </div>

        <div className="lg:col-span-2 bg-[#2D3748] p-12 rounded-[4rem] text-white flex flex-col justify-between shadow-2xl relative overflow-hidden">
           <Binoculars size={150} className="absolute -bottom-20 -right-20 opacity-10" />
           <div>
              <h3 className="text-3xl font-serif italic mb-6 text-white">Profit Net Analizat</h3>
              <div className="flex items-baseline gap-4 mb-4">
                <span className="text-6xl font-serif italic text-emerald-400">425,000</span>
                <span className="text-2xl opacity-60">RON</span>
              </div>
              <p className="text-sm opacity-60 font-medium leading-relaxed max-w-md">Calculat după toate cheltuielile directe și indirecte raportate luna aceasta. Scenariul actual depășește proiecțiile cu 8.5%.</p>
           </div>
           <div className="mt-12 group cursor-pointer">
              <div className="flex justify-between items-center mb-2">
                 <span className="text-[10px] font-bold uppercase opacity-60 tracking-widest">Atingere Target Anual</span>
                 <span className="text-sm font-bold text-emerald-400">64%</span>
              </div>
              <div className="w-full bg-white/10 h-3 rounded-full overflow-hidden border border-white/5">
                 <div className="bg-emerald-500 h-full group-hover:bg-emerald-400 transition-all" style={{ width: '64%' }}></div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}

function DetailedCostsUI() {
  return (
    <div className="space-y-8">
      <header>
        <span className="text-[10px] font-bold text-[#2C5282] uppercase tracking-[0.4em]">Gestiune Cent pentru Cent</span>
        <h1 className="text-4xl font-light text-[#1A202C] italic font-serif">Costuri Detaliate</h1>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { label: 'Cost Furaj', spent: '12.40', unit: 'RON/animal/zi', trend: 'down', color: 'text-emerald-600' },
          { label: 'Cost Muncă', spent: '4.80', unit: 'RON/litru', trend: 'up', color: 'text-red-500' },
          { label: 'Cost Medical', spent: '2.15', unit: 'RON/animal', trend: 'stable', color: 'text-brand-muted' },
        ].map(c => (
          <div key={c.label} className="bg-white p-10 rounded-[3rem] border border-brand-border shadow-sm">
             <h4 className="text-[10px] font-bold text-[#718096] uppercase tracking-[0.2em] mb-4">{c.label}</h4>
             <div className="flex items-baseline gap-2">
               <span className="text-4xl font-serif italic text-[#2D3748]">{c.spent}</span>
               <span className="text-[9px] font-bold uppercase tracking-tight text-[#718096]">{c.unit}</span>
             </div>
             <div className={`mt-6 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest ${c.color}`}>
                {c.trend === 'up' && <ArrowUpRight size={14} />}
                {c.trend === 'down' && <ArrowDownRight size={14} />}
                {c.trend} vs Săpt. Trecută
             </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-[3.5rem] border border-brand-border shadow-sm overflow-hidden">
         <div className="p-10 border-b border-[#EDF2F7] flex justify-between items-center bg-[#F7FAFC]">
            <h3 className="text-xl font-serif italic">Centru de Costuri</h3>
            <button className="text-[10px] font-bold uppercase tracking-widest text-[#2C5282] border-b-2 border-[#2C5282] pb-1">An curent</button>
         </div>
         <div className="divide-y divide-[#EDF2F7]">
            {[
              { cat: 'Nutriție & Furajare', val: '450.0k', pct: '42%', color: 'bg-emerald-500' },
              { cat: 'Resurse Umane', val: '280.0k', pct: '26%', color: 'bg-blue-500' },
              { cat: 'Sănătate & Medicamente', val: '120.0k', pct: '11%', color: 'bg-purple-500' },
              { cat: 'Utilități & Energie', val: '95.0k', pct: '9%', color: 'bg-[#2D3748]' },
              { cat: 'Amortizare & Întreținere', val: '130.0k', pct: '12%', color: 'bg-orange-500' },
            ].map((i, idx) => (
              <div key={idx} className="p-8 flex justify-between items-center hover:bg-[#FBU_SURFACE] transition-all">
                <div className="flex items-center gap-4 flex-1 max-w-sm">
                   <div className={`w-3 h-3 rounded-full ${i.color}`}></div>
                   <span className="text-sm font-bold text-[#2D3748]">{i.cat}</span>
                </div>
                <div className="text-right flex items-center gap-12">
                   <div>
                      <p className="text-[10px] font-bold text-[#A0AEC0] uppercase tracking-widest">Total</p>
                      <p className="text-sm font-bold">{i.val} RON</p>
                   </div>
                   <div className="w-16">
                      <p className="text-[10px] font-bold text-[#A0AEC0] uppercase tracking-widest">Sursă</p>
                      <p className="text-sm font-bold text-[#2C5282]">{i.pct}</p>
                   </div>
                </div>
              </div>
            ))}
         </div>
      </div>
    </div>
  );
}

function KPIUI() {
  return (
    <div className="space-y-8">
      <header>
        <span className="text-[10px] font-bold text-[#2C5282] uppercase tracking-[0.4em]">Indicatori de Sănătate Business</span>
        <h1 className="text-4xl font-light text-[#1A202C] italic font-serif">KPI-uri Cheie</h1>
      </header>

      <div className="bg-white p-12 rounded-[4rem] border border-brand-border shadow-sm">
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            {[
              { label: 'Cost / Litru Lapte', val: '1.45', unit: 'RON', status: 'OPTIM' },
              { label: 'Profit / Animal (Net)', val: '245', unit: 'RON/luna', status: 'CRESCUT' },
              { label: 'Mortalitate', val: '1.2%', unit: 'Total', status: 'SCĂZUT' },
              { label: 'Fertilitate (CR)', val: '58%', unit: 'Rată', status: 'ATENȚIE' },
            ].map(kpi => (
              <div key={kpi.label} className="space-y-4">
                 <div className="w-20 h-20 bg-[#F0F4F8] rounded-full flex items-center justify-center mx-auto shadow-inner">
                    <Target className="text-[#2C5282] opacity-20" size={32} />
                 </div>
                 <div>
                    <p className="text-[10px] font-bold text-[#718096] uppercase tracking-widest mb-1">{kpi.label}</p>
                    <p className="text-3xl font-serif italic text-[#2D3748]">{kpi.val} <span className="text-xs not-italic">{kpi.unit}</span></p>
                 </div>
                 <div className={`text-[8px] font-bold px-3 py-1 rounded inline-block tracking-tighter ${kpi.status === 'OPTIM' || kpi.status === 'SCĂZUT' ? 'bg-emerald-100 text-emerald-700' : 'bg-orange-100 text-orange-700'}`}>
                    {kpi.status}
                 </div>
              </div>
            ))}
         </div>
      </div>

      <div className="bg-[#1a1a1a] p-12 rounded-[4rem] text-white flex flex-col items-center text-center shadow-2xl">
         <TrendingUp className="text-brand-primary opacity-30 mb-8" size={60} />
         <h3 className="text-3xl font-serif italic mb-4">Evoluție KPI Multianual</h3>
         <p className="text-sm opacity-50 font-medium leading-relaxed max-w-lg mb-10 italic">Urmează trendul de automatizare pentru a scădea costul pe litru cu încă 12% conform proiecțiilor AI.</p>
         <button className="px-10 py-5 bg-brand-primary text-white rounded-2xl text-[10px] font-bold uppercase tracking-widest hover:scale-105 transition-all">Deschide Analiză Istorică</button>
      </div>
    </div>
  );
}

function InvestmentsUI() {
  return (
    <div className="space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <span className="text-[10px] font-bold text-[#2C5282] uppercase tracking-[0.4em]">Creștere Capital</span>
          <h1 className="text-4xl font-light text-[#1A202C] italic font-serif">Investiții & ROI</h1>
        </div>
        <button className="flex items-center gap-3 px-8 py-4 bg-[#2C5282] text-white rounded-2xl text-[10px] font-bold uppercase tracking-widest shadow-xl">
           <Plus size={18} /> Adaugă Investiție Nouă
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
         <div className="bg-white p-12 rounded-[4rem] border border-brand-border shadow-sm">
            <h3 className="text-2xl font-serif italic mb-10">Randament Proiecte Active</h3>
            <div className="space-y-8">
               {[
                 { p: 'Sistem Robotizat Mulgere', roi: 18, recovery: '36 luni', cost: '1.2M' },
                 { p: 'Panouri Fotovoltaice', roi: 24, recovery: '48 luni', cost: '450k' },
               ].map((inv, idx) => (
                 <div key={idx} className="p-8 bg-[#F7FAFC] rounded-3xl border border-[#E2E8F0]">
                    <div className="flex justify-between items-start mb-6">
                       <h4 className="text-sm font-bold text-[#2D3748]">{inv.p}</h4>
                       <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full uppercase">ROI {inv.roi}%</span>
                    </div>
                    <div className="flex justify-between items-end">
                       <div>
                          <p className="text-[10px] font-bold text-[#A0AEC0] uppercase tracking-widest">Investiție Initială</p>
                          <p className="text-xl font-bold">{inv.cost} RON</p>
                       </div>
                       <div className="text-right">
                          <p className="text-[10px] font-bold text-[#A0AEC0] uppercase tracking-widest">Recuperare Est.</p>
                          <p className="text-sm font-bold text-[#2C5282]">{inv.recovery}</p>
                       </div>
                    </div>
                 </div>
               ))}
            </div>
         </div>

         <div className="bg-[#2D3748] p-12 rounded-[4rem] text-white flex flex-col justify-between shadow-2xl relative overflow-hidden">
            <DollarSign className="absolute top-10 right-10 opacity-20" size={100} />
            <div>
               <h3 className="text-3xl font-serif italic mb-6">Analiză ROI Echipamente AI</h3>
               <p className="text-sm opacity-60 leading-relaxed font-medium">Sistemele de monitorizare a sănătății prin senzori au redus timpul de recuperare a investiției cu 8 luni prin detectarea timpurie a patologiilor (reducerea pierderii producției).</p>
            </div>
            <div className="mt-12 space-y-6">
               <div className="flex justify-between items-center text-xs opacity-60 border-b border-white/5 pb-4">
                  <span>Timp Mediu Recuperare Portofoliu</span>
                  <span className="font-bold text-emerald-400">42 Luni</span>
               </div>
               <button className="w-full py-5 bg-white text-[#2D3748] rounded-2xl text-[10px] font-bold uppercase tracking-widest hover:bg-[#EDF2F7] transition-all">
                  Vizualizează Estimări Profit Viitor
               </button>
            </div>
         </div>
      </div>
    </div>
  );
}

function Binoculars(props: any) {
  return (
    <svg 
      {...props} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M8 7V6c0-1.1.9-2 2-2h4a2 2 0 0 1 2 2v1" />
      <path d="M10 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0" />
      <circle cx="7" cy="15" r="3" />
      <circle cx="17" cy="15" r="3" />
      <path d="M9 15h6" />
    </svg>
  );
}

function ComingSoonUI({ label }: { label: string }) {
  return (
    <div className="h-[60vh] flex flex-col items-center justify-center text-center relative overflow-hidden bg-white rounded-[4rem] border border-brand-border shadow-sm">
      <div className="absolute top-0 left-0 w-full h-1 bg-[#2C5282] animate-pulse"></div>
      <div className="w-24 h-24 bg-brand-surface rounded-full flex items-center justify-center mb-8 shadow-inner">
         <Search className="text-[#A0AEC0] opacity-20" size={40} />
      </div>
      <h2 className="font-serif italic text-4xl text-[#2C5282] mb-4 tracking-tight">{label}</h2>
      <p className="text-[10px] font-bold text-brand-muted uppercase tracking-[0.5em] mb-12">Modul Proprietar în curs de optimizare</p>
      
      <div className="max-w-md bg-brand-surface p-8 rounded-3xl border border-brand-border">
        <h4 className="text-xs font-bold uppercase tracking-widest mb-4 italic">Capabilități în Lucru</h4>
        <ul className="text-[9px] text-[#718096] uppercase font-bold space-y-3 leading-loose tracking-widest">
           <li>• Generare Rapoarte Executive (1 Pagina Automată)</li>
           <li>• Proiecții & Scenarii Optimizate prin AI</li>
           <li>• Sistem de Control Activitate Echipă</li>
           <li>• Auditor Digital pentru Trasabilitate & Date</li>
        </ul>
      </div>
    </div>
  );
}
