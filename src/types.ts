/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserCategory = 
  | 'FERMIER' 
  | 'ASOCIATIE_TAURINE' 
  | 'COOPERATIVA_TAURINE' 
  | 'MEDIC_VETERINAR' 
  | 'INGINER_ZOOTEHNIST' 
  | 'PROPRIETAR_FERMA';

export type SpecialistType = 
  | 'VETERINAR' 
  | 'ZOOTEHNIST' 
  | 'OPERATOR_AI';

export interface Specialist {
  id: string;
  name: string;
  type: SpecialistType;
  rating: number;
  location: string;
  avatar?: string;
  bio: string;
  diploma?: string;
  licenseNumber?: string;
}

export interface Animal {
  id: string;
  tagNumber: string; // Nr. Crotaliu
  breed: string; // Rasa
  sex: 'M' | 'F';
  age: string; // Varsta (e.g. "2 ani", "6 luni")
  category: 'LACTATIE' | 'TINERET' | 'GESTANTE' | 'INGRASARE';
}

export interface MilkProduction {
  date: string;
  quantity: number; // litri
  animalId?: string; // Optional if tracking individual or herd
}

export interface FeedStock {
  name: string;
  quantity: number;
  unit: string;
}

export interface Treatment {
  id: string;
  animalId: string;
  type: string;
  date: string;
  notes: string;
}

export interface ReproductionEvent {
  id: string;
  animalId: string;
  type: 'CALDURI' | 'INSAMINTARE' | 'GESTATIE' | 'FATARE';
  date: string;
  estimatedDate?: string;
}

export interface FinancialRecord {
  id: string;
  type: 'EXPENSE' | 'INCOME';
  category: string;
  amount: number;
  date: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'TODO' | 'DONE';
  assignedTo?: string;
}

export interface Member {
  id: string;
  name: string;
  farmName: string;
  location: string;
  animalCount: number;
  type: string;
  feeStatus: 'PAID' | 'UNPAID';
  productionCapacity?: number;
}

export interface CooperativeRoute {
  id: string;
  driverName: string;
  stops: string[];
  status: 'IN_TRANSIT' | 'COMPLETED' | 'SCHEDULED';
  type: 'MILK' | 'ANIMALS';
}

export interface BulkPurchase {
  id: string;
  item: string;
  totalQuantity: number;
  unit: string;
  negotiatedPrice: number;
  status: 'PENDING' | 'ORDERED' | 'ARRIVED';
}

export interface AssociationAnimal extends Animal {
  ownerId: string;
  ownerName: string;
  status: 'ACTIV' | 'VINDUT' | 'MORT';
  moveHistory: { date: string; from: string; to: string }[];
}

export interface AssociationEvent {
  id: string;
  title: string;
  type: 'CONTROL' | 'VISIT' | 'MEETING';
  date: string;
  description: string;
}

export interface MedicalRecord {
  id: string;
  animalId: string;
  date: string;
  diagnosis: string;
  treatment: string;
  medicines: { name: string; dose: string }[];
  duration: string;
}

export interface VeterinaryVisit {
  id: string;
  clientId: string;
  farmName: string;
  date: string;
  type: 'ROUTINE' | 'EMERGENCY' | 'FOLLOW_UP';
  status: 'PENDING' | 'COMPLETED' | 'CANCELLED';
  description: string;
}

export interface Medicine {
  id: string;
  name: string;
  stock: number;
  unit: string;
  minStock: number;
  price: number;
}

export interface FeedingRecipe {
  id: string;
  name: string;
  category: 'LACTATIE' | 'TINERET' | 'INGRASARE';
  ingredients: { name: string; quantity: number; unit: string; costPerUnit: number }[];
  totalCost: number;
}

export interface KPIReport {
  id: string;
  date: string;
  metrics: {
    litersPerCow: number;
    costPerLiter: number;
    mortalityRate: number;
    fertilityRate: number;
  };
  recommendations: string[];
}

export interface AnimalGroup {
  id: string;
  name: string;
  animalCount: number;
  avgWeight: number;
  avgProduction: number;
  status: 'OPTIM' | 'ATENTIE' | 'CRITIC';
}

export interface OwnerInvestment {
  id: string;
  category: string;
  amount: number;
  date: string;
  roi: number;
  recoveryMonths: number;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  performanceScore: number;
  lastReviewDate: string;
}

export interface MarketplaceItem {
  id: string;
  title: string;
  category: 'ANIMAL' | 'FEED' | 'EQUIPMENT';
  price: number;
  contact: string;
}
