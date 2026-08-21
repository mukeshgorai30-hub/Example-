/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { GymProvider, useGym } from './context/GymContext';
import { themeStyles } from './utils/theme';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PlansSection } from './components/PlansSection';
import { TrainersSection } from './components/TrainersSection';
import { ClassScheduleSection } from './components/ClassScheduleSection';
import { AmenitiesSection } from './components/AmenitiesSection';
import { CafeSection } from './components/CafeSection';
import { GallerySection } from './components/GallerySection';
import { BmiCalculatorSection } from './components/BmiCalculatorSection';
import { AiFitnessAdvisorSection } from './components/AiFitnessAdvisorSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';

// Modals
import { PlanBookingModal } from './components/Modals/PlanBookingModal';
import { TrainerBookingModal } from './components/Modals/TrainerBookingModal';
import { TrialPassModal } from './components/Modals/TrialPassModal';
import { AiCoachModal } from './components/Modals/AiCoachModal';
import { AdminModal } from './components/Admin/AdminModal';
import { CustomerReceiptPortalModal } from './components/Modals/CustomerReceiptPortalModal';

// Icons for floating bar
import { Flame, ShieldAlert, Sparkles } from 'lucide-react';

const GymAppContent: React.FC = () => {
  const { config, themeColor, setIsAdminOpen, setIsTrialModalOpen, setIsAIModalOpen } = useGym();
  const theme = themeStyles[themeColor];

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 selection:bg-amber-400 selection:text-black font-sans antialiased">
      {/* Top Announcement Bar */}
      {config.showAnnouncement && config.announcementText && (
        <div className="bg-neutral-900 border-b border-neutral-800 text-xs py-2 px-4 text-center font-medium text-neutral-300 flex items-center justify-center gap-2">
          <span className={`inline-block w-2 h-2 rounded-full ${theme.accentDot} animate-pulse`} />
          <span>{config.announcementText}</span>
          <button
            onClick={() => setIsTrialModalOpen(true)}
            className={`text-xs font-bold underline ml-2 hover:opacity-80 ${theme.accentText}`}
          >
            Claim Free Pass →
          </button>
        </div>
      )}

      {/* Main Navigation Bar */}
      <Navbar />

      {/* Hero Header */}
      <Hero />

      {/* Subscription Plans & Pricing */}
      <PlansSection />

      {/* Certified Trainers Roster */}
      <TrainersSection />

      {/* Interactive Class Timetable */}
      <ClassScheduleSection />

      {/* Amenities, Recovery Suites & Equipment */}
      <AmenitiesSection />

      {/* Fuel Bar & Gym Cafe Nutrition Corner */}
      <CafeSection />

      {/* Facility Photography Gallery */}
      <GallerySection />

      {/* Interactive BMI & Nutrition Calculator */}
      <BmiCalculatorSection />

      {/* AI-Powered Fitness Plan Advisor (Gemini) */}
      <AiFitnessAdvisorSection />

      {/* Verified Member Testimonials */}
      <TestimonialsSection />

      {/* Facility Details, Hours & Pass Capture */}
      <ContactSection />

      {/* FAQ */}
      <FaqSection />

      {/* Footer */}
      <Footer />

      {/* Floating Action Button for Quick Admin & VIP Pass Access */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2.5">
        <button
          id="floating-ai-coach-btn"
          onClick={() => setIsAIModalOpen(true)}
          className="p-3.5 rounded-full bg-neutral-900 border border-neutral-700 text-white shadow-xl hover:scale-105 transition-all flex items-center gap-2 group"
          title="Ask AI Fitness Coach"
        >
          <Sparkles className={`w-5 h-5 ${theme.accentText}`} />
          <span className="hidden sm:inline text-xs font-bold uppercase tracking-wider pr-1">
            AI Coach
          </span>
        </button>

        <button
          id="floating-free-pass-btn"
          onClick={() => setIsTrialModalOpen(true)}
          className={`p-3.5 rounded-full shadow-2xl hover:scale-105 transition-all flex items-center gap-2 ${theme.accentBg}`}
          title="Claim Free 1-Day Pass"
        >
          <Flame className="w-5 h-5" />
          <span className="hidden sm:inline text-xs font-black uppercase tracking-wider pr-1">
            Free 1-Day Pass
          </span>
        </button>

        <button
          id="floating-admin-cms-btn"
          onClick={() => setIsAdminOpen(true)}
          className="px-3.5 py-2 rounded-xl bg-neutral-900/90 backdrop-blur-md border border-neutral-700 text-amber-400 hover:text-white hover:bg-neutral-800 shadow-xl transition-all flex items-center gap-1.5 text-xs font-bold"
          title="Open Gym Admin CMS"
        >
          <ShieldAlert className="w-4 h-4" />
          <span>Admin CMS</span>
        </button>
      </div>

      {/* Interactive Modal Popups */}
      <PlanBookingModal />
      <TrainerBookingModal />
      <TrialPassModal />
      <AiCoachModal />
      <AdminModal />
      <CustomerReceiptPortalModal />
    </div>
  );
};

export default function App() {
  return (
    <GymProvider>
      <GymAppContent />
    </GymProvider>
  );
}
