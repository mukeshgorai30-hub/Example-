import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  GymConfig,
  SubscriptionPlan,
  Trainer,
  GymClass,
  GymAmenity,
  GalleryItem,
  Testimonial,
  MemberLead,
  FAQ,
  ThemeColor,
  CafeItem,
  CafeConfig,
} from '../types';
import { defaultGymConfig, sampleInitialLeads } from '../data/defaultGymData';

interface GymContextType {
  config: GymConfig;
  leads: MemberLead[];
  themeColor: ThemeColor;
  
  // UI Modals & Navigation
  isAdminOpen: boolean;
  setIsAdminOpen: (open: boolean) => void;
  adminTab: string;
  setAdminTab: (tab: string) => void;
  
  selectedPlanForModal: SubscriptionPlan | null;
  setSelectedPlanForModal: (plan: SubscriptionPlan | null) => void;
  
  selectedTrainerForModal: Trainer | null;
  setSelectedTrainerForModal: (trainer: Trainer | null) => void;
  
  selectedClassForModal: GymClass | null;
  setSelectedClassForModal: (c: GymClass | null) => void;
  
  isTrialModalOpen: boolean;
  setIsTrialModalOpen: (open: boolean) => void;
  
  isAIModalOpen: boolean;
  setIsAIModalOpen: (open: boolean) => void;

  isReceiptPortalOpen: boolean;
  setIsReceiptPortalOpen: (open: boolean) => void;

  // General Config operations
  updateConfig: (updater: Partial<GymConfig> | ((prev: GymConfig) => GymConfig)) => void;
  setThemeColor: (color: ThemeColor) => void;

  // Plans operations
  addPlan: (plan: SubscriptionPlan) => void;
  updatePlan: (plan: SubscriptionPlan) => void;
  deletePlan: (id: string) => void;

  // Trainers operations
  addTrainer: (trainer: Trainer) => void;
  updateTrainer: (trainer: Trainer) => void;
  deleteTrainer: (id: string) => void;

  // Classes operations
  addClass: (gymClass: GymClass) => void;
  updateClass: (gymClass: GymClass) => void;
  deleteClass: (id: string) => void;
  reserveClassSpot: (id: string) => boolean;

  // Amenities operations
  addAmenity: (amenity: GymAmenity) => void;
  updateAmenity: (amenity: GymAmenity) => void;
  deleteAmenity: (id: string) => void;

  // Gallery operations
  addGalleryItem: (item: GalleryItem) => void;
  updateGalleryItem: (item: GalleryItem) => void;
  deleteGalleryItem: (id: string) => void;

  // Testimonials operations
  addTestimonial: (testimonial: Testimonial) => void;
  updateTestimonial: (testimonial: Testimonial) => void;
  deleteTestimonial: (id: string) => void;

  // FAQs operations
  addFAQ: (faq: FAQ) => void;
  updateFAQ: (faq: FAQ) => void;
  deleteFAQ: (id: string) => void;

  // Cafe operations
  addCafeItem: (item: CafeItem) => void;
  updateCafeItem: (item: CafeItem) => void;
  deleteCafeItem: (id: string) => void;
  updateCafeConfig: (cafeConfig: Partial<CafeConfig>) => void;

  // Leads operations
  addLead: (lead: Omit<MemberLead, 'id' | 'createdAt' | 'status'>) => string;
  updateLeadStatus: (id: string, status: MemberLead['status']) => void;
  deleteLead: (id: string) => void;
  clearAllLeads: () => void;

  // Persistence & Backup
  resetToDefaults: () => void;
  exportConfigJson: () => string;
  importConfigJson: (jsonString: string) => { success: boolean; message?: string };
}

const GymContext = createContext<GymContextType | undefined>(undefined);

const STORAGE_KEY_CONFIG = 'apex_gym_custom_config_v4';
const STORAGE_KEY_LEADS = 'apex_gym_leads_v4';

export const GymProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [config, setConfigState] = useState<GymConfig>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_CONFIG);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...defaultGymConfig,
          ...parsed,
          cafe: {
            ...defaultGymConfig.cafe,
            ...(parsed.cafe || {}),
            items: parsed.cafe?.items && parsed.cafe.items.length > 0 ? parsed.cafe.items : defaultGymConfig.cafe.items,
          },
          currencySymbol: parsed.currencySymbol || '₹',
          currencyCode: parsed.currencyCode || 'INR',
        };
      }
    } catch (e) {
      console.warn('Failed to parse saved gym config, using default', e);
    }
    return defaultGymConfig;
  });

  const [leads, setLeads] = useState<MemberLead[]>(() => {
    try {
      const savedLeads = localStorage.getItem(STORAGE_KEY_LEADS);
      if (savedLeads) {
        return JSON.parse(savedLeads);
      }
    } catch (e) {
      console.warn('Failed to parse leads, using sample leads', e);
    }
    return sampleInitialLeads;
  });

  // Modal States
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [adminTab, setAdminTab] = useState('overview');
  const [selectedPlanForModal, setSelectedPlanForModal] = useState<SubscriptionPlan | null>(null);
  const [selectedTrainerForModal, setSelectedTrainerForModal] = useState<Trainer | null>(null);
  const [selectedClassForModal, setSelectedClassForModal] = useState<GymClass | null>(null);
  const [isTrialModalOpen, setIsTrialModalOpen] = useState(false);
  const [isAIModalOpen, setIsAIModalOpen] = useState(false);
  const [isReceiptPortalOpen, setIsReceiptPortalOpen] = useState(false);

  // Real-time synchronization across multiple tabs / windows
  useEffect(() => {
    let broadcastChannel: BroadcastChannel | null = null;
    try {
      if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
        broadcastChannel = new BroadcastChannel('apex_gym_sync_channel');
        broadcastChannel.onmessage = (event) => {
          if (event.data?.type === 'SYNC_CONFIG' && event.data.payload) {
            setConfigState(event.data.payload);
          } else if (event.data?.type === 'SYNC_LEADS' && event.data.payload) {
            setLeads(event.data.payload);
          }
        };
      }
    } catch (e) {
      console.warn('BroadcastChannel not supported or error:', e);
    }

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY_CONFIG && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue);
          setConfigState(parsed);
        } catch (err) {
          console.error('Error parsing synced config from storage event:', err);
        }
      } else if (e.key === STORAGE_KEY_LEADS && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue);
          setLeads(parsed);
        } catch (err) {
          console.error('Error parsing synced leads from storage event:', err);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      if (broadcastChannel) {
        broadcastChannel.close();
      }
    };
  }, []);

  // Save config to localStorage whenever it changes & broadcast to other tabs
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_CONFIG, JSON.stringify(config));
      if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
        const bc = new BroadcastChannel('apex_gym_sync_channel');
        bc.postMessage({ type: 'SYNC_CONFIG', payload: config });
        bc.close();
      }
    } catch (err) {
      console.error('Error saving config to localStorage:', err);
    }
  }, [config]);

  // Save leads to localStorage whenever it changes & broadcast to other tabs
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_LEADS, JSON.stringify(leads));
      if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
        const bc = new BroadcastChannel('apex_gym_sync_channel');
        bc.postMessage({ type: 'SYNC_LEADS', payload: leads });
        bc.close();
      }
    } catch (err) {
      console.error('Error saving leads to localStorage:', err);
    }
  }, [leads]);

  const updateConfig = (updater: Partial<GymConfig> | ((prev: GymConfig) => GymConfig)) => {
    if (typeof updater === 'function') {
      setConfigState((prev) => updater(prev));
    } else {
      setConfigState((prev) => ({ ...prev, ...updater }));
    }
  };

  const setThemeColor = (themeColor: ThemeColor) => {
    updateConfig({ themeColor });
  };

  // Plan Management
  const addPlan = (newPlan: SubscriptionPlan) => {
    setConfigState((prev) => ({
      ...prev,
      plans: [...prev.plans, newPlan],
    }));
  };

  const updatePlan = (updatedPlan: SubscriptionPlan) => {
    setConfigState((prev) => ({
      ...prev,
      plans: prev.plans.map((p) => (p.id === updatedPlan.id ? updatedPlan : p)),
    }));
  };

  const deletePlan = (id: string) => {
    setConfigState((prev) => ({
      ...prev,
      plans: prev.plans.filter((p) => p.id !== id),
    }));
  };

  // Trainer Management
  const addTrainer = (newTrainer: Trainer) => {
    setConfigState((prev) => ({
      ...prev,
      trainers: [...prev.trainers, newTrainer],
    }));
  };

  const updateTrainer = (updatedTrainer: Trainer) => {
    setConfigState((prev) => ({
      ...prev,
      trainers: prev.trainers.map((t) => (t.id === updatedTrainer.id ? updatedTrainer : t)),
    }));
  };

  const deleteTrainer = (id: string) => {
    setConfigState((prev) => ({
      ...prev,
      trainers: prev.trainers.filter((t) => t.id !== id),
    }));
  };

  // Classes Management
  const addClass = (newClass: GymClass) => {
    setConfigState((prev) => ({
      ...prev,
      classes: [...prev.classes, newClass],
    }));
  };

  const updateClass = (updatedClass: GymClass) => {
    setConfigState((prev) => ({
      ...prev,
      classes: prev.classes.map((c) => (c.id === updatedClass.id ? updatedClass : c)),
    }));
  };

  const deleteClass = (id: string) => {
    setConfigState((prev) => ({
      ...prev,
      classes: prev.classes.filter((c) => c.id !== id),
    }));
  };

  const reserveClassSpot = (id: string): boolean => {
    let success = false;
    setConfigState((prev) => {
      const cls = prev.classes.find((c) => c.id === id);
      if (cls && cls.reservedCount < cls.capacity) {
        success = true;
        return {
          ...prev,
          classes: prev.classes.map((c) =>
            c.id === id ? { ...c, reservedCount: c.reservedCount + 1 } : c
          ),
        };
      }
      return prev;
    });
    return success;
  };

  // Amenities Management
  const addAmenity = (newAmenity: GymAmenity) => {
    setConfigState((prev) => ({
      ...prev,
      amenities: [...prev.amenities, newAmenity],
    }));
  };

  const updateAmenity = (updatedAmenity: GymAmenity) => {
    setConfigState((prev) => ({
      ...prev,
      amenities: prev.amenities.map((a) => (a.id === updatedAmenity.id ? updatedAmenity : a)),
    }));
  };

  const deleteAmenity = (id: string) => {
    setConfigState((prev) => ({
      ...prev,
      amenities: prev.amenities.filter((a) => a.id !== id),
    }));
  };

  // Gallery Management
  const addGalleryItem = (newItem: GalleryItem) => {
    setConfigState((prev) => ({
      ...prev,
      gallery: [...prev.gallery, newItem],
    }));
  };

  const updateGalleryItem = (updatedItem: GalleryItem) => {
    setConfigState((prev) => ({
      ...prev,
      gallery: prev.gallery.map((g) => (g.id === updatedItem.id ? updatedItem : g)),
    }));
  };

  const deleteGalleryItem = (id: string) => {
    setConfigState((prev) => ({
      ...prev,
      gallery: prev.gallery.filter((g) => g.id !== id),
    }));
  };

  // Testimonial Management
  const addTestimonial = (newTestimonial: Testimonial) => {
    setConfigState((prev) => ({
      ...prev,
      testimonials: [...prev.testimonials, newTestimonial],
    }));
  };

  const updateTestimonial = (updatedTestimonial: Testimonial) => {
    setConfigState((prev) => ({
      ...prev,
      testimonials: prev.testimonials.map((t) => (t.id === updatedTestimonial.id ? updatedTestimonial : t)),
    }));
  };

  const deleteTestimonial = (id: string) => {
    setConfigState((prev) => ({
      ...prev,
      testimonials: prev.testimonials.filter((t) => t.id !== id),
    }));
  };

  // FAQ Management
  const addFAQ = (newFaq: FAQ) => {
    setConfigState((prev) => ({
      ...prev,
      faqs: [...prev.faqs, newFaq],
    }));
  };

  const updateFAQ = (updatedFaq: FAQ) => {
    setConfigState((prev) => ({
      ...prev,
      faqs: prev.faqs.map((f) => (f.id === updatedFaq.id ? updatedFaq : f)),
    }));
  };

  const deleteFAQ = (id: string) => {
    setConfigState((prev) => ({
      ...prev,
      faqs: prev.faqs.filter((f) => f.id !== id),
    }));
  };

  // Cafe Management
  const addCafeItem = (newItem: CafeItem) => {
    setConfigState((prev) => ({
      ...prev,
      cafe: {
        ...prev.cafe,
        items: [...(prev.cafe?.items || []), newItem],
      },
    }));
  };

  const updateCafeItem = (updatedItem: CafeItem) => {
    setConfigState((prev) => ({
      ...prev,
      cafe: {
        ...prev.cafe,
        items: (prev.cafe?.items || []).map((item) =>
          item.id === updatedItem.id ? updatedItem : item
        ),
      },
    }));
  };

  const deleteCafeItem = (id: string) => {
    setConfigState((prev) => ({
      ...prev,
      cafe: {
        ...prev.cafe,
        items: (prev.cafe?.items || []).filter((item) => item.id !== id),
      },
    }));
  };

  const updateCafeConfig = (cafeConfig: Partial<CafeConfig>) => {
    setConfigState((prev) => ({
      ...prev,
      cafe: {
        ...prev.cafe,
        ...cafeConfig,
      },
    }));
  };

  // Leads Management
  const addLead = (leadData: Omit<MemberLead, 'id' | 'createdAt' | 'status'>): string => {
    const newId = `lead_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`;
    const newLead: MemberLead = {
      ...leadData,
      id: newId,
      status: 'new',
      createdAt: new Date().toISOString(),
    };
    setLeads((prev) => [newLead, ...prev]);
    return newId;
  };

  const updateLeadStatus = (id: string, status: MemberLead['status']) => {
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
  };

  const deleteLead = (id: string) => {
    setLeads((prev) => prev.filter((l) => l.id !== id));
  };

  const clearAllLeads = () => {
    setLeads([]);
  };

  // Reset to default
  const resetToDefaults = () => {
    setConfigState(defaultGymConfig);
    setLeads(sampleInitialLeads);
    localStorage.removeItem(STORAGE_KEY_CONFIG);
    localStorage.removeItem(STORAGE_KEY_LEADS);
  };

  // Export JSON
  const exportConfigJson = () => {
    return JSON.stringify(config, null, 2);
  };

  // Import JSON
  const importConfigJson = (jsonString: string) => {
    try {
      const parsed = JSON.parse(jsonString);
      if (!parsed.name || !parsed.plans || !parsed.trainers) {
        return { success: false, message: 'Invalid configuration format. Missing required fields.' };
      }
      setConfigState({ ...defaultGymConfig, ...parsed });
      return { success: true };
    } catch (err: any) {
      return { success: false, message: err.message || 'JSON parsing error' };
    }
  };

  return (
    <GymContext.Provider
      value={{
        config,
        leads,
        themeColor: config.themeColor,
        isAdminOpen,
        setIsAdminOpen,
        adminTab,
        setAdminTab,
        selectedPlanForModal,
        setSelectedPlanForModal,
        selectedTrainerForModal,
        setSelectedTrainerForModal,
        selectedClassForModal,
        setSelectedClassForModal,
        isTrialModalOpen,
        setIsTrialModalOpen,
        isAIModalOpen,
        setIsAIModalOpen,
        isReceiptPortalOpen,
        setIsReceiptPortalOpen,
        updateConfig,
        setThemeColor,
        addPlan,
        updatePlan,
        deletePlan,
        addTrainer,
        updateTrainer,
        deleteTrainer,
        addClass,
        updateClass,
        deleteClass,
        reserveClassSpot,
        addAmenity,
        updateAmenity,
        deleteAmenity,
        addGalleryItem,
        updateGalleryItem,
        deleteGalleryItem,
        addTestimonial,
        updateTestimonial,
        deleteTestimonial,
        addFAQ,
        updateFAQ,
        deleteFAQ,
        addCafeItem,
        updateCafeItem,
        deleteCafeItem,
        updateCafeConfig,
        addLead,
        updateLeadStatus,
        deleteLead,
        clearAllLeads,
        resetToDefaults,
        exportConfigJson,
        importConfigJson,
      }}
    >
      {children}
    </GymContext.Provider>
  );
};

export const useGym = () => {
  const context = useContext(GymContext);
  if (!context) {
    throw new Error('useGym must be used within a GymProvider');
  }
  return context;
};
