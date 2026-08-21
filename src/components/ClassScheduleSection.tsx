import React, { useState } from 'react';
import { useGym } from '../context/GymContext';
import { themeStyles } from '../utils/theme';
import { DayOfWeek, GymClass, ClassCategory } from '../types';
import {
  Calendar,
  Clock,
  MapPin,
  User,
  Users,
  Flame,
  Check,
  AlertCircle,
  Filter,
} from 'lucide-react';

export const ClassScheduleSection: React.FC = () => {
  const { config, themeColor, reserveClassSpot, setSelectedClassForModal } = useGym();
  const theme = themeStyles[themeColor];

  const days: DayOfWeek[] = [
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
    'Sunday',
  ];

  const [activeDay, setActiveDay] = useState<DayOfWeek>('Monday');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [reservationNotice, setReservationNotice] = useState<string | null>(null);

  const categories = [
    'All',
    'Strength',
    'HIIT & Conditioning',
    'Spin & Cycle',
    'Boxing / MMA',
    'Yoga & Mobility',
    'CrossFit',
    'Recovery & Spa',
  ];

  const filteredClasses = config.classes.filter((cls: GymClass) => {
    const matchesDay = cls.dayOfWeek === activeDay;
    const matchesCategory =
      selectedCategory === 'All' || cls.category === selectedCategory;
    return matchesDay && matchesCategory;
  });

  const handleQuickReserve = (cls: GymClass) => {
    const success = reserveClassSpot(cls.id);
    if (success) {
      setReservationNotice(`Spot reserved for ${cls.title}! Check-in at front desk.`);
      setTimeout(() => setReservationNotice(null), 4000);
    } else {
      setReservationNotice(`Sorry, ${cls.title} is at full capacity. Join waitlist at reception.`);
      setTimeout(() => setReservationNotice(null), 4000);
    }
  };

  const getIntensityBadge = (intensity: string) => {
    switch (intensity) {
      case 'Extreme':
      case 'High Intensity':
        return 'bg-red-500/20 text-red-400 border border-red-500/30';
      case 'Advanced':
        return 'bg-amber-500/20 text-amber-400 border border-amber-500/30';
      case 'Intermediate':
        return 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30';
      default:
        return 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30';
    }
  };

  return (
    <section id="schedule" className="w-full max-w-full py-24 bg-neutral-950 text-white relative border-b border-neutral-800 overflow-hidden">
      {/* Dynamic Atmospheric Background Image */}
      {config.scheduleBgImage && (
        <div className="absolute inset-0 pointer-events-none z-0">
          <img
            src={config.scheduleBgImage}
            alt="Schedule Atmospheric Background"
            className="w-full h-full object-cover opacity-10 filter blur-xs scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-neutral-950 via-neutral-950/85 to-neutral-950" />
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 ${theme.accentBadge}`}>
            <Calendar className="w-3.5 h-3.5" />
            <span>Weekly Class Timetable</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight uppercase">
            High-Octane Studio Sessions
          </h2>
          <p className="mt-4 text-base sm:text-lg text-neutral-400">
            Over 50+ coached group sessions weekly led by master instructors. Reserve your spot online or drop in.
          </p>
        </div>

        {/* Notice Alert Banner if reserved */}
        {reservationNotice && (
          <div className="mb-6 p-4 rounded-xl bg-neutral-900 border border-amber-500/50 flex items-center justify-between gap-3 text-sm text-neutral-200 animate-in fade-in duration-300">
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>{reservationNotice}</span>
            </div>
            <button
              onClick={() => setReservationNotice(null)}
              className="text-xs text-neutral-400 hover:text-white underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Days of Week Tabs */}
        <div className="flex overflow-x-auto scrollbar-none gap-2 pb-2 mb-8 justify-start md:justify-center w-full max-w-full touch-auto">
          {days.map((day) => {
            const countForDay = config.classes.filter((c) => c.dayOfWeek === day).length;
            const isActive = activeDay === day;

            return (
              <button
                key={day}
                id={`schedule-tab-${day.toLowerCase()}`}
                onClick={() => setActiveDay(day)}
                className={`px-5 py-3 rounded-xl text-xs sm:text-sm font-black uppercase tracking-wider whitespace-nowrap transition-all min-h-[44px] touch-manipulation active:scale-95 flex items-center gap-2 ${
                  isActive
                    ? `${theme.accentBg} shadow-lg scale-105`
                    : 'bg-neutral-900 hover:bg-neutral-800 text-neutral-300 border border-neutral-800'
                }`}
              >
                <span>{day}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                    isActive ? 'bg-black/30 text-black font-bold' : 'bg-neutral-800 text-neutral-400'
                  }`}
                >
                  {countForDay}
                </span>
              </button>
            );
          })}
        </div>

        {/* Category Filters */}
        <div className="flex overflow-x-auto no-scrollbar gap-2 pb-4 mb-8 justify-start md:justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              id={`class-category-${cat.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                selectedCategory === cat
                  ? 'bg-neutral-800 text-white border border-neutral-600'
                  : 'bg-neutral-900/60 text-neutral-400 hover:text-white border border-neutral-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Classes Grid */}
        {filteredClasses.length === 0 ? (
          <div className="text-center py-16 px-4 rounded-2xl bg-neutral-900/40 border border-neutral-800">
            <Calendar className="w-12 h-12 text-neutral-600 mx-auto mb-3" />
            <h4 className="text-lg font-bold text-neutral-300">
              No classes scheduled for {activeDay} in this category
            </h4>
            <p className="text-xs text-neutral-500 mt-1">
              Select another category or view open gym access hours.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredClasses.map((cls: GymClass) => {
              const spotsLeft = cls.capacity - cls.reservedCount;
              const isFull = spotsLeft <= 0;
              const percentFilled = Math.min(100, Math.round((cls.reservedCount / cls.capacity) * 100));

              return (
                <div
                  key={cls.id}
                  id={`class-card-${cls.id}`}
                  className="bg-neutral-900/80 rounded-2xl border border-neutral-800 hover:border-neutral-700 p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 shadow-md"
                >
                  <div>
                    {/* Time & Category Header */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-1.5 text-base font-black text-white">
                        <Clock className={`w-4 h-4 ${theme.accentText}`} />
                        <span>{cls.time}</span>
                        <span className="text-xs font-normal text-neutral-400">
                          ({cls.durationMinutes}m)
                        </span>
                      </div>
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${getIntensityBadge(cls.intensity)}`}>
                        {cls.intensity}
                      </span>
                    </div>

                    {/* Class Title */}
                    <h3 className="text-lg font-extrabold text-white tracking-tight uppercase">
                      {cls.title}
                    </h3>
                    <p className="text-xs text-neutral-400 mt-1 line-clamp-2">
                      {cls.description}
                    </p>

                    {/* Room & Trainer Details */}
                    <div className="mt-4 pt-3 border-t border-neutral-800/80 space-y-2 text-xs text-neutral-300">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5 text-neutral-400">
                          <User className="w-3.5 h-3.5 text-neutral-500" />
                          <span>Coach:</span>
                        </div>
                        <span className="font-bold text-white">{cls.trainerName}</span>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5 text-neutral-400">
                          <MapPin className="w-3.5 h-3.5 text-neutral-500" />
                          <span>Location:</span>
                        </div>
                        <span className="font-semibold text-neutral-300">{cls.room}</span>
                      </div>
                    </div>

                    {/* Capacity Indicator Bar */}
                    <div className="mt-4">
                      <div className="flex items-center justify-between text-[11px] font-medium text-neutral-400 mb-1">
                        <span>
                          {isFull ? (
                            <span className="text-red-400 font-bold">Class Full</span>
                          ) : (
                            <span>{spotsLeft} spots available</span>
                          )}
                        </span>
                        <span>
                          {cls.reservedCount} / {cls.capacity} Booked
                        </span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-neutral-800 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            percentFilled > 85 ? 'bg-red-500' : percentFilled > 60 ? 'bg-amber-400' : 'bg-emerald-500'
                          }`}
                          style={{ width: `${percentFilled}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Reserve Action Button */}
                  <div className="mt-6 pt-2">
                    <button
                      id={`reserve-class-${cls.id}-btn`}
                      onClick={() => handleQuickReserve(cls)}
                      disabled={isFull}
                      className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider transition flex items-center justify-center gap-1.5 ${
                        isFull
                          ? 'bg-neutral-800 text-neutral-500 cursor-not-allowed'
                          : `${theme.accentBg} hover:opacity-90`
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>{isFull ? 'Waitlist Only' : 'Reserve Fast Spot'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
