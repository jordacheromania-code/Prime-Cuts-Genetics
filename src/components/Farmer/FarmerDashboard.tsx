import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  Plus, 
  Table as TableIcon, 
  Milk, 
  Wheat, 
  Stethoscope, 
  Repeat, 
  DollarSign, 
  CheckSquare, 
  CloudRain, 
  Package, 
  Upload,
  FileText,
  Search,
  ChevronRight,
  Filter
} from 'lucide-react';
import { Animal } from '../../types';

interface FarmerDashboardProps {
  onBack: () => void;
}

type FarmerSection = 
  | 'OVERVIEW'
  | 'CREATE_FARM' 
  | 'ANIMALS' 
  | 'PRODUCTION' 
  | 'FEEDING' 
  | 'HEALTH' 
  | 'REPRODUCTION' 
  | 'FINANCIAL' 
  | 'TASKS' 
  | 'FIELD_WORK' 
  | 'STOCKS';

export default function FarmerDashboard({ onBack }: FarmerDashboardProps) {
  const [activeSection, setActiveSection] = useState<FarmerSection>('OVERVIEW');
  const [animals, setAnimals] = useState<Animal[]>([]);

  const sections = [
    { id: 'OVERVIEW', label: 'Tablou de Bord', shortLabel: 'Tablou', icon: TableIcon },
    { id: 'CREATE_FARM', label: 'Adaugă Animale', shortLabel: 'Adaugă', icon: Plus },
    { id: 'ANIMALS', label: 'Registru Animale', shortLabel: 'Registru', icon: FileText },
    { id: 'PRODUCTION', label: 'Producție Lapte', shortLabel: 'Producție', icon: Milk },
    { id: 'FEEDING', label: 'Furajare & Consum', shortLabel: 'Furajare', icon: Wheat },
    { id: 'HEALTH', label: 'Sănătate & Tratamente', shortLabel: 'Sănătate', icon: Stethoscope },
    { id: 'REPRODUCTION', label: 'Reproducție & Genetică', shortLabel: 'Genetică', icon: Repeat },
    { id: 'FINANCIAL', label: 'Gestiune Financiară', shortLabel: 'Financiar', icon: DollarSign },
    { id: 'TASKS', label: 'Taskuri Zilnice', shortLabel: 'Taskuri', icon: CheckSquare },
    { id: 'FIELD_WORK', label: 'Activități Teren', shortLabel: 'Teren', icon: CloudRain },
    { id: 'STOCKS', label: 'Stocuri & Inventar', shortLabel: 'Stocuri', icon: Package },
  ];

  return (
    <div className="min-h-screen bg-brand-surface flex flex-col font-sans">
      <header className="px-10 py-6 border-b border-brand-border bg-white flex items-center justify-between sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-brand-primary rounded-full flex items-center justify-center">
            <div className="w-3 h-3 border border-white rounded-sm rotate-45"></div>
          </div>
          <span className="text-lg font-bold tracking-tight text-brand-primary font-serif italic uppercase">PRIME CUTS • FERMIER</span>
        </div>
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-brand-muted font-bold text-[10px] uppercase tracking-widest hover:text-brand-primary transition-all"
        >
          <ChevronLeft size={16} /> Înapoi la portal
        </button>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar Navigation */}
        <aside className="w-72 bg-white border-r border-brand-border overflow-y-auto hidden lg:block">
          <nav className="p-6 space-y-2">
            {sections.map((section) => {
              const Icon = section.icon;
              return (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id as FarmerSection)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${
                    activeSection === section.id 
                    ? 'bg-brand-primary text-white shadow-md' 
                    : 'text-brand-muted hover:bg-brand-surface'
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
                  onClick={() => setActiveSection(section.id as FarmerSection)}
                  className={`flex flex-col items-center justify-center min-w-[80px] p-2 rounded-lg transition-all ${
                    activeSection === section.id 
                    ? 'bg-brand-primary text-white' 
                    : 'text-brand-muted'
                  }`}
                >
                  <Icon size={20} />
                  <span className="text-[8px] font-bold uppercase tracking-[0.1em] mt-1">{section.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-8 lg:p-12 pb-32 lg:pb-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {activeSection === 'OVERVIEW' && <OverviewUI setSection={setActiveSection} />}
              {activeSection === 'CREATE_FARM' && <CreateFarmUI onAddAnimals={(newAnimals) => {
                setAnimals([...animals, ...newAnimals]);
                setActiveSection('ANIMALS');
              }} />}
              {activeSection === 'ANIMALS' && <AnimalsUI animals={animals} />}
              {activeSection === 'PRODUCTION' && <ProductionUI />}
              {activeSection === 'FEEDING' && <FeedingUI />}
              {activeSection === 'HEALTH' && <HealthUI />}
              {activeSection === 'REPRODUCTION' && <ReproductionUI />}
              {activeSection === 'FINANCIAL' && <FinancialUI />}
              {activeSection === 'TASKS' && <TasksUI />}
              {activeSection === 'FIELD_WORK' && <FieldWorkUI />}
              {activeSection === 'STOCKS' && <StocksUI />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

function OverviewUI({ setSection }: { setSection: (s: FarmerSection) => void }) {
  return (
    <div className="space-y-12">
      <header>
        <span className="text-[10px] font-bold text-brand-secondary uppercase tracking-[0.3em]">Tablou de Bord</span>
        <h1 className="text-4xl font-light text-brand-text mt-2 italic font-serif">Management Fermă</h1>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-[2.5rem] border border-brand-border shadow-sm flex flex-col justify-between">
          <div className="text-3xl mb-4">🐄</div>
          <div>
            <h3 className="font-bold text-lg">Total Animale</h3>
            <p className="text-4xl font-serif italic text-brand-primary mt-2">0</p>
          </div>
          <button onClick={() => setSection('CREATE_FARM')} className="mt-8 text-[10px] font-bold uppercase tracking-widest text-brand-secondary hover:text-brand-primary transition-all flex items-center gap-2">
            Adaugă acum <ChevronRight size={14} />
          </button>
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] border border-brand-border shadow-sm flex flex-col justify-between">
          <div className="text-3xl mb-4">🥛</div>
          <div>
            <h3 className="font-bold text-lg">Producție Azi</h3>
            <p className="text-4xl font-serif italic text-brand-primary mt-2">0 <span className="text-base not-italic text-brand-muted">Litri</span></p>
          </div>
          <button onClick={() => setSection('PRODUCTION')} className="mt-8 text-[10px] font-bold uppercase tracking-widest text-brand-secondary hover:text-brand-primary transition-all flex items-center gap-2">
            Detalii producție <ChevronRight size={14} />
          </button>
        </div>

        <div className="bg-brand-primary p-8 rounded-[2.5rem] text-white shadow-xl flex flex-col justify-between">
          <div className="text-3xl mb-4">✅</div>
          <div>
            <h3 className="font-bold text-lg">Taskuri Active</h3>
            <p className="text-4xl font-serif italic text-emerald-100 mt-2">4</p>
          </div>
          <button onClick={() => setSection('TASKS')} className="mt-8 text-[10px] font-bold uppercase tracking-widest text-emerald-100 hover:text-white transition-all flex items-center gap-2">
            Vezi listă <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}

function CreateFarmUI({ onAddAnimals }: { onAddAnimals: (animals: Animal[]) => void }) {
  const [method, setMethod] = useState<'MANUAL' | 'UPLOAD'>('MANUAL');
  
  return (
    <div className="space-y-8 max-w-4xl">
      <header>
        <span className="text-[10px] font-bold text-brand-secondary uppercase tracking-[0.3em]">Configurare</span>
        <h1 className="text-4xl font-light text-brand-text mt-2 italic font-serif">Creează Ferma</h1>
      </header>

      <div className="flex gap-4 p-1 bg-brand-border/30 rounded-2xl w-fit">
        <button 
          onClick={() => setMethod('MANUAL')}
          className={`px-8 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${method === 'MANUAL' ? 'bg-white shadow-sm text-brand-primary' : 'text-brand-muted'}`}
        >
          Introducere Manuală
        </button>
        <button 
          onClick={() => setMethod('UPLOAD')}
          className={`px-8 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${method === 'UPLOAD' ? 'bg-white shadow-sm text-brand-primary' : 'text-brand-muted'}`}
        >
          Încărcare Documente
        </button>
      </div>

      {method === 'MANUAL' ? (
        <div className="bg-white p-8 md:p-12 rounded-[3.5rem] border border-brand-border shadow-sm">
          <form className="space-y-6" onSubmit={(e) => {
            e.preventDefault();
            const formData = new FormData(e.currentTarget);
            const newAnimal: Animal = {
              id: Math.random().toString(36).substr(2, 9),
              tagNumber: formData.get('tagNumber') as string,
              breed: formData.get('breed') as string,
              sex: formData.get('sex') as 'M' | 'F',
              age: formData.get('age') as string,
              category: formData.get('category') as any,
            };
            onAddAnimals([newAnimal]);
          }}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[9px] font-bold uppercase tracking-widest text-brand-secondary ml-1">Nr. Crotaliu</label>
                <input name="tagNumber" required className="w-full bg-brand-surface border border-brand-border rounded-xl p-4 text-sm font-medium focus:ring-1 focus:ring-brand-primary outline-none" placeholder="Ex: RO 123 456 789" />
              </div>
              <div className="space-y-2">
                <label className="text-[9px] font-bold uppercase tracking-widest text-brand-secondary ml-1">Rasă</label>
                <input name="breed" required className="w-full bg-brand-surface border border-brand-border rounded-xl p-4 text-sm font-medium focus:ring-1 focus:ring-brand-primary outline-none" placeholder="Ex: Bălțată Românească" />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="text-[9px] font-bold uppercase tracking-widest text-brand-secondary ml-1">Sex</label>
                <select name="sex" className="w-full bg-brand-surface border border-brand-border rounded-xl p-4 text-sm font-medium focus:ring-1 focus:ring-brand-primary outline-none">
                  <option value="F">Femelă</option>
                  <option value="M">Mascul</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[9px] font-bold uppercase tracking-widest text-brand-secondary ml-1">Vârstă</label>
                <input name="age" required className="w-full bg-brand-surface border border-brand-border rounded-xl p-4 text-sm font-medium focus:ring-1 focus:ring-brand-primary outline-none" placeholder="Ex: 2 ani" />
              </div>
              <div className="space-y-2">
                <label className="text-[9px] font-bold uppercase tracking-widest text-brand-secondary ml-1">Categorie</label>
                <select name="category" className="w-full bg-brand-surface border border-brand-border rounded-xl p-4 text-sm font-medium focus:ring-1 focus:ring-brand-primary outline-none">
                  <option value="LACTATIE">Vaci în lactație</option>
                  <option value="TINERET">Tineret</option>
                  <option value="GESTANTE">Gestante</option>
                  <option value="INGRASARE">Îngrășare</option>
                </select>
              </div>
            </div>
            <button type="submit" className="w-full bg-brand-primary text-white py-5 rounded-2xl font-bold text-[10px] tracking-[0.2em] shadow-lg hover:shadow-xl transition-all uppercase">
              Adaugă Animal în Sistem
            </button>
          </form>
        </div>
      ) : (
        <div className="bg-white p-16 rounded-[3.5rem] border border-brand-border shadow-sm text-center">
          <Upload className="mx-auto text-brand-muted/30 mb-6" size={64} />
          <h3 className="text-xl font-bold mb-4 uppercase tracking-tight">Sincronizare Automată</h3>
          <p className="text-brand-muted text-sm max-w-sm mx-auto mb-10 leading-relaxed font-medium">
            Încarcă documente PDF, Excel, JPG sau PNG. Sistemul nostru AI va extrage automat datele despre animale.
          </p>
          <div className="border-2 border-dashed border-brand-border rounded-3xl p-12 hover:bg-brand-surface transition-all cursor-pointer">
            <p className="font-bold text-[10px] uppercase tracking-widest text-brand-secondary">Apasă aici pentru selecție fișiere</p>
          </div>
        </div>
      )}
    </div>
  );
}

function AnimalsUI({ animals }: { animals: Animal[] }) {
  const [filter, setFilter] = useState<string>('ALL');
  
  const filtered = filter === 'ALL' ? animals : animals.filter(a => a.category === filter);

  return (
    <div className="space-y-8">
       <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <span className="text-[10px] font-bold text-brand-secondary uppercase tracking-[0.3em]">Registru</span>
          <h1 className="text-4xl font-light text-brand-text mt-2 italic font-serif">Evidență Animale</h1>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {['ALL', 'LACTATIE', 'TINERET', 'GESTANTE', 'INGRASARE'].map(f => (
            <button 
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full text-[9px] font-bold uppercase tracking-widest transition-all ${filter === f ? 'bg-brand-primary text-white shadow-sm' : 'bg-white border border-brand-border text-brand-muted'}`}
            >
              {f === 'ALL' ? 'Toate' : f}
            </button>
          ))}
        </div>
      </header>

      <div className="bg-white rounded-[2.5rem] border border-brand-border shadow-sm overflow-hidden overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-brand-surface border-b border-brand-border">
            <tr>
              <th className="p-6 text-[10px] font-bold uppercase tracking-widest text-brand-muted">Nr.crt</th>
              <th className="p-6 text-[10px] font-bold uppercase tracking-widest text-brand-muted">Nr. Crotaliu</th>
              <th className="p-6 text-[10px] font-bold uppercase tracking-widest text-brand-muted">Rasă</th>
              <th className="p-6 text-[10px] font-bold uppercase tracking-widest text-brand-muted">Sex</th>
              <th className="p-6 text-[10px] font-bold uppercase tracking-widest text-brand-muted">Vârstă</th>
              <th className="p-6 text-[10px] font-bold uppercase tracking-widest text-brand-muted">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-border">
            {filtered.map((animal, i) => (
              <tr key={animal.id} className="hover:bg-brand-surface/30 transition-all">
                <td className="p-6 text-sm font-medium text-brand-muted">{i + 1}</td>
                <td className="p-6 text-sm font-bold text-brand-primary">{animal.tagNumber}</td>
                <td className="p-6 text-sm font-medium">{animal.breed}</td>
                <td className="p-6 text-sm font-medium">{animal.sex === 'F' ? 'Femelă' : 'Mascul'}</td>
                <td className="p-6 text-sm font-medium">{animal.age}</td>
                <td className="p-6">
                  <span className="px-3 py-1 bg-brand-surface border border-brand-border text-brand-muted text-[9px] font-bold rounded-full uppercase tracking-widest italic">
                    {animal.category}
                  </span>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} className="p-20 text-center text-brand-muted font-bold uppercase tracking-widest text-[10px]">
                  Nu există animale înregistrate în această categorie.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ProductionUI() {
  return (
    <div className="space-y-8">
      <header>
        <span className="text-[10px] font-bold text-brand-secondary uppercase tracking-[0.3em]">Productivitate</span>
        <h1 className="text-4xl font-light text-brand-text mt-2 italic font-serif">Management Producție Lapte</h1>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-10 rounded-[3rem] border border-brand-border shadow-sm">
          <h3 className="text-lg font-bold mb-6 italic font-serif">Introducere Rapidă Producție Zilnică</h3>
          <form className="space-y-6">
            <div className="space-y-2">
              <label className="text-[9px] font-bold uppercase tracking-widest text-brand-secondary ml-1">Cantitate Totală (Litri)</label>
              <div className="relative">
                <Milk className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-muted opacity-40" size={18} />
                <input required type="number" className="w-full bg-brand-surface border border-brand-border rounded-xl p-4 pl-12 text-sm font-medium focus:ring-1 focus:ring-brand-primary outline-none" placeholder="Ex: 450" />
              </div>
            </div>
            <button className="w-full bg-brand-primary text-white py-4 rounded-xl text-[10px] font-bold uppercase tracking-widest">Salvează Datele</button>
          </form>
        </div>

        <div className="bg-white p-10 rounded-[3rem] border border-brand-border shadow-sm">
          <h3 className="text-lg font-bold mb-6 italic font-serif">Alerte & Scăderi</h3>
          <div className="p-6 bg-red-50 border border-red-100 rounded-2xl">
            <p className="text-red-700 text-xs font-bold uppercase tracking-widest mb-1">Atenție: Scădere Producție</p>
            <p className="text-red-600/80 text-sm font-medium">S-a detectat o scădere de 12% față de media săptămânii trecute.</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] border border-brand-border shadow-sm overflow-hidden">
        <div className="px-8 py-6 border-b border-brand-border flex justify-between items-center">
          <h3 className="font-bold text-sm uppercase tracking-widest">Istoric Producție Turmă</h3>
          <button className="text-[10px] font-bold uppercase tracking-widest text-brand-secondary">Export Excel</button>
        </div>
        <div className="p-8 h-64 flex items-center justify-center text-brand-muted/40 font-bold text-xs uppercase tracking-widest text-center">
          Integrare Grafic Istoric (D3.js în curs de implementare)
        </div>
      </div>
    </div>
  );
}

function FeedingUI() {
  return (
    <div className="space-y-8">
      <header>
        <span className="text-[10px] font-bold text-brand-secondary uppercase tracking-[0.3em]">Nutriție</span>
        <h1 className="text-4xl font-light text-brand-text mt-2 italic font-serif">Furajare & Consum</h1>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {['Vaci în lactație', 'Tineret', 'Gestante', 'Îngrășare'].map((cat) => (
            <div key={cat} className="bg-white p-6 rounded-3xl border border-brand-border shadow-sm flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-brand-surface rounded-full flex items-center justify-center text-xl">🌾</div>
                <div>
                  <h4 className="font-bold text-sm">{cat}</h4>
                  <p className="text-[10px] text-brand-muted uppercase font-bold">Porție: Siloz, Fân, Concentrate</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xl font-serif italic text-brand-primary">25kg</p>
                <p className="text-[9px] text-brand-muted font-bold uppercase">Zilnic / Animal</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-brand-primary p-8 rounded-[3rem] text-white flex flex-col justify-between">
           <div>
            <h3 className="font-serif italic text-2xl mb-4">Stoc Furaje</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-xs">
                <span>Siloz de porumb</span>
                <span className="font-bold">120 Tone</span>
              </div>
              <div className="w-full bg-white/10 h-1.5 rounded-full">
                <div className="bg-emerald-400 w-3/4 h-full rounded-full"></div>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span>Fân Lucernă</span>
                <span className="font-bold">45 Tone</span>
              </div>
              <div className="w-full bg-white/10 h-1.5 rounded-full">
                <div className="bg-emerald-400 w-1/4 h-full rounded-full"></div>
              </div>
            </div>
           </div>
           <button className="mt-8 w-full py-4 bg-brand-secondary text-white rounded-xl text-[10px] font-bold uppercase tracking-widest">Actualizează Stoc</button>
        </div>
      </div>
    </div>
  );
}

function HealthUI() {
  return (
    <div className="space-y-8">
      <header>
        <span className="text-[10px] font-bold text-brand-secondary uppercase tracking-[0.3em]">Sănătate</span>
        <h1 className="text-4xl font-light text-brand-text mt-2 italic font-serif">Sănătate & Tratamente</h1>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-[3rem] border border-brand-border shadow-sm">
          <h3 className="font-bold text-sm uppercase tracking-widest mb-6">Vaccinări Programate</h3>
          <div className="space-y-4">
            <div className="p-4 bg-orange-50 border border-orange-100 rounded-2xl flex justify-between items-center">
              <div>
                <p className="text-xs font-bold text-orange-700 uppercase">Vaccin Antrax</p>
                <p className="text-[10px] text-orange-600/70 font-medium">Programat: 12 Mai 2026</p>
              </div>
              <button className="px-4 py-2 bg-orange-700 text-white rounded-lg text-[9px] font-bold uppercase">Confirmă</button>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-[3rem] border border-brand-border shadow-sm">
          <h3 className="font-bold text-sm uppercase tracking-widest mb-6">Istoric Boli/Tratamente</h3>
          <p className="text-center py-12 text-brand-muted font-bold uppercase text-[10px] opacity-40">Niciun istoric recent.</p>
        </div>
      </div>
    </div>
  );
}

function ReproductionUI() {
  return (
    <div className="space-y-12">
      <header>
        <span className="text-[10px] font-bold text-brand-secondary uppercase tracking-[0.3em]">Cicluri Vieți</span>
        <h1 className="text-4xl font-light text-brand-text mt-2 italic font-serif">Reproducție</h1>
      </header>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-[2.5rem] border border-brand-border shadow-sm">
          <h3 className="font-bold text-[10px] uppercase tracking-widest text-brand-muted mb-4">Călduri / Însămânțări</h3>
          <div className="text-3xl font-serif italic text-brand-primary">0</div>
        </div>
        <div className="bg-white p-8 rounded-[2.5rem] border border-brand-border shadow-sm">
          <h3 className="font-bold text-[10px] uppercase tracking-widest text-brand-muted mb-4">Gestație</h3>
          <div className="text-3xl font-serif italic text-brand-primary">0</div>
        </div>
        <div className="bg-white p-8 rounded-[2.5rem] border border-brand-border shadow-sm">
          <h3 className="font-bold text-[10px] uppercase tracking-widest text-brand-muted mb-4">Fătări Estimate</h3>
          <div className="text-3xl font-serif italic text-brand-primary">0</div>
        </div>
      </div>

      <div className="bg-brand-primary p-12 rounded-[3.5rem] text-white shadow-2xl overflow-hidden relative">
        <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none">
          <Repeat size={200} />
        </div>
        <div className="max-w-2xl relative z-10">
          <span className="text-[10px] font-bold text-emerald-300 uppercase tracking-[0.4em] mb-4 block">Exclusivitate</span>
          <h2 className="text-5xl font-light italic font-serif mb-6 leading-tight">Recomandare Tauri Elită</h2>
          <p className="text-lg opacity-80 leading-relaxed mb-10 font-light">
            Accesează recomandările noastre genetice bazate pe cataloagele de elită 2026. Optimizăm împerecherile pentru a crește productivitatea și sănătatea generației următoare.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-brand-secondary text-white px-10 py-5 rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-[#8D7554] transition-all">
              Vezi Cataloage Tauri
            </button>
            <div className="flex items-center gap-3 px-6 py-4 border border-white/20 rounded-2xl text-[10px] font-bold uppercase tracking-widest">
              <FileText size={16} /> PDF / EXCEL / JPG
            </div>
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
        <span className="text-[10px] font-bold text-brand-secondary uppercase tracking-[0.3em]">Business</span>
        <h1 className="text-4xl font-light text-brand-text mt-2 italic font-serif">Financiar Simplificat</h1>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="bg-white p-8 rounded-[2.5rem] border border-brand-border shadow-sm">
          <h3 className="font-bold text-[10px] uppercase tracking-widest text-brand-muted mb-4">Venituri (Lună)</h3>
          <div className="text-3xl font-serif italic text-emerald-600">0 RON</div>
        </div>
        <div className="bg-white p-8 rounded-[2.5rem] border border-brand-border shadow-sm">
          <h3 className="font-bold text-[10px] uppercase tracking-widest text-brand-muted mb-4">Cheltuieli (Lună)</h3>
          <div className="text-3xl font-serif italic text-red-600">0 RON</div>
        </div>
        <div className="bg-brand-surface p-8 rounded-[2.5rem] border border-brand-primary/20 shadow-xl">
          <h3 className="font-bold text-[10px] uppercase tracking-widest text-brand-primary mb-4 italic">Profit Estimat</h3>
          <div className="text-3xl font-serif italic text-brand-primary">0 RON</div>
        </div>
      </div>

       <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-[3rem] border border-brand-border">
            <h3 className="font-bold text-sm uppercase tracking-widest mb-6 border-b border-brand-border pb-4">Categorii Cheltuieli</h3>
            <ul className="space-y-4 text-xs font-medium text-brand-muted">
              <li className="flex justify-between"><span>Furaje</span> <span className="font-bold text-brand-text">0 RON</span></li>
              <li className="flex justify-between"><span>Medicamente</span> <span className="font-bold text-brand-text">0 RON</span></li>
              <li className="flex justify-between"><span>Salarii</span> <span className="font-bold text-brand-text">0 RON</span></li>
            </ul>
          </div>
          <div className="bg-white p-8 rounded-[3rem] border border-brand-border">
            <h3 className="font-bold text-sm uppercase tracking-widest mb-6 border-b border-brand-border pb-4">Categorii Venituri</h3>
            <ul className="space-y-4 text-xs font-medium text-brand-muted">
              <li className="flex justify-between"><span>Lapte</span> <span className="font-bold text-brand-text">0 RON</span></li>
              <li className="flex justify-between"><span>Animale vândute</span> <span className="font-bold text-brand-text">0 RON</span></li>
            </ul>
          </div>
       </div>
    </div>
  );
}

function TasksUI() {
  return (
    <div className="space-y-8">
      <header>
        <span className="text-[10px] font-bold text-brand-secondary uppercase tracking-[0.3em]">Operativ</span>
        <h1 className="text-4xl font-light text-brand-text mt-2 italic font-serif">Taskuri Zilnice</h1>
      </header>

      <div className="max-w-3xl space-y-4">
        {['Mulsul de dimineață', 'Furajare tineret', 'Control veterinar periodic', 'Curățenie boxe'].map((task, i) => (
          <div key={task} className="bg-white p-6 rounded-2xl border border-brand-border flex items-center justify-between group hover:shadow-md transition-all">
            <div className="flex items-center gap-4">
              <button className="w-6 h-6 rounded-md border-2 border-brand-border group-hover:border-brand-primary transition-colors"></button>
              <span className="font-bold text-sm uppercase tracking-tight">{task}</span>
            </div>
            <span className="text-[9px] font-bold text-brand-muted uppercase tracking-widest bg-brand-surface px-3 py-1 rounded-full">De făcut</span>
          </div>
        ))}
      </div>
      
      <button className="flex items-center gap-2 px-6 py-4 bg-brand-primary text-white rounded-xl text-[10px] font-bold uppercase tracking-widest shadow-lg">
        <Plus size={16} /> Adaugă Task Angajat
      </button>
    </div>
  );
}

function FieldWorkUI() {
  return (
    <div className="space-y-8">
      <header>
        <span className="text-[10px] font-bold text-brand-secondary uppercase tracking-[0.3em]">Activități Teren</span>
        <h1 className="text-4xl font-light text-brand-text mt-2 italic font-serif">Management Lucrări</h1>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {['Cosit', 'Semănat', 'Balotat'].map(work => (
          <div key={work} className="bg-white p-8 rounded-[2.5rem] border border-brand-border shadow-sm flex flex-col justify-between">
            <div className="flex justify-between items-start mb-6">
              <h3 className="font-bold text-lg">{work}</h3>
              <CloudRain className="text-brand-secondary" />
            </div>
            <p className="text-xs text-brand-muted font-medium mb-8">Urmărește istoricul și costurile asociate lucrărilor de teren.</p>
            <div className="flex justify-between items-end border-t border-brand-border pt-4">
              <span className="text-[10px] font-bold uppercase tracking-widest text-brand-muted">Cost Total:</span>
              <span className="text-lg font-serif italic text-brand-primary">0 RON</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function StocksUI() {
  return (
    <div className="space-y-8">
      <header>
        <span className="text-[10px] font-bold text-brand-secondary uppercase tracking-[0.3em]">Inventar</span>
        <h1 className="text-4xl font-light text-brand-text mt-2 italic font-serif">Stocuri</h1>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { icon: Wheat, label: 'Furaje', count: '165 To', color: 'bg-orange-50 text-orange-600' },
          { icon: Stethoscope, label: 'Medicamente', count: '24 Articole', color: 'bg-blue-50 text-blue-600' },
          { icon: Package, label: 'Consumabile', count: 'În Stoc', color: 'bg-emerald-50 text-emerald-600' }
        ].map((item, i) => (
          <div key={item.label} className="bg-white p-10 rounded-[3rem] border border-brand-border shadow-sm flex flex-col items-center text-center">
            <div className={`w-20 h-20 ${item.color} rounded-full flex items-center justify-center mb-6`}>
              <item.icon size={32} />
            </div>
            <h3 className="font-bold text-lg uppercase tracking-tight mb-2">{item.label}</h3>
            <p className="text-2xl font-serif italic text-brand-primary">{item.count}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ComingSoonUI({ section }: { section: string }) {
  const sections = {
    'OVERVIEW': 'Tablou de Bord',
    'CREATE_FARM': 'Adaugă Animale',
    'ANIMALS': 'Registru Animale',
    'PRODUCTION': 'Producție Lapte',
    'FEEDING': 'Furajare & Consum',
    'HEALTH': 'Sănătate & Tratamente',
    'REPRODUCTION': 'Reproducție & Genetică',
    'FINANCIAL': 'Gestiune Financiară',
    'TASKS': 'Taskuri Zilnice',
    'FIELD_WORK': 'Activități Teren',
    'STOCKS': 'Stocuri & Inventar'
  };
  const label = (sections as any)[section] || section;
  
  return (
    <div className="h-96 flex flex-col items-center justify-center text-center">
      <div className="w-20 h-20 bg-brand-surface border border-brand-border rounded-full flex items-center justify-center mb-6">
         <Search className="text-brand-muted opacity-30" size={32} />
      </div>
      <h2 className="font-serif italic text-2xl text-brand-primary mb-2">{label}</h2>
      <p className="text-xs font-bold text-brand-muted uppercase tracking-widest opacity-60">Sectiune în curs de dezvoltare</p>
    </div>
  );
}
