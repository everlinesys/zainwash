import React, { useState } from 'react';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft, ShieldCheck, Truck, Percent } from 'lucide-react';

// Sample starting state data
const INITIAL_CART = [
  {
    id: 'p1',
    name: 'Zain Wash UltraClean X1',
    type: 'Front-Load Washer (AI-Powered)',
    price: 649,
    quantity: 1,
    image: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 'acc-1',
    name: 'Anti-Vibration Rubber Pad Kit',
    type: 'Accessory Pack',
    price: 29,
    quantity: 2,
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=200&auto=format&fit=crop'
  }
];

export default function Cart({ onBackToShop = () => {} }) {
  const [cartItems, setCartItems] = useState(INITIAL_CART);
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);

  // Core item math mutations
  const updateQuantity = (id, amount) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const nextQty = item.quantity + amount;
        return nextQty > 0 ? { ...item, quantity: nextQty } : item;
      }
      return item;
    }));
  };

  const removeItem = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  // Pricing calculations
  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const shipping = subtotal > 500 || subtotal === 0 ? 0 : 49;
  const estimatedTax = Math.round(subtotal * 0.08); // Fixed 8% state estimation
  const total = subtotal - discount + shipping + estimatedTax;

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (promoCode.toUpperCase() === 'ZAINCLEAN') {
      setDiscount(50); // Flat $50 off coupon match
    } else {
      alert('Invalid Promo Code. Try using "ZAINCLEAN"');
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center space-y-6">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-slate-400">
          <ShoppingBag className="h-8 w-8" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-slate-900">Your cart is empty</h2>
          <p className="text-slate-500 max-w-sm mx-auto">Looks like you haven't added any high-efficiency laundry setups to your order yet.</p>
        </div>
        <button 
          onClick={onBackToShop}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 transition"
        >
          <ArrowLeft className="h-4 w-4" /> Start Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-8">Your Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Cart Items List Table (Left 7 Columns) */}
          <div className="lg:col-span-7 space-y-4">
            {cartItems.map((item) => (
              <div key={item.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 rounded-2xl bg-white border border-slate-100 shadow-sm transition hover:shadow-md">
                
                {/* Product Info Segment */}
                <div className="flex items-center gap-4">
                  <img src={item.image} alt={item.name} className="h-20 w-20 rounded-xl object-cover bg-slate-100 shrink-0" />
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm sm:text-base">{item.name}</h3>
                    <p className="text-xs text-slate-400 font-medium mt-0.5">{item.type}</p>
                    <p className="text-sm font-black text-slate-900 mt-2 sm:hidden">${item.price}</p>
                  </div>
                </div>

                {/* Quantity Controls & Right Aligned Desktop Price column */}
                <div className="flex items-center justify-between w-full sm:w-auto gap-8 border-t sm:border-t-0 pt-3 sm:pt-0">
                  
                  {/* Plus/Minus Step Actions */}
                  <div className="flex items-center gap-1.5 rounded-xl border border-slate-200 p-1 bg-slate-50">
                    <button 
                      onClick={() => updateQuantity(item.id, -1)}
                      className="p-1 text-slate-500 hover:text-slate-900 disabled:opacity-30"
                      disabled={item.quantity <= 1}
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-8 text-center text-sm font-bold text-slate-800">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, 1)}
                      className="p-1 text-slate-500 hover:text-slate-900"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {/* Pricing and Delete */}
                  <div className="flex items-center gap-4 ml-auto sm:ml-0">
                    <p className="text-base font-black text-slate-900 hidden sm:block">${item.price * item.quantity}</p>
                    <button 
                      onClick={() => removeItem(item.id)}
                      className="p-2 text-slate-400 hover:text-red-500 rounded-lg hover:bg-red-50 transition"
                      aria-label="Delete item"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                </div>
              </div>
            ))}

            {/* Back Button Utility anchor */}
            <button 
              onClick={onBackToShop}
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 transition pt-2"
            >
              <ArrowLeft className="h-4 w-4" /> Continue browsing machinery
            </button>
          </div>

          {/* Checkout & Summary Panel (Right 5 Columns) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-white border border-slate-100 p-6 shadow-sm space-y-6">
              <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-4">Order Summary</h2>

              {/* Promo code submission layout box */}
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <input 
                  type="text" 
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="Promo: ZAINCLEAN" 
                  className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 text-sm uppercase font-semibold text-slate-800 outline-none transition focus:border-blue-500 focus:bg-white"
                />
                <button type="submit" className="bg-slate-900 text-white font-bold text-xs px-4 py-2 rounded-xl hover:bg-slate-800 transition">
                  Apply
                </button>
              </form>

              {/* Explicit Fee Breakdown rows */}
              <div className="space-y-3 border-b border-slate-100 pb-4 text-sm text-slate-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-slate-900">${subtotal}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-600">
                    <span className="flex items-center gap-1"><Percent className="h-3.5 w-3.5" /> Code Discount</span>
                    <span className="font-semibold">-${discount}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Shipping &amp; Logistics</span>
                  <span className="font-semibold text-slate-900">
                    {shipping === 0 ? <span className="text-emerald-600 font-bold">FREE</span> : `$${shipping}`}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Local Taxes</span>
                  <span className="font-semibold text-slate-900">${estimatedTax}</span>
                </div>
              </div>

              {/* Final calculation layout block */}
              <div className="flex justify-between items-baseline">
                <span className="text-base font-bold text-slate-900">Total Balance</span>
                <span className="text-2xl font-black text-slate-900">${total}</span>
              </div>

              <button className="w-full text-center bg-blue-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-blue-600/10 hover:bg-blue-700 transition duration-150">
                Proceed to Secure Checkout
              </button>
            </div>

            {/* Extra trust micro-copy flags right underneath */}
            <div className="space-y-3 px-2">
              <div className="flex items-center gap-2.5 text-xs text-slate-500">
                <ShieldCheck className="h-4 w-4 text-emerald-500 shrink-0" />
                <span>256-Bit bank-grade operational encryption safety baseline protocols.</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-slate-500">
                <Truck className="h-4 w-4 text-blue-500 shrink-0" />
                <span>Major white-glove transit delivery includes dynamic real-time SMS drop tracking updates.</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}