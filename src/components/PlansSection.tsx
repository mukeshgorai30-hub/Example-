import React, { useState } from 'react';
import { useGym } from '../context/GymContext';
import { themeStyles } from '../utils/theme';
import { SubscriptionPlan } from '../types';
import {
  Check,
  X,
  Zap,
  ShieldCheck,
  HelpCircle,
  Sparkles,
  ArrowRight,
  Flame,
  Receipt,
} from 'lucide-react';

export const PlansSection: React.FC = () => {
  const {
    config,
    themeColor,
    setSelectedPlanForModal,
    setIsTrialModalOpen,
    setIsReceiptPortalOpen,
  } = useGym();
  const theme = themeStyles[themeColor];
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  return (
    <section id="plans" className="w-full max-w-full py-24 bg-neutral-950 text-white relative overflow-hidden border-b border-neutral-800">
      {/* Dynamic Atmospheric Background Image */}
      {config.plansBgImage && (
        <div className="absolute inset-0 pointer-events-none z-0">
          <img
            src={config.plansBgImage}
            alt="Plans Atmospheric Background"
            className="w-full h-full object-cover opacity-10 filter blur-xs scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-neutral-950 via-neutral-950/85 to-neutral-950" />
        </div>
      )}

      {/* Background Accent Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-neutral-900/50 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 ${theme.accentBadge}`}>
            <Zap className="w-3.5 h-3.5" />
            <span>Transparent Memberships</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight uppercase">
            Choose Your Level of Mastery
          </h2>
          <p className="mt-4 text-base sm:text-lg text-neutral-400">
            Flexible memberships tailored to your fitness lifestyle. No hidden cancellation penalties, no sign-up gimmicks.
          </p>

          {/* Billing Switch Toggle */}
          <div className="mt-8 inline-flex items-center p-1.5 rounded-xl bg-neutral-900 border border-neutral-800 shadow-inner">
            <button
              id="billing-monthly-btn"
              onClick={() => setBillingCycle('monthly')}
              className={`px-5 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all min-h-[44px] touch-manipulation active:scale-95 ${
                billingCycle === 'monthly'
                  ? `${theme.accentBg} shadow-md`
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              Monthly Billing
            </button>
            <button
              id="billing-yearly-btn"
              onClick={() => setBillingCycle('yearly')}
              className={`px-5 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all min-h-[44px] touch-manipulation active:scale-95 flex items-center gap-1.5 ${
                billingCycle === 'yearly'
                  ? `${theme.accentBg} shadow-md`
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <span>Annual Billing</span>
              <span className="px-1.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] uppercase font-extrabold tracking-wide border border-emerald-500/40">
                SAVE 20%
              </span>
            </button>
          </div>

          {/* Quick self-download receipt badge */}
          <div className="mt-4">
            <button
              onClick={() => setIsReceiptPortalOpen(true)}
              className="text-xs text-neutral-400 hover:text-amber-400 flex items-center justify-center gap-1.5 mx-auto transition group"
            >
              <Receipt className="w-3.5 h-3.5 text-amber-400" />
              <span>Already a member? <span className="underline font-bold text-neutral-300 group-hover:text-amber-400">Download your tax invoice & digital keycard pass here</span></span>
            </button>
          </div>
        </div>

        {/* Mobile Swipe Indicator Hint */}
        <div className="flex md:hidden items-center justify-between text-xs text-neutral-400 mb-3 px-1">
          <span className="flex items-center gap-1.5 text-amber-400 font-bold uppercase text-[11px] tracking-wider">
            <span>← Swipe plans horizontally →</span>
          </span>
          <span className="text-[11px] text-neutral-500 font-mono">
            {config.plans.length} plans
          </span>
        </div>

        {/* Pricing Cards: Smooth Horizontal Scroll on Mobile, Grid on Desktop */}
        <div className="w-full max-w-full overflow-hidden">
          <div className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 items-stretch overflow-x-auto md:overflow-visible scroll-smooth snap-x snap-mandatory scroll-px-4 sm:scroll-px-6 md:scroll-px-0 pb-6 md:pb-0 px-4 sm:px-6 md:px-0 scrollbar-none touch-auto">
            {config.plans.map((plan: SubscriptionPlan) => {
              const price = billingCycle === 'yearly' ? plan.priceYearly : plan.priceMonthly;
              const isHighlighted = plan.popular;

              return (
                <div
                  key={plan.id}
                  id={`plan-card-${plan.id}`}
                  onClick={() => setSelectedPlanForModal(plan)}
                  className={`relative flex flex-col justify-between rounded-2xl p-6 sm:p-7 transition-all duration-200 cursor-pointer active:scale-[0.99] touch-manipulation select-none w-[82vw] sm:w-[320px] max-w-[340px] shrink-0 snap-center md:snap-align-none md:w-auto md:max-w-none md:shrink ${
                    isHighlighted
                      ? `bg-gradient-to-b from-neutral-900 via-neutral-900 to-neutral-950 border-2 ${theme.accentBorder} ${theme.glowClass} scale-[1.01] md:scale-[1.02] z-20`
                      : 'bg-neutral-900/60 hover:bg-neutral-900/90 border border-neutral-800 hover:border-neutral-700'
                  }`}
                >
                {/* Popular or Custom Badge */}
                {plan.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span
                      className={`px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider shadow-md ${
                        isHighlighted ? theme.accentBg : 'bg-neutral-800 text-neutral-300 border border-neutral-700'
                      }`}
                    >
                      {plan.badge}
                    </span>
                  </div>
                )}

                <div>
                  {/* Plan Name & Tagline */}
                  <div className="text-left mt-2">
                    <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white uppercase">
                      {plan.name}
                    </h3>
                    <p className="text-xs text-neutral-400 mt-2 min-h-[36px] line-clamp-2">
                      {plan.tagline}
                    </p>
                  </div>

                  {/* Price Display */}
                  <div className="mt-6 mb-6 text-left border-y border-neutral-800/80 py-4">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl sm:text-5xl font-black text-white tracking-tight font-sans">
                        {config.currencySymbol || '₹'}{price.toLocaleString('en-IN')}
                      </span>
                      <span className="text-sm font-semibold text-neutral-400">
                        {plan.id === 'plan_daypass' ? '/ pass' : '/ month'}
                      </span>
                    </div>
                    {billingCycle === 'yearly' && plan.id !== 'plan_daypass' && (
                      <p className="text-xs text-emerald-400 font-medium mt-1">
                        Billed annually ({config.currencySymbol || '₹'}{(price * 12).toLocaleString('en-IN')}/yr) • Save {config.currencySymbol || '₹'}{((plan.priceMonthly - plan.priceYearly) * 12).toLocaleString('en-IN')}
                      </p>
                    )}
                    {billingCycle === 'monthly' && plan.id !== 'plan_daypass' && (
                      <p className="text-xs text-neutral-500 font-medium mt-1">
                        Cancel or pause anytime with 30-day notice
                      </p>
                    )}
                  </div>

                  {/* Features List */}
                  <div className="space-y-3 text-left">
                    <div className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                      Included Perks:
                    </div>
                    {plan.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-200">
                        <div className={`mt-0.5 p-0.5 rounded-full ${theme.accentBg} shrink-0`}>
                          <Check className="w-3 h-3 text-black stroke-[3]" />
                        </div>
                        <span className="leading-snug">{feature}</span>
                      </div>
                    ))}

                    {/* Excluded Perks */}
                    {plan.notIncluded && plan.notIncluded.length > 0 && (
                      <div className="pt-2 space-y-2">
                        {plan.notIncluded.map((notItem, idx) => (
                          <div key={idx} className="flex items-start gap-2.5 text-xs text-neutral-500">
                            <X className="w-3.5 h-3.5 text-neutral-600 shrink-0 mt-0.5" />
                            <span className="line-through">{notItem}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Plan Action CTA */}
                <div className="mt-8 pt-4">
                  <button
                    id={`select-plan-${plan.id}-btn`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedPlanForModal(plan);
                    }}
                    className={`w-full py-4 px-4 rounded-xl text-sm font-extrabold uppercase tracking-wider transition-all flex items-center justify-center gap-2 min-h-[48px] touch-manipulation active:scale-[0.98] ${
                      isHighlighted
                        ? `${theme.accentBg} shadow-lg hover:brightness-110`
                        : 'bg-neutral-800 hover:bg-neutral-700 text-white border border-neutral-700'
                    }`}
                  >
                    <span>{plan.ctaText || 'Get Started'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
          </div>
        </div>

        {/* Free Pass Banner Strip */}
        <div className="mt-16 p-8 rounded-2xl bg-neutral-900 border border-neutral-800 flex flex-col md:flex-row items-center justify-between gap-6 text-left">
          <div className="flex items-start gap-4">
            <div className={`p-3 rounded-xl bg-neutral-800 border border-neutral-700 shrink-0 ${theme.accentText}`}>
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div>
              <h4 className="text-lg sm:text-xl font-black uppercase text-white">
                Not sure which plan is right for your workout split?
              </h4>
              <p className="text-sm text-neutral-400 mt-1 max-w-2xl">
                Come in for a complimentary tour, meet our trainers, test the platforms, and claim your free 1-Day All-Access Pass with no obligation.
              </p>
            </div>
          </div>
          <button
            id="plans-claim-free-pass-btn"
            onClick={() => setIsTrialModalOpen(true)}
            className={`shrink-0 px-6 py-3 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider whitespace-nowrap ${theme.accentBg}`}
          >
            Claim 1-Day VIP Pass
          </button>
        </div>
      </div>
    </section>
  );
};
