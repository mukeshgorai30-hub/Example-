import React, { useState } from 'react';
import { useGym } from '../context/GymContext';
import { themeStyles } from '../utils/theme';
import { GymLogo } from './GymLogo';
import {
  Clock,
  Phone,
  MapPin,
  Sparkles,
  ShieldAlert,
  Menu,
  X,
  Flame,
  ChevronRight,
  UserCheck,
  Receipt,
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    config,
    themeColor,
    setIsAdminOpen,
    setIsTrialModalOpen,
    setIsAIModalOpen,
    setIsReceiptPortalOpen,
  } = useGym();
  const theme = themeStyles[themeColor];
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [announcementDismissed, setAnnouncementDismissed] = useState(false);

  const navLinks = [
    { name: 'Overview', href: '#hero' },
    { name: 'Plans & Pricing', href: '#plans' },
    { name: 'Trainers', href: '#trainers' },
    { name: 'Class Schedule', href: '#schedule' },
    { name: 'Facilities', href: '#amenities' },
    { name: 'Fuel Bar & Cafe', href: '#cafe' },
    { name: 'BMI Calculator', href: '#calculator' },
    { name: 'AI Workout Coach', href: '#ai-advisor' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-neutral-950/90 backdrop-blur-md border-b border-neutral-800/80 transition-colors">
      {/* Announcement Bar */}
      {config.showAnnouncement && config.announcementText && !announcementDismissed && (
        <div className="bg-gradient-to-r from-neutral-900 via-neutral-800 to-neutral-900 border-b border-neutral-800 px-4 py-2 text-xs md:text-sm font-medium text-neutral-200">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 overflow-hidden text-ellipsis whitespace-nowrap">
              <span className={`inline-flex items-center gap-1 font-bold ${theme.accentText}`}>
                <Flame className="w-3.5 h-3.5 animate-pulse" /> ANNOUNCEMENT:
              </span>
              <span className="truncate">{config.announcementText}</span>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <button
                id="announcement-claim-btn"
                onClick={() => setIsTrialModalOpen(true)}
                className={`hidden sm:inline-flex items-center text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded ${theme.accentBg} transition`}
              >
                Claim Now
              </button>
              <button
                id="dismiss-announcement-btn"
                onClick={() => setAnnouncementDismissed(true)}
                className="text-neutral-400 hover:text-white p-0.5 rounded hover:bg-neutral-800 transition"
                title="Dismiss"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo */}
          <GymLogo
            onClick={() => handleNavClick('#hero')}
            size="md"
            className="cursor-pointer"
          />

          {/* Desktop Nav Links */}
          <nav className="hidden xl:flex items-center space-x-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="px-3 py-2 rounded-lg text-sm font-medium text-neutral-300 hover:text-white hover:bg-neutral-800/60 transition"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action CTAs & Admin Toggle */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* AI Advisor Button */}
            <button
              id="nav-ai-coach-btn"
              onClick={() => setIsAIModalOpen(true)}
              className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-900 border border-neutral-800 text-xs font-semibold text-neutral-300 hover:text-white hover:border-neutral-700 transition"
            >
              <Sparkles className={`w-3.5 h-3.5 ${theme.accentText}`} />
              <span>AI Advisor</span>
            </button>

            {/* Download Receipt / Member Pass Portal */}
            <button
              id="nav-receipt-portal-btn"
              onClick={() => setIsReceiptPortalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-700/80 text-xs font-bold text-neutral-300 hover:text-white transition shadow-sm"
              title="Download Tax Receipt & Digital Member Pass"
            >
              <Receipt className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden md:inline">Download Receipt</span>
            </button>

            {/* Admin CMS Access Button */}
            <button
              id="nav-admin-cms-btn"
              onClick={() => setIsAdminOpen(true)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-xs font-bold text-neutral-200 hover:text-white transition shadow-sm"
              title="Open Admin CMS Panel to customize everything"
            >
              <ShieldAlert className="w-4 h-4 text-amber-400" />
              <span className="hidden sm:inline">Admin CMS</span>
            </button>

            {/* Claim Free Pass CTA */}
            <button
              id="nav-free-pass-btn"
              onClick={() => setIsTrialModalOpen(true)}
              className={`inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-bold tracking-wide transition uppercase ${theme.accentBg}`}
            >
              <UserCheck className="w-4 h-4" />
              <span>Free VIP Pass</span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white transition"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-neutral-950 border-b border-neutral-800 px-4 pt-3 pb-6 space-y-2 animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="grid grid-cols-2 gap-2 pt-2 pb-1">
            <button
              id="mobile-trial-pass-btn"
              onClick={() => {
                setMobileMenuOpen(false);
                setIsTrialModalOpen(true);
              }}
              className={`w-full py-2.5 px-3 rounded-lg text-xs font-bold uppercase tracking-wider text-center ${theme.accentBg}`}
            >
              Claim Free Pass
            </button>
            <button
              id="mobile-admin-cms-btn"
              onClick={() => {
                setMobileMenuOpen(false);
                setIsAdminOpen(true);
              }}
              className="w-full py-2.5 px-3 rounded-lg text-xs font-bold uppercase tracking-wider text-center bg-neutral-900 border border-neutral-700 text-amber-400"
            >
              ⚙️ Admin Panel
            </button>
          </div>

          <button
            id="mobile-receipt-portal-btn"
            onClick={() => {
              setMobileMenuOpen(false);
              setIsReceiptPortalOpen(true);
            }}
            className="w-full py-2.5 px-3 rounded-xl text-xs font-bold bg-neutral-900/90 border border-neutral-800 text-neutral-200 hover:text-white flex items-center justify-center gap-2 transition"
          >
            <Receipt className="w-4 h-4 text-amber-400" />
            <span>Download My Receipt & Pass</span>
          </button>

          <div className="divide-y divide-neutral-900">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="flex items-center justify-between py-3 text-sm font-semibold text-neutral-300 hover:text-white"
              >
                <span>{link.name}</span>
                <ChevronRight className="w-4 h-4 text-neutral-600" />
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-neutral-900 text-xs text-neutral-400 space-y-1.5">
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-neutral-500" />
              <span>{config.phone}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-neutral-500" />
              <span className="truncate">{config.address}</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
