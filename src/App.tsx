import { useState } from 'react';
import LandingPage from './components/LandingPage';
import PersonaSelection from './components/PersonaSelection';
import SpecialistList from './components/SpecialistList';
import SpecialistRegistration from './components/SpecialistRegistration';
import FarmerDashboard from './components/Farmer/FarmerDashboard';
import AssociationDashboard from './components/Association/AssociationDashboard';
import CooperativeDashboard from './components/Cooperative/CooperativeDashboard';
import VeterinaryDashboard from './components/Veterinary/VeterinaryDashboard';
import EngineerDashboard from './components/Engineer/EngineerDashboard';
import OwnerDashboard from './components/Owner/OwnerDashboard';
import { UserCategory, SpecialistType } from './types';
import { motion, AnimatePresence } from 'motion/react';

type ViewState = 'LANDING' | 'SELECTION' | 'SPECIALIST_LIST' | 'REGISTRATION' | 'FARMER_DASHBOARD' | 'ASSOCIATION_DASHBOARD' | 'COOPERATIVE_DASHBOARD' | 'VETERINARY_DASHBOARD' | 'ENGINEER_DASHBOARD' | 'OWNER_DASHBOARD';

export default function App() {
  const [view, setView] = useState<ViewState>('LANDING');
  const [selectedSpecialistType, setSelectedSpecialistType] = useState<SpecialistType>('VETERINAR');

  const goToSelection = () => setView('SELECTION');
  const goToLanding = () => setView('LANDING');
  const goToSpecialistList = (type: SpecialistType) => {
    setSelectedSpecialistType(type);
    setView('SPECIALIST_LIST');
  };
  const goToRegistration = () => setView('REGISTRATION');
  const goToFarmerDashboard = () => setView('FARMER_DASHBOARD');
  const goToAssociationDashboard = () => setView('ASSOCIATION_DASHBOARD');
  const goToCooperativeDashboard = () => setView('COOPERATIVE_DASHBOARD');
  const goToVeterinaryDashboard = () => setView('VETERINARY_DASHBOARD');
  const goToEngineerDashboard = () => setView('ENGINEER_DASHBOARD');
  const goToOwnerDashboard = () => setView('OWNER_DASHBOARD');

  const handleCategorySelect = (category: UserCategory) => {
    if (category === 'FERMIER') {
      goToFarmerDashboard();
    } else if (category === 'ASOCIATIE_TAURINE') {
      goToAssociationDashboard();
    } else if (category === 'COOPERATIVA_TAURINE') {
      goToCooperativeDashboard();
    } else if (category === 'MEDIC_VETERINAR') {
      goToVeterinaryDashboard();
    } else if (category === 'INGINER_ZOOTEHNIST') {
      goToEngineerDashboard();
    } else if (category === 'PROPRIETAR_FERMA') {
      goToOwnerDashboard();
    } else {
      console.log('Selected Category:', category);
      alert(`Ai selectat categoria: ${category}. Conținutul va fi adăugat ulterior.`);
    }
  };

  return (
    <div className="min-h-screen bg-brand-surface selection:bg-brand-secondary selection:text-white">
      <AnimatePresence mode="wait">
        {view === 'LANDING' && (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <LandingPage onEnter={goToSelection} />
          </motion.div>
        )}

        {view === 'SELECTION' && (
          <motion.div
            key="selection"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <PersonaSelection 
              onSelectCategory={handleCategorySelect}
              onCallSpecialist={goToSpecialistList}
              onOpenRegistration={goToRegistration}
            />
          </motion.div>
        )}

        {view === 'SPECIALIST_LIST' && (
          <motion.div
            key="specialist_list"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
          >
            <SpecialistList 
              type={selectedSpecialistType} 
              onBack={goToSelection} 
            />
          </motion.div>
        )}

        {view === 'REGISTRATION' && (
          <motion.div
            key="registration"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.5 }}
          >
            <SpecialistRegistration onBack={goToSelection} />
          </motion.div>
        )}

        {view === 'FARMER_DASHBOARD' && (
          <motion.div
            key="farmer_dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <FarmerDashboard onBack={goToSelection} />
          </motion.div>
        )}
        {view === 'ASSOCIATION_DASHBOARD' && (
          <motion.div
            key="association_dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <AssociationDashboard onBack={goToSelection} />
          </motion.div>
        )}
        {view === 'COOPERATIVE_DASHBOARD' && (
          <motion.div
            key="cooperative_dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <CooperativeDashboard onBack={goToSelection} />
          </motion.div>
        )}
        {view === 'VETERINARY_DASHBOARD' && (
          <motion.div
            key="veterinary_dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <VeterinaryDashboard onBack={goToSelection} />
          </motion.div>
        )}
        {view === 'ENGINEER_DASHBOARD' && (
          <motion.div
            key="engineer_dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <EngineerDashboard onBack={goToSelection} />
          </motion.div>
        )}
        {view === 'OWNER_DASHBOARD' && (
          <motion.div
            key="owner_dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <OwnerDashboard onBack={goToSelection} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
