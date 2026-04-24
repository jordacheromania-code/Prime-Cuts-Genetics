import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  Users, 
  Stethoscope, 
  Calendar, 
  AlertCircle, 
  Package, 
  CreditCard, 
  BarChart3, 
  ShieldCheck, 
  Truck, 
  MessageSquare, 
  BookOpen,
  Search,
  Plus,
  Upload,
  ChevronRight,
  Filter,
  MapPin,
  Clock,
  Briefcase
} from 'lucide-react';
import { Member, VeterinaryVisit, MedicalRecord, Medicine } from '../../types';

interface VeterinaryDashboardProps {
  onBack: () => void;
}

type VeterinarySection = 
  | 'OVERVIEW'
  | 'CLIENTS'
  | 'ANIMAL_RECORDS'
  | 'TREATMENTS'
  | 'APPOINTMENTS'
  | 'EMERGENCIES'
  | 'STOCK'
  | 'FINANCIAL'
  | 'ANALYSIS'
  | 'DOCUMENTS'
  | 'ROUTES'
  | 'COMMUNICATION'
  | 'PROTOCOLS';

export default function VeterinaryDashboard({ onBack }: VeterinaryDashboardProps) {
  const [activeSection, setActiveSection] = useState<VeterinarySection>('OVERVIEW');

  const sections = [
    { id: 'OVERVIEW', label: 'Tablou de Bord', shortLabel: 'Tablou', icon: BarChart3 },
    { id: 'CLIENTS', label: 'Management Clienți', shortLabel: 'Clienți', icon: Users },
    { id: 'ANIMAL_RECORDS', label: 'Evidență Animale', shortLabel: 'Animale', icon: Briefcase },
    { id: 'TREATMENTS', label: 'Tratamente & Intervenții', shortLabel: 'Tratamente', icon: Stethoscope },
    { id: 'APPOINTMENTS', label: 'Programări & Teren', shortLabel: 'Calendar', icon: Calendar },
    { id: 'EMERGENCIES', label: 'Urgențe & Alerte', shortLabel: 'Urgențe', icon: AlertCircle },
    { id: 'STOCK', label: 'Stoc Medicamente', shortLabel: 'Stoc', icon: Package },
    { id: 'FINANCIAL', label: 'Facturare & Încasări', shortLabel: 'Financiar', icon: CreditCard },
    { id: 'ANALYSIS', label: 'Istoric & Analiză', shortLabel: 'Analiză', icon: BarChart3 },
    { id: 'DOCUMENTS', label: 'Documente & Conformitate', shortLabel: 'Acte', icon: ShieldCheck },
    { id: 'ROUTES', label: 'Optimizare Trasee', shortLabel: 'Trasee', icon: Truck },
    { id: 'COMMUNICATION', label: 'Comunicare Fermieri', shortLabel: 'Mesaje', icon: MessageSquare },
    { id: 'PROTOCOLS', label: 'Protocoluri & Ghiduri', shortLabel: 'Protocoale', icon: BookOpen },
  ];

  return (
    <div className="min-h-screen bg-[#F7F9FC] flex flex-col font-sans">
      <header className="px-10 py-6 border-b border-brand-border bg-white flex items-center justify-between sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-brand-primary rounded-full flex items-center justify-center">
            <Stethoscope size={18} className="text-white" />
          </div>
          <span className="text-lg font-bold tracking-tight text-brand-primary font-serif italic uppercase">PRIME CUTS • CABINET VETERINAR</span>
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
                  onClick={() => setActiveSection(section.id as VeterinarySection)}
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

        {/* Mobile Nav */}
        <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-brand-border z-30 p-2 overflow-x-auto shadow-[0_-5px_20px_rgba(0,0,0,0.05)]">
          <div className="flex gap-2">
            {sections.map((section) => {
              const Icon = section.icon;
              return (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id as VeterinarySection)}
                  className={`flex flex-col items-center justify-center min-w-[75px] p-2 rounded-lg transition-all ${
                    activeSection === section.id 
                    ? 'bg-brand-primary text-white' 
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

        {/* Main Area */}
        <main className="flex-1 overflow-y-auto p-8 lg:p-14 pb-32 lg:pb-14">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3 }}
            >
              {activeSection === 'OVERVIEW' && <OverviewUI setSection={setActiveSection} />}
              {activeSection === 'CLIENTS' && <ClientsUI />}
              {activeSection === 'TREATMENTS' && <TreatmentsUI />}
              {activeSection === 'STOCK' && <StockUI />}
              {activeSection === 'EMERGENCIES' && <EmergenciesUI />}
              {!['OVERVIEW', 'CLIENTS', 'TREATMENTS', 'STOCK', 'EMERGENCIES'].includes(activeSection) && 
                <ComingSoonUI label={sections.find(s => s.id === activeSection)?.label || activeSection} />
              }
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

function OverviewUI({ setSection }: { setSection: (s: VeterinarySection) => void }) {
  return (
    <div className="space-y-12">
      <header>
        <span className="text-[10px] font-bold text-brand-primary uppercase tracking-[0.4em] mb-4 block">Gestiune Cabinet</span>
        <h1 className="text-5xl font-light text-brand-text italic font-serif">Panou Control Veterinar</h1>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Vizite Azi', val: '6', unit: 'Ferme', icon: '📅', id: 'APPOINTMENTS' },
          { label: 'Urgențe', val: '2', unit: 'Alerta', icon: '🚨', id: 'EMERGENCIES' },
          { label: 'Total Clienți', val: '48', unit: 'Fermieri', icon: '👨‍🌾', id: 'CLIENTS' },
          { label: 'Stoc Minim', val: '4', unit: 'Produse', icon: '💊', id: 'STOCK' },
        ].map(card => (
          <div key={card.id} className="bg-white p-8 rounded-[2.5rem] border border-brand-border shadow-sm flex flex-col justify-between hover:shadow-md transition-all">
            <div className="text-3xl mb-6">{card.icon}</div>
            <div>
              <h3 className="font-bold text-[10px] uppercase tracking-widest text-brand-muted">{card.label}</h3>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-4xl font-serif italic text-brand-primary">{card.val}</span>
                <span className="text-[10px] font-bold text-brand-muted uppercase tracking-tighter">{card.unit}</span>
              </div>
            </div>
            <button 
              onClick={() => setSection(card.id as VeterinarySection)}
              className="mt-8 text-[10px] font-bold uppercase tracking-widest text-brand-primary flex items-center gap-2"
            >
              Accesează <ChevronRight size={14} />
            </button>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="bg-brand-primary p-12 rounded-[3.5rem] text-white shadow-2xl flex flex-col justify-between">
           <div>
              <div className="flex justify-between items-start mb-10">
                 <h3 className="text-3xl font-serif italic">Programări Astăzi</h3>
                 <Calendar className="opacity-40" size={32} />
              </div>
              <div className="space-y-4">
                 {[
                   { time: '09:00', farm: 'Ferma Popescu', type: 'Recoltare probe' },
                   { time: '11:45', farm: 'AgroLact Brașov', type: 'Control gestație' },
                   { time: '14:30', farm: 'Valea Verde', type: 'Vaccinare tineret' },
                 ].map((p, i) => (
                   <div key={i} className="flex gap-4 p-4 bg-white/10 rounded-2xl">
                      <div className="font-bold text-xs opacity-70">{p.time}</div>
                      <div>
                         <p className="text-sm font-bold">{p.farm}</p>
                         <p className="text-[10px] uppercase tracking-widest opacity-60 mt-1">{p.type}</p>
                      </div>
                   </div>
                 ))}
              </div>
           </div>
           <button onClick={() => setSection('APPOINTMENTS')} className="mt-10 w-full py-5 bg-white text-brand-primary rounded-2xl text-[10px] font-bold uppercase tracking-widest hover:shadow-lg transition-all">Vezi Calendar Complet</button>
        </div>

        <div className="space-y-8">
           <div className="bg-white p-10 rounded-[3.5rem] border border-brand-border shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-serif italic">AI Document Sync</h3>
                <Upload size={20} className="text-brand-muted" />
              </div>
              <p className="text-xs text-brand-muted font-bold uppercase tracking-widest leading-loose">
                Încarcă rezultate analize, rețete sau facturi medicale.<br/>
                Sistemul le integrează automat în istoricul fiecărui animal.
              </p>
              <div className="mt-6 border-2 border-dashed border-brand-border rounded-2xl p-8 text-center hover:bg-brand-surface transition-all cursor-pointer">
                 <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-brand-muted">Apasă sau trage fișiere aici</span>
              </div>
           </div>

           <div className="bg-white p-10 rounded-[3.5rem] border border-brand-border shadow-sm">
              <h3 className="text-xl font-serif italic mb-6">Statistici Tratamente</h3>
              <div className="space-y-6">
                 <div className="flex justify-between items-end">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-brand-muted">Rata de Recuperare</span>
                    <span className="text-sm font-bold text-emerald-600">92%</span>
                 </div>
                 <div className="w-full bg-brand-surface h-2 rounded-full overflow-hidden">
                    <div className="bg-emerald-500 h-full w-[92%]"></div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}

function ClientsUI() {
  return (
    <div className="space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <span className="text-[10px] font-bold text-brand-primary uppercase tracking-[0.4em]">Portofoliu</span>
          <h1 className="text-4xl font-light text-brand-text italic font-serif">Management Clienți</h1>
        </div>
        <div className="flex gap-4">
           <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-muted" size={16} />
              <input className="bg-white border border-brand-border rounded-xl py-3 pl-10 pr-6 text-xs outline-none focus:ring-1 focus:ring-brand-primary" placeholder="Caută fermier..." />
           </div>
           <button className="bg-brand-primary text-white p-3 rounded-xl shadow-lg hover:shadow-xl transition-all">
              <Plus size={20} />
           </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { name: 'Popescu Vasile', farm: 'Agro sibiu', count: 45, species: 'Bovine', last: 'Acum 3 zile' },
          { name: 'Marin Gheorghe', farm: 'BioLact', count: 120, species: 'Ovine/Bovine', last: 'Ieri' },
          { name: 'Stan Nicolae', farm: 'Ferma Verde', count: 32, species: 'Bovine', last: 'Acum 1 săptămână' },
        ].map((c, i) => (
          <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-brand-border shadow-sm flex flex-col border-l-4 border-l-brand-primary">
            <div className="flex justify-between items-center mb-6">
               <div className="w-10 h-10 bg-brand-surface rounded-full flex items-center justify-center font-bold text-xs">{c.name.charAt(0)}</div>
               <span className="text-[8px] font-bold text-brand-muted uppercase tracking-widest italic">{c.last}</span>
            </div>
            <h3 className="text-lg font-bold">{c.name}</h3>
            <p className="text-[10px] text-brand-primary font-bold uppercase tracking-widest mt-1">{c.farm}</p>
            <div className="mt-6 flex justify-between items-center border-t border-brand-border pt-6">
               <div className="text-center">
                 <p className="text-[9px] font-bold text-brand-muted uppercase">Efectiv</p>
                 <p className="text-xs font-bold">{c.count} Cap</p>
               </div>
               <div className="text-center">
                 <p className="text-[9px] font-bold text-brand-muted uppercase">Specie</p>
                 <p className="text-xs font-bold">{c.species}</p>
               </div>
               <button className="text-brand-primary hover:translate-x-1 transition-transform">
                 <ChevronRight size={20} />
               </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TreatmentsUI() {
  return (
    <div className="space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <span className="text-[10px] font-bold text-brand-primary uppercase tracking-[0.4em]">Registru Medical</span>
          <h1 className="text-4xl font-light text-brand-text italic font-serif">Tratamente & Intervenții</h1>
        </div>
        <button className="flex items-center gap-2 px-8 py-4 bg-brand-primary text-white rounded-2xl text-[10px] font-bold uppercase tracking-widest shadow-xl">
           <Plus size={18} /> Adaugă Intervenție
        </button>
      </header>

      <div className="bg-white rounded-[3rem] border border-brand-border shadow-sm overflow-hidden overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-brand-surface border-b border-brand-border">
            <tr>
              <th className="p-6 text-[10px] font-bold uppercase tracking-widest text-brand-muted">Data</th>
              <th className="p-6 text-[10px] font-bold uppercase tracking-widest text-brand-muted">Client / Animal</th>
              <th className="p-6 text-[10px] font-bold uppercase tracking-widest text-brand-muted">Diagnostic</th>
              <th className="p-6 text-[10px] font-bold uppercase tracking-widest text-brand-muted">Tratament aplicat</th>
              <th className="p-6 text-[10px] font-bold uppercase tracking-widest text-brand-muted">Medicamente</th>
              <th className="p-6 text-[10px] font-bold uppercase tracking-widest text-brand-muted">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-border">
             {[
               { date: '24 Apr', client: 'Ferma Popescu', animal: 'RO 123 44', diag: 'Mastită', treat: 'Injectabil', meds: 'Amoxicilină', status: 'In curs' },
               { date: '23 Apr', client: 'Ferma BioLact', animal: 'RO 987 00', diag: 'Control Gestație', treat: 'Ecografie', meds: '-', status: 'Finalizat' },
               { date: '22 Apr', client: 'Marin Ghe.', animal: 'Lot 15 B', diag: 'Vaccinare Carbunos', treat: 'S.C.', meds: 'Carbovax', status: 'Finalizat' },
             ].map((t, i) => (
               <tr key={i} className="hover:bg-brand-surface/30 transition-all cursor-pointer">
                  <td className="p-6 text-sm font-bold text-brand-primary whitespace-nowrap">{t.date}</td>
                  <td className="p-6">
                    <p className="text-sm font-bold">{t.client}</p>
                    <p className="text-[9px] text-brand-muted font-bold uppercase">{t.animal}</p>
                  </td>
                  <td className="p-6 text-sm font-medium">{t.diag}</td>
                  <td className="p-6 text-sm font-medium">{t.treat}</td>
                  <td className="p-6 text-sm font-bold text-brand-secondary">{t.meds}</td>
                  <td className="p-6">
                     <span className={`px-3 py-1 rounded-full text-[9px] font-bold tracking-tight ${t.status === 'Finalizat' ? 'bg-emerald-50 text-emerald-700' : 'bg-orange-50 text-orange-600'}`}>
                        {t.status.toUpperCase()}
                     </span>
                  </td>
               </tr>
             ))}
          </tbody>
        </table>
      </div>
      <div className="flex justify-center">
         <p className="text-[10px] text-brand-muted font-bold uppercase tracking-widest flex items-center gap-2">
            <Upload size={14} /> Încarcă documente scanate pentru auto-completare registru
         </p>
      </div>
    </div>
  );
}

function StockUI() {
  return (
    <div className="space-y-8">
      <header>
        <span className="text-[10px] font-bold text-brand-primary uppercase tracking-[0.4em]">Inventar Farmaceutic</span>
        <h1 className="text-4xl font-light text-brand-text italic font-serif">Stoc Medicamente & Consumabile</h1>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1 bg-white p-10 rounded-[3rem] border border-brand-border shadow-sm flex flex-col justify-between">
           <div>
              <Package className="text-brand-primary mb-6" size={40} />
              <h3 className="text-xl font-serif italic mb-4">Ajustare Stoc</h3>
              <p className="text-xs text-brand-muted font-bold uppercase tracking-widest leading-relaxed">Scanează codul de bare sau introdu manual consumabilele noi.</p>
           </div>
           <button className="mt-10 w-full py-5 bg-brand-primary text-white rounded-2xl text-[10px] font-bold uppercase tracking-widest shadow-lg">Adaugă Produs Nou</button>
        </div>

        <div className="lg:col-span-3 bg-white rounded-[3rem] border border-brand-border shadow-sm overflow-hidden flex flex-col">
           <div className="p-8 border-b border-brand-border flex justify-between items-center bg-brand-surface/50">
              <h3 className="text-lg font-serif italic">Medicamente in Depozit</h3>
              <div className="flex gap-3">
                 <button className="p-3 bg-white border border-brand-border rounded-xl text-brand-muted hover:text-brand-primary transition-all"><Plus size={16}/></button>
                 <button className="p-3 bg-white border border-brand-border rounded-xl text-brand-muted hover:text-brand-primary transition-all"><Filter size={16}/></button>
              </div>
           </div>
           <div className="flex-1 overflow-y-auto">
              <div className="divide-y divide-brand-border px-8">
                 {[
                   { name: 'Amoxicilină 250ml', stock: 12, min: 5, unit: 'Flacoane' },
                   { name: 'Oxitetraciclină', stock: 3, min: 5, unit: 'Flacoane' },
                   { name: 'Carbovax - Vaccin', stock: 45, min: 20, unit: 'Doze' },
                   { name: 'Seringi Univ. 5ml', stock: 150, min: 50, unit: 'Bucăți' },
                   { name: 'GestaTest Kit', stock: 2, min: 5, unit: 'Kituri' },
                 ].map((m, i) => (
                   <div key={i} className="py-6 flex justify-between items-center">
                      <div>
                         <p className="text-sm font-bold">{m.name}</p>
                         <p className="text-[10px] text-brand-muted font-bold uppercase tracking-widest mt-1">{m.unit}</p>
                      </div>
                      <div className="text-right">
                         <div className="flex items-center gap-3">
                            <span className={`text-sm font-bold ${m.stock <= m.min ? 'text-red-600' : 'text-brand-primary'}`}>{m.stock}</span>
                            <div className="w-24 bg-brand-surface h-1.5 rounded-full overflow-hidden">
                               <div className={`${m.stock <= m.min ? 'bg-red-500' : 'bg-brand-primary'} h-full`} style={{ width: `${(m.stock / (m.min * 3)) * 100}%` }}></div>
                            </div>
                         </div>
                         {m.stock <= m.min && <p className="text-[8px] font-bold text-red-600 uppercase tracking-widest mt-1">Stoc Critic</p>}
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

function EmergenciesUI() {
  return (
    <div className="space-y-8">
      <header>
        <span className="text-[10px] font-bold text-brand-primary uppercase tracking-[0.4em]">Prioritate Zero</span>
        <h1 className="text-4xl font-light text-brand-text italic font-serif text-red-600">Urgențe & Alerte Rapide</h1>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
         <div className="bg-red-600 p-12 rounded-[4rem] text-white flex flex-col justify-between shadow-2xl">
            <div>
               <div className="flex justify-between items-center mb-10">
                  <h3 className="text-3xl font-serif italic">Alertă Live</h3>
                  <AlertCircle size={40} className="animate-pulse" />
               </div>
               <p className="text-lg font-bold leading-relaxed mb-10 italic">"Gheorghe Marin: Ajutor, vițel blocat la fătare. Ferma BioLact Covasna. Trimis acum 2 minute."</p>
               <div className="space-y-4">
                  <div className="flex items-center gap-3 text-sm bg-white/10 p-4 rounded-3xl">
                     <MapPin size={18} />
                     <span>Localizare: DN12 Km 45, Intrare stânga</span>
                  </div>
                  <div className="flex gap-3">
                     <button className="flex-1 py-5 bg-white text-red-600 rounded-2xl font-bold text-[10px] uppercase tracking-widest shadow-xl">Preia Cazul</button>
                     <button className="px-6 border-2 border-white/30 rounded-2xl flex items-center justify-center">
                        <MessageSquare size={20} />
                     </button>
                  </div>
               </div>
            </div>
         </div>

         <div className="bg-white p-12 rounded-[4rem] border border-brand-border shadow-sm flex flex-col">
            <h3 className="text-2xl font-serif italic mb-8">Istoric Urgențe (30 zile)</h3>
            <div className="flex-1 space-y-6">
               {[1, 2, 3].map(i => (
                 <div key={i} className="flex gap-4 p-5 bg-brand-surface rounded-3xl border border-brand-border opacity-70">
                    <div className="flex-shrink-0 w-10 h-10 bg-white rounded-full flex items-center justify-center text-xs">✅</div>
                    <div>
                       <p className="text-sm font-bold">Intervenție Finalizată: Popescu V.</p>
                       <p className="text-[10px] font-bold text-brand-muted uppercase tracking-widest mt-1">Acum 2 zile • Colică abdominală • Succes</p>
                    </div>
                 </div>
               ))}
            </div>
            <div className="mt-10 p-6 bg-brand-surface rounded-3xl border border-brand-border text-center">
               <p className="text-[10px] font-bold text-brand-muted uppercase tracking-[0.2em]">Analiză Alerte: 85% Cazuri rezolvate în sub 60 min</p>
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
      <p className="text-[10px] font-bold text-brand-muted uppercase tracking-[0.5em] mb-12">Modul AI Cabinet în curs de activare</p>
      
      <div className="max-w-md bg-brand-surface p-8 rounded-3xl border border-brand-border">
        <h4 className="text-xs font-bold uppercase tracking-widest mb-4 italic">Capabilități în Lucru</h4>
        <ul className="text-[9px] text-brand-muted uppercase font-bold space-y-3 leading-loose tracking-widest">
           <li>• Procesare Documente Medicale (PDF & Scan)</li>
           <li>• Optimizare Automată a Traseului de Vizită</li>
           <li>• Generare Certificate & Rapoarte Oficiale</li>
           <li>• Protocoluri Medicale Interactive</li>
        </ul>
      </div>
    </div>
  );
}
