import React, { useState } from 'react';
import { useGym } from '../../context/GymContext';
import { themeStyles } from '../../utils/theme';
import { CafeItem } from '../../types';
import {
  X,
  Plus,
  Minus,
  CheckCircle,
  Coffee,
  Sparkles,
  QrCode,
  Smartphone,
  CreditCard,
  Banknote,
  Receipt,
  Printer,
  Clock,
  Flame,
  Zap,
  ShieldCheck,
  Share2,
} from 'lucide-react';

interface CafeOrderModalProps {
  item: CafeItem | null;
  isOpen: boolean;
  onClose: () => void;
}

interface BoosterOption {
  id: string;
  name: string;
  price: number;
  proteinBoost?: string;
}

const BOOSTER_OPTIONS: BoosterOption[] = [
  { id: 'extra_whey', name: 'Extra Whey Isolate Scoop', price: 60, proteinBoost: '+25g Protein' },
  { id: 'creatine', name: 'Creatine Monohydrate (5g)', price: 30, proteinBoost: 'Power Boost' },
  { id: 'collagen', name: 'Grass-Fed Collagen Peptides', price: 45, proteinBoost: '+10g Collagen' },
  { id: 'almond_milk', name: 'Substitute Organic Almond Milk', price: 25 },
  { id: 'chia_flax', name: 'Superfood Seeds (Chia & Flax)', price: 20 },
];

export const CafeOrderModal: React.FC<CafeOrderModalProps> = ({ item, isOpen, onClose }) => {
  const { config, themeColor, addLead } = useGym();
  const theme = themeStyles[themeColor];
  const currency = config.currencySymbol || '₹';

  const [quantity, setQuantity] = useState(1);
  const [selectedBoosters, setSelectedBoosters] = useState<string[]>([]);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [lockerNumber, setLockerNumber] = useState('');
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'counter_cash' | 'locker_tab'>('upi');
  const [isOrdered, setIsOrdered] = useState(false);
  const [orderId, setOrderId] = useState('');

  if (!isOpen || !item) return null;

  const boostersTotal = selectedBoosters.reduce((acc, bId) => {
    const booster = BOOSTER_OPTIONS.find((b) => b.id === bId);
    return acc + (booster ? booster.price : 0);
  }, 0);

  const unitPrice = item.price + boostersTotal;
  const totalPrice = unitPrice * quantity;

  const toggleBooster = (id: string) => {
    setSelectedBoosters((prev) =>
      prev.includes(id) ? prev.filter((b) => b !== id) : [...prev, id]
    );
  };

  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newOrderId = `CAFE-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderId(newOrderId);

    // Also record as a lead/order in system
    addLead({
      name: customerName || 'Gym Member',
      email: `${(customerName || 'member').toLowerCase().replace(/\s+/g, '')}@apexcafe.order`,
      phone: customerPhone || '+91 98765 43210',
      type: 'general_contact',
      planName: `Cafe: ${item.name} (x${quantity})`,
      message: `Order #${newOrderId} | Total: ${currency}${totalPrice} | Method: ${paymentMethod.toUpperCase()} | Boosters: ${selectedBoosters.join(', ') || 'None'} | Locker: ${lockerNumber || 'N/A'} | Notes: ${specialInstructions || 'None'}`,
    });

    setIsOrdered(true);
  };

  const handleResetAndClose = () => {
    setIsOrdered(false);
    setQuantity(1);
    setSelectedBoosters([]);
    setCustomerName('');
    setCustomerPhone('');
    setLockerNumber('');
    setSpecialInstructions('');
    onClose();
  };

  return (
    <div
      id="cafe-order-modal"
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      onClick={handleResetAndClose}
    >
      <div
        className="relative max-w-xl w-full bg-neutral-900 rounded-3xl border border-neutral-800 shadow-2xl my-6 flex flex-col max-h-[92vh] overflow-hidden animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 bg-neutral-950 border-b border-neutral-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`p-2.5 rounded-2xl ${theme.accentBg} text-black shadow-md`}>
              <Coffee className="w-5 h-5" />
            </div>
            <div>
              <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded ${theme.accentBadge}`}>
                Apex Fuel Bar & Cafe
              </span>
              <h3 className="text-lg sm:text-xl font-black uppercase text-white tracking-tight">
                {isOrdered ? 'Order Token Generated' : 'Order / Pre-Order Fuel'}
              </h3>
            </div>
          </div>

          <button
            id="close-cafe-order-modal-btn"
            onClick={handleResetAndClose}
            className="p-2 rounded-xl bg-neutral-800 text-neutral-400 hover:text-white hover:bg-neutral-700 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-6">
          {!isOrdered ? (
            <form onSubmit={handleOrderSubmit} className="space-y-6">
              {/* Product Preview Card */}
              <div className="flex flex-col sm:flex-row gap-4 p-4 rounded-2xl bg-neutral-950 border border-neutral-800">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full sm:w-28 h-28 object-cover rounded-xl border border-neutral-800"
                />
                <div className="flex-1 min-w-0 space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-base font-black text-white">{item.name}</h4>
                    <span className="text-base font-black font-mono text-amber-400 whitespace-nowrap">
                      {currency}{item.price}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-400 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>

                  {/* Macros info */}
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    {item.proteinGrams !== undefined && (
                      <span className="px-2 py-0.5 rounded-md bg-amber-500/15 border border-amber-500/30 text-amber-300 font-bold text-[10px] flex items-center gap-1">
                        <Zap className="w-3 h-3 text-amber-400" />
                        {item.proteinGrams}g Protein
                      </span>
                    )}
                    {item.calories !== undefined && (
                      <span className="px-2 py-0.5 rounded-md bg-neutral-800 text-neutral-300 text-[10px] font-bold flex items-center gap-1">
                        <Flame className="w-3 h-3 text-orange-400" />
                        {item.calories} kcal
                      </span>
                    )}
                    {item.preparationTime && (
                      <span className="text-[10px] text-neutral-500 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {item.preparationTime}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Quantity Selector */}
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-neutral-950 border border-neutral-800">
                <span className="text-xs font-bold uppercase tracking-wider text-neutral-300">
                  Select Quantity:
                </span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="p-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-white transition"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-mono font-black text-white text-base w-6 text-center">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="p-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-white transition"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Add Custom Performance Boosters */}
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-wider text-neutral-400 flex items-center justify-between">
                  <span>Custom Performance Boosters (Optional)</span>
                  <span className="text-[10px] text-amber-400 font-normal">Add to fuel</span>
                </label>
                <div className="space-y-1.5">
                  {BOOSTER_OPTIONS.map((booster) => {
                    const isSelected = selectedBoosters.includes(booster.id);
                    return (
                      <button
                        key={booster.id}
                        type="button"
                        onClick={() => toggleBooster(booster.id)}
                        className={`w-full p-2.5 rounded-xl border text-left flex items-center justify-between text-xs transition ${
                          isSelected
                            ? 'bg-amber-500/10 border-amber-500/50 text-white'
                            : 'bg-neutral-950 border-neutral-800/80 text-neutral-400 hover:border-neutral-700'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <div
                            className={`w-4 h-4 rounded border flex items-center justify-center ${
                              isSelected ? 'bg-amber-400 border-amber-400 text-black' : 'border-neutral-600'
                            }`}
                          >
                            {isSelected && <CheckCircle className="w-3.5 h-3.5 stroke-[3]" />}
                          </div>
                          <span className="font-bold">{booster.name}</span>
                          {booster.proteinBoost && (
                            <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 font-mono font-bold">
                              {booster.proteinBoost}
                            </span>
                          )}
                        </div>
                        <span className="font-mono font-bold text-amber-400">
                          +{currency}{booster.price}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Member Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-bold uppercase text-neutral-400 block mb-1">
                    Your Name:
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Alex Hunter"
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder:text-neutral-600 focus:outline-none focus:border-amber-400"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold uppercase text-neutral-400 block mb-1">
                    Phone No / Locker No:
                  </label>
                  <input
                    type="text"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="e.g. +91 98765 43210 (or Locker #24)"
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder:text-neutral-600 focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              {/* Special Customization Notes */}
              <div>
                <label className="text-[11px] font-bold uppercase text-neutral-400 block mb-1">
                  Special Instructions (Optional):
                </label>
                <input
                  type="text"
                  value={specialInstructions}
                  onChange={(e) => setSpecialInstructions(e.target.value)}
                  placeholder="e.g. Extra ice, less sweetness, pack for post-workout"
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder:text-neutral-600 focus:outline-none focus:border-amber-400"
                />
              </div>

              {/* Payment Method Selector */}
              <div className="space-y-2">
                <label className="text-[11px] font-bold uppercase text-neutral-400 block">
                  Payment Method:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('upi')}
                    className={`p-2.5 rounded-xl border text-center text-xs font-bold flex flex-col items-center gap-1 transition ${
                      paymentMethod === 'upi'
                        ? 'bg-amber-500/20 border-amber-400 text-white'
                        : 'bg-neutral-950 border-neutral-800 text-neutral-400 hover:border-neutral-700'
                    }`}
                  >
                    <Smartphone className="w-4 h-4 text-amber-400" />
                    <span>UPI Scan & Pay</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('counter_cash')}
                    className={`p-2.5 rounded-xl border text-center text-xs font-bold flex flex-col items-center gap-1 transition ${
                      paymentMethod === 'counter_cash'
                        ? 'bg-amber-500/20 border-amber-400 text-white'
                        : 'bg-neutral-950 border-neutral-800 text-neutral-400 hover:border-neutral-700'
                    }`}
                  >
                    <Banknote className="w-4 h-4 text-emerald-400" />
                    <span>Pay at Counter</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('locker_tab')}
                    className={`p-2.5 rounded-xl border text-center text-xs font-bold flex flex-col items-center gap-1 transition ${
                      paymentMethod === 'locker_tab'
                        ? 'bg-amber-500/20 border-amber-400 text-white'
                        : 'bg-neutral-950 border-neutral-800 text-neutral-400 hover:border-neutral-700'
                    }`}
                  >
                    <Receipt className="w-4 h-4 text-blue-400" />
                    <span>Member Tab</span>
                  </button>
                </div>
              </div>

              {/* Total & Submit Button */}
              <div className="pt-3 border-t border-neutral-800 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-neutral-400 uppercase block font-bold">Total Bill:</span>
                  <div className="text-2xl font-black font-mono text-white">
                    {currency}{totalPrice.toLocaleString('en-IN')}
                  </div>
                </div>

                <button
                  type="submit"
                  id="confirm-cafe-order-btn"
                  className={`px-6 py-3 rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-2 shadow-lg transition ${theme.accentBg}`}
                >
                  <Coffee className="w-4 h-4" />
                  <span>Generate Order Slip & Token</span>
                </button>
              </div>
            </form>
          ) : (
            /* Order Token Confirmation Slip */
            <div className="space-y-6 animate-in fade-in duration-200">
              {/* Slip Card */}
              <div className="p-6 rounded-3xl bg-neutral-950 border-2 border-amber-500/50 shadow-2xl space-y-5 text-left relative overflow-hidden">
                <div className="flex items-center justify-between pb-4 border-b border-neutral-800">
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-wider text-amber-400">
                      Apex Fuel Bar & Cafe
                    </span>
                    <h4 className="text-xl font-black uppercase text-white tracking-tight">
                      Order Token Slip
                    </h4>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-black uppercase tracking-wider">
                    PLACED / READY SOON
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-[10px] text-neutral-500 font-bold uppercase block">Token / Order #</span>
                    <span className="font-mono font-black text-amber-400 text-lg">{orderId}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-neutral-500 font-bold uppercase block">Member Name</span>
                    <span className="font-bold text-white text-sm">{customerName || 'Gym Member'}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-neutral-500 font-bold uppercase block">Item Ordered</span>
                    <span className="font-bold text-white">{item.name} (x{quantity})</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-neutral-500 font-bold uppercase block">Total Amount</span>
                    <span className="font-mono font-black text-white text-base">
                      {currency}{totalPrice.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                {selectedBoosters.length > 0 && (
                  <div className="p-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-xs">
                    <span className="text-[10px] font-bold text-amber-400 uppercase block">Added Boosters:</span>
                    <span className="text-neutral-300 font-medium">
                      {selectedBoosters.map((b) => BOOSTER_OPTIONS.find((opt) => opt.id === b)?.name).join(' • ')}
                    </span>
                  </div>
                )}

                <div className="p-3 rounded-xl bg-neutral-900 border border-neutral-800 text-xs flex items-center justify-between">
                  <div className="space-y-0.5">
                    <span className="text-[10px] text-neutral-400 uppercase font-bold block">Payment Mode:</span>
                    <span className="font-bold text-white uppercase text-xs">
                      {paymentMethod === 'upi' ? 'UPI QR Scan at Counter' : paymentMethod === 'counter_cash' ? 'Cash at Counter' : 'Charged to Locker Tab'}
                    </span>
                  </div>
                  <span className="text-xs font-mono text-emerald-400 font-bold">
                    Est. Prep: {item.preparationTime || '3-5 mins'}
                  </span>
                </div>

                <div className="text-center pt-2">
                  <p className="text-[11px] text-neutral-400">
                    ⚡ Show this token slip or announce your token number at the Cafe Counter for pickup.
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="w-full sm:w-auto px-5 py-3 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 border border-neutral-700 transition"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Slip</span>
                </button>

                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className={`w-full sm:w-auto px-8 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition ${theme.accentBg}`}
                >
                  Done & Back to Cafe Menu
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
