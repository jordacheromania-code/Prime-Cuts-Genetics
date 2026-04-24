import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  Plus, 
  Table as TableIcon, 
  Users, 
  TrendingUp, 
  Dna, 
  ShieldCheck, 
  Truck, 
  FileText, 
  BarChart3, 
  MessageSquare, 
  Calendar, 
  ShoppingBag, 
  CreditCard,
  Upload,
  Search,
  ChevronRight,
  Filter,
  MapPin,
  Bell
} from 'lucide-react';
import { AssociationAnimal, Member } from '../../types';

interface AssociationDashboardProps {
  onBack: () => void;
}

type AssociationSection = 
  | 'OVERVIEW'
  | 'CENTRAL_REGISTRY' 
  | 'MEMBERS' 
  | 'PRODUCTION' 
  | 'GENETICS' 
  | 'HEALTH' 
  | 'TRACEABILITY' 
  | 'APIA' 
  | 'STATS' 
  | 'COMMUNICATION' 
  | 'EVENTS' 
  | 'MARKETPLACE' 
  | 'FINANCIAL';

export default function AssociationDashboard({ onBack }: AssociationDashboardProps) {
  const [activeSection, setActiveSection] = useState<AssociationSection>('OVERVIEW');
  const [searchQuery, setSearchQuery] = useState('');

  const sections = [
    { id: 'OVERVIEW', label: 'Tablou de Bord', shortLabel: 'Tablou', icon: TableIcon },
    { id: 'CENTRAL_REGISTRY', label: 'Registru Central', shortLabel: 'Animale', icon: TableIcon },
    { id: 'MEMBERS', label: 'Management Membri', shortLabel: 'Membri', icon: Users },
    { id: 'PRODUCTION', label: 'Colectare Producție', shortLabel: 'Producție', icon: TrendingUp },
    { id: 'GENETICS', label: 'Reproducție & Genetică', shortLabel: 'Genetică', icon: Dna },
    { id: 'HEALTH', label: 'Sănătate Asociație', shortLabel: 'Sănătate', icon: ShieldCheck },
    { id: 'TRACEABILITY', label: 'Trasabilitate', shortLabel: 'Istoric', icon: Truck },
    { id: 'APIA', label: 'Subvenții APIA', shortLabel: 'APIA', icon: FileText },
    { id: 'STATS', label: 'Rapoarte & Statistici', shortLabel: 'Stats', icon: BarChart3 },
    { id: 'COMMUNICATION', label: 'Comunicare', shortLabel: 'Mesaje', icon: MessageSquare },
    { id: 'EVENTS', label: 'Evenimente & Controale', shortLabel: 'Control', icon: Calendar },
    { id: 'MARKETPLACE', label: 'Marketplace Intern', shortLabel: 'Târg', icon: ShoppingBag },
    { id: 'FINANCIAL', label: 'Management Cotizații', shortLabel: 'Financiar', icon: CreditCard },
  ];

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex flex-col font-sans">
      <header className="px-10 py-6 border-b border-brand-border bg-white flex items-center justify-between sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-brand-secondary rounded-full flex items-center justify-center">
            <div className="w-3 h-3 border border-white rounded-full"></div>
          </div>
          <span className="text-lg font-bold tracking-tight text-brand-secondary font-serif italic uppercase">PRIME CUTS • ASOCIAȚIE</span>
        </div>
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-brand-muted font-bold text-[10px] uppercase tracking-widest hover:text-brand-secondary transition-all"
        >
          <ChevronLeft size={16} /> Portal Principal
        </button>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar Navigation */}
        <aside className="w-80 bg-white border-r border-brand-border overflow-y-auto hidden lg:block">
          <nav className="p-6 space-y-1">
            {sections.map((section) => {
              const Icon = section.icon;
              return (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id as AssociationSection)}
                  className={`w-full flex items-center gap-3 px-5 py-4 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${
                    activeSection === section.id 
                    ? 'bg-brand-secondary text-white shadow-lg' 
                    : 'text-brand-muted hover:bg-[#F1F3F5] hover:text-brand-text'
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
        <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-brand-border z-30 p-2 overflow-x-auto shadow-[0_-10px_30px_rgba(0,0,0,0.05)]">
          <div className="flex gap-2">
            {sections.map((section) => {
              const Icon = section.icon;
              return (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id as AssociationSection)}
                  className={`flex flex-col items-center justify-center min-w-[70px] p-2 rounded-lg transition-all ${
                    activeSection === section.id 
                    ? 'bg-brand-secondary text-white' 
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

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-8 lg:p-14 pb-32 lg:pb-14">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              {activeSection === 'OVERVIEW' && <OverviewUI setSection={setActiveSection} />}
              {activeSection === 'CENTRAL_REGISTRY' && <RegistryUI />}
              {activeSection === 'MEMBERS' && <MembersUI />}
              {activeSection === 'PRODUCTION' && <ProductionUI />}
              {activeSection === 'FINANCIAL' && <FinancialUI />}
              {/* Other sections handled by placeholder for now to save tokens/time, then expanded */}
              {!['OVERVIEW', 'CENTRAL_REGISTRY', 'MEMBERS', 'PRODUCTION', 'FINANCIAL'].includes(activeSection) && <ComingSoonUI section={activeSection} label={sections.find(s => s.id === activeSection)?.label || activeSection} />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

function OverviewUI({ setSection }: { setSection: (s: AssociationSection) => void }) {
  return (
    <div className="space-y-12">
      <header>
        <span className="text-[10px] font-bold text-brand-secondary uppercase tracking-[0.4em] mb-4 block">Regional Hub</span>
        <h1 className="text-5xl font-light text-brand-text italic font-serif">Panou Control Asociație</h1>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Membri', val: '124', unit: 'Ferme', icon: '👨‍🌾', id: 'MEMBERS' },
          { label: 'Registru Central', val: '3,450', unit: 'Bovine', icon: '🐄', id: 'CENTRAL_REGISTRY' },
          { label: 'Cotizații Lună', val: '92%', unit: 'Încasat', icon: '💰', id: 'FINANCIAL' },
          { label: 'Colectare Azi', val: '12.5', unit: 'To Lapte', icon: '🥛', id: 'PRODUCTION' },
        ].map(card => (
          <div key={card.id} className="bg-white p-8 rounded-[2.5rem] border border-brand-border shadow-sm flex flex-col justify-between hover:shadow-md transition-all">
            <div className="text-3xl mb-6">{card.icon}</div>
            <div>
              <h3 className="font-bold text-xs uppercase tracking-widest text-brand-muted">{card.label}</h3>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-4xl font-serif italic text-brand-secondary">{card.val}</span>
                <span className="text-xs font-bold text-brand-muted uppercase">{card.unit}</span>
              </div>
            </div>
            <button 
              onClick={() => setSection(card.id as AssociationSection)}
              className="mt-8 text-[10px] font-bold uppercase tracking-widest text-brand-secondary hover:translate-x-2 transition-transform flex items-center gap-2"
            >
              Gestionează <ChevronRight size={14} />
            </button>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-brand-primary p-12 rounded-[3.5rem] text-white shadow-2xl relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-3xl font-serif italic mb-4">Alerte & Notificări</h3>
            <div className="space-y-4">
              <div className="p-4 bg-white/10 rounded-2xl flex items-center gap-4">
                <Bell className="text-emerald-400" />
                <p className="text-sm">Control APIA programat în zona Nord - 12 Ferme vizate.</p>
              </div>
              <div className="p-4 bg-white/10 rounded-2xl flex items-center gap-4">
                <ShieldCheck className="text-orange-400" />
                <p className="text-sm">Focar semnalat la limita de județ. Verificări obligatorii.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-12 rounded-[3.5rem] border border-brand-border shadow-sm">
          <h3 className="text-2xl font-serif italic mb-6">Activitate Recentă</h3>
          <div className="space-y-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="flex gap-4 items-start pb-6 border-b border-brand-border last:border-0 last:pb-0">
                <div className="w-10 h-10 bg-brand-surface rounded-full flex items-center justify-center text-xs">🔔</div>
                <div>
                  <p className="text-sm font-bold">Actualizare Registru: Ferma "Valea Verde"</p>
                  <p className="text-[10px] text-brand-muted uppercase font-bold mt-1">Acum 2 ore • +5 capete tineret</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function RegistryUI() {
  const [filter, setFilter] = useState('ALL');
  
  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <span className="text-[10px] font-bold text-brand-secondary uppercase tracking-[0.4em]">Registru Național</span>
          <h1 className="text-4xl font-light text-brand-text italic font-serif">Bază de Date Centrală</h1>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-6 py-3 bg-white border border-brand-border rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-brand-surface transition-all">
            <Upload size={16} /> Import Doc
          </button>
          <button className="flex items-center gap-2 px-6 py-3 bg-brand-secondary text-white rounded-xl text-[10px] font-bold uppercase tracking-widest shadow-lg">
            <Plus size={16} /> Adaugă Animal
          </button>
        </div>
      </header>

      <div className="bg-white p-8 rounded-[3rem] border border-brand-border shadow-sm">
        <div className="flex gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-muted" size={18} />
            <input className="w-full bg-brand-surface border border-brand-border rounded-2xl p-4 pl-12 text-sm outline-none" placeholder="Caută după Crotaliu, Rasă sau Fermier..." />
          </div>
          <button className="px-6 bg-brand-surface border border-brand-border rounded-2xl flex items-center justify-center text-brand-muted">
            <Filter size={20} />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-[#F8F9FA] border-b border-brand-border">
              <tr>
                <th className="p-5 text-[10px] font-bold uppercase tracking-widest text-brand-muted">Nr. Crotaliu</th>
                <th className="p-5 text-[10px] font-bold uppercase tracking-widest text-brand-muted">Rasă</th>
                <th className="p-5 text-[10px] font-bold uppercase tracking-widest text-brand-muted">Vârstă</th>
                <th className="p-5 text-[10px] font-bold uppercase tracking-widest text-brand-muted">Proprietar</th>
                <th className="p-5 text-[10px] font-bold uppercase tracking-widest text-brand-muted">Status</th>
                <th className="p-5"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border">
              {[
                { tag: 'RO 123 456', breed: 'Bălțată', age: '3 ani', owner: 'Ion Popescu', status: 'ACTIV' },
                { tag: 'RO 987 654', breed: 'Angus', age: '18 luni', owner: 'Ferma Lacto-V', status: 'ACTIV' },
                { tag: 'RO 444 321', breed: 'Jersey', age: '5 ani', owner: 'Mihai Radu', status: 'VINDUT' },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-brand-surface/30 transition-all">
                  <td className="p-5 text-sm font-bold text-brand-secondary">{row.tag}</td>
                  <td className="p-5 text-sm font-medium">{row.breed}</td>
                  <td className="p-5 text-sm font-medium">{row.age}</td>
                  <td className="p-5 text-sm font-bold">{row.owner}</td>
                  <td className="p-5">
                    <span className={`px-3 py-1 rounded-full text-[9px] font-bold tracking-tighter ${row.status === 'ACTIV' ? 'bg-emerald-100 text-emerald-700' : 'bg-brand-border text-brand-muted'}`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="p-5 text-right">
                    <button className="text-brand-muted hover:text-brand-secondary transition-colors">
                      <ChevronRight size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function MembersUI() {
  return (
    <div className="space-y-8">
      <header>
        <span className="text-[10px] font-bold text-brand-secondary uppercase tracking-[0.4em]">Resurse Umane</span>
        <h1 className="text-4xl font-light text-brand-text italic font-serif">Management Membri</h1>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { name: 'Ion Popescu', farm: 'Stâna Dacilor', location: 'Sibiu', animals: 45, status: 'PAID' },
          { name: 'Maria Ionescu', farm: 'BioLact', location: 'Covasna', animals: 82, status: 'UNPAID' },
          { name: 'Gheorghe Stan', farm: 'Valea Verde', location: 'Brașov', animals: 120, status: 'PAID' },
        ].map((member, i) => (
          <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-brand-border shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-6">
                <div className="w-12 h-12 bg-brand-surface rounded-full flex items-center justify-center text-xl font-serif">
                  {member.name.charAt(0)}
                </div>
                <span className={`text-[9px] px-3 py-1 rounded-full font-bold tracking-tighter ${member.status === 'PAID' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                  {member.status === 'PAID' ? 'COTIZAȚIE OK' : 'RESTANT'}
                </span>
              </div>
              <h3 className="font-bold text-lg">{member.name}</h3>
              <p className="text-[10px] text-brand-muted font-bold uppercase tracking-widest mt-1">{member.farm}</p>
              
              <div className="mt-6 space-y-3">
                <div className="flex items-center gap-2 text-xs text-brand-muted">
                  <MapPin size={14} /> {member.location}
                </div>
                <div className="flex items-center gap-2 text-xs text-brand-muted">
                  <TableIcon size={14} /> {member.animals} Capete
                </div>
              </div>
            </div>
            <button className="mt-8 w-full py-3 border border-brand-border rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-brand-surface transition-all">
              Vezi Profil Fermier
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProductionUI() {
  return (
    <div className="space-y-8">
      <header>
        <span className="text-[10px] font-bold text-brand-secondary uppercase tracking-[0.4em]">Performanță</span>
        <h1 className="text-4xl font-light text-brand-text italic font-serif">Colectare Producție</h1>
      </header>

      <div className="bg-white p-12 rounded-[3.5rem] border border-brand-border shadow-sm">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h3 className="font-bold text-sm uppercase tracking-widest">Centralizare Producție Lapte</h3>
            <p className="text-xs text-brand-muted font-medium mt-1">Date colectate de la membri și puncte de colectare.</p>
          </div>
          <button className="p-4 bg-brand-surface border border-brand-border rounded-2xl">
            <TrendingUp className="text-brand-secondary" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-[#F8F9FA] p-8 rounded-3xl border border-brand-border">
             <h4 className="font-bold text-xs uppercase tracking-widest text-brand-muted mb-6">Top Zone Productive</h4>
             <div className="space-y-6">
                {[
                  { label: 'Zona Nord (Maramureș)', val: '45,000 L', pct: '85%' },
                  { label: 'Zona Sud (Ilfov)', val: '12,500 L', pct: '25%' },
                  { label: 'Zona Centru (Brașov)', val: '33,900 L', pct: '60%' },
                ].map(item => (
                  <div key={item.label} className="space-y-2">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-brand-muted uppercase">{item.label}</span>
                      <span className="text-brand-secondary">{item.val}</span>
                    </div>
                    <div className="w-full bg-white h-2 rounded-full overflow-hidden">
                      <div className="bg-brand-secondary h-full rounded-full" style={{ width: item.pct }}></div>
                    </div>
                  </div>
                ))}
             </div>
          </div>
          <div className="flex flex-col justify-center text-center p-8">
             <div className="text-6xl text-brand-muted/10 mb-6 drop-shadow-sm font-serif italic">AI Sync</div>
             <p className="text-xs text-brand-muted font-bold uppercase tracking-widest leading-loose">
               Încarcă borderourile de colectare sub formă de poză sau document.<br/>
               Sistemul va procesa automat datele și le va centraliza pe fiecare membru.
             </p>
             <button className="mt-8 mx-auto px-10 py-5 bg-brand-primary text-white rounded-2xl text-xs font-bold uppercase tracking-widest shadow-xl hover:shadow-2xl transition-all">
               Procesează Documente
             </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function FinancialUI() {
  return (
    <div className="space-y-8">
      <header>
        <span className="text-[10px] font-bold text-brand-secondary uppercase tracking-[0.4em]">Trezorerie</span>
        <h1 className="text-4xl font-light text-brand-text italic font-serif">Management Cotizații</h1>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 bg-brand-secondary p-12 rounded-[3.5rem] text-white flex flex-col justify-between shadow-2xl">
          <div>
            <span className="text-[9px] font-bold opacity-60 uppercase tracking-widest">Buget Curent</span>
            <div className="text-5xl font-serif italic mt-2 whitespace-nowrap">425,000 RON</div>
            <p className="text-xs opacity-70 mt-6 font-medium leading-relaxed uppercase tracking-widest">Bilanț calculat la data de 01 mai 2026</p>
          </div>
          <div className="mt-12 space-y-4">
             <div className="p-5 bg-white/10 rounded-2xl flex justify-between items-center">
                <span className="text-[10px] font-bold uppercase tracking-widest">Cotizații Încăsate</span>
                <span className="text-emerald-400 font-bold">12,400 RON</span>
             </div>
             <button className="w-full py-4 bg-white text-brand-secondary rounded-xl text-[10px] font-bold uppercase tracking-widest shadow-lg">Emite Raport Financiar</button>
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-[3.5rem] border border-brand-border shadow-sm overflow-hidden flex flex-col">
          <div className="p-8 border-b border-brand-border flex justify-between items-center">
             <h3 className="font-bold text-sm uppercase tracking-widest">Listă Plăți Restante</h3>
             <button className="text-xs font-bold text-brand-secondary uppercase tracking-widest">Trimite Notificări</button>
          </div>
          <div className="flex-1 overflow-y-auto">
             <div className="divide-y divide-brand-border">
                {[1, 2, 3, 4, 5].map(i => (
                  <div key={i} className="p-6 flex justify-between items-center hover:bg-brand-surface/30 transition-all">
                    <div className="flex items-center gap-4">
                      <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center text-[10px] font-bold text-red-600">!</div>
                      <div>
                        <p className="text-sm font-bold">Ferma Speranța</p>
                        <p className="text-[9px] text-brand-muted uppercase font-bold">Transilvania Sud • Trimestrul 1</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-red-600">- 450 RON</p>
                      <button className="text-[8px] font-bold uppercase tracking-widest text-brand-secondary mt-1">Detalii</button>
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

function ComingSoonUI({ section, label }: { section: string; label: string }) {
  return (
    <div className="h-[60vh] flex flex-col items-center justify-center text-center relative overflow-hidden bg-white rounded-[4rem] border border-brand-border shadow-sm">
      <div className="absolute top-0 left-0 w-full h-1 bg-brand-secondary animate-pulse"></div>
      <div className="w-24 h-24 bg-brand-surface rounded-full flex items-center justify-center mb-8 shadow-inner">
         <Search className="text-brand-muted opacity-20" size={40} />
      </div>
      <h2 className="font-serif italic text-4xl text-brand-secondary mb-4 tracking-tight">{label}</h2>
      <p className="text-[10px] font-bold text-brand-muted uppercase tracking-[0.5em] mb-12">Sistem AI în curs de configurare</p>
      
      <div className="max-w-md bg-brand-surface p-8 rounded-3xl border border-brand-border">
        <h4 className="text-xs font-bold uppercase tracking-widest mb-4 italic">Capabilități Viitoare</h4>
        <ul className="text-[9px] text-brand-muted uppercase font-bold space-y-3 leading-loose tracking-widest">
           <li>• Procesare Documente Excel/PDF (Dosare APIA)</li>
           <li>• Trasabilitate Automată prin scanare QR</li>
           <li>• Marketplace Inteligent (Cerere & Ofertă)</li>
           <li>• Raportare Genetică Avansată</li>
        </ul>
      </div>
    </div>
  );
}
