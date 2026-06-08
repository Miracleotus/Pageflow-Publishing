"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { CreditCard, Lock, CheckCircle } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useCurrency } from "@/context/CurrencyContext";

function formatCardNumber(value: string) {
  return value
    .replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(.{4})/g, "$1 ")
    .trim();
}

function formatExpiry(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  if (digits.length >= 3) return digits.slice(0, 2) + "/" + digits.slice(2);
  return digits;
}

export default function CheckoutPage() {
  const { cart, totalPrice, clearCart } = useCart();
  const { formatPrice } = useCurrency();
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    address: "",
    city: "",
    country: "",
    postalCode: "",
    cardName: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (name === "cardNumber") {
      setForm((f) => ({ ...f, cardNumber: formatCardNumber(value) }));
    } else if (name === "expiry") {
      setForm((f) => ({ ...f, expiry: formatExpiry(value) }));
    } else if (name === "cvv") {
      setForm((f) => ({ ...f, cvv: value.replace(/\D/g, "").slice(0, 4) }));
    } else {
      setForm((f) => ({ ...f, [name]: value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    clearCart();
  };

  if (submitted) {
    return (
      <main className="bg-slate-50 text-slate-900 min-h-screen pt-32 pb-24 px-6 font-body">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-xl mx-auto text-center"
        >
          <div className="flex justify-center mb-6">
            <CheckCircle size={72} className="text-emerald-500" />
          </div>
          <h1 className="font-display text-4xl font-bold mb-4">Order Placed!</h1>
          <p className="text-slate-600 text-lg mb-8">
            Thank you for your purchase. Your download links will be sent to{" "}
            <strong>{form.email}</strong> within a few minutes.
          </p>
          <Link
            href="/shop"
            className="bg-emerald-500 text-white font-bold px-8 py-4 rounded-full hover:bg-emerald-600 transition uppercase tracking-widest text-sm"
          >
            Continue Shopping
          </Link>
        </motion.div>
      </main>
    );
  }

  if (cart.length === 0) {
    return (
      <main className="bg-slate-50 text-slate-900 min-h-screen pt-32 pb-24 px-6 font-body">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="font-display text-4xl font-bold mb-4">Checkout</h1>
          <p className="text-slate-600 mb-8">Your cart is empty.</p>
          <Link
            href="/shop"
            className="bg-emerald-500 text-white font-bold px-8 py-4 rounded-full hover:bg-emerald-600 transition uppercase tracking-widest text-sm"
          >
            Browse the Shop
          </Link>
        </div>
      </main>
    );
  }

  const inputClass =
    "w-full bg-white border border-slate-900/20 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:border-emerald-500 transition-colors text-sm";
  const labelClass = "block text-xs font-bold mb-1.5 uppercase tracking-widest text-slate-500";

  return (
    <main className="bg-slate-50 text-slate-900 min-h-screen pt-32 pb-24 px-6 font-body">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-5xl mx-auto"
      >
        <h1 className="font-display text-4xl font-bold mb-10">Checkout</h1>

        <form onSubmit={handleSubmit} className="grid lg:grid-cols-[1fr_380px] gap-10 items-start">

          {/* LEFT: Forms */}
          <div className="space-y-8">

            {/* Contact */}
            <section className="bg-white rounded-2xl border border-slate-900/10 p-6 shadow-sm space-y-4">
              <h2 className="font-display text-xl font-bold mb-2">Contact Information</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>First Name</label>
                  <input
                    name="firstName"
                    type="text"
                    required
                    value={form.firstName}
                    onChange={handleChange}
                    placeholder="John"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Last Name</label>
                  <input
                    name="lastName"
                    type="text"
                    required
                    value={form.lastName}
                    onChange={handleChange}
                    placeholder="Doe"
                    className={inputClass}
                  />
                </div>
              </div>
              <div>
                <label className={labelClass}>Email Address</label>
                <input
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className={inputClass}
                />
              </div>
            </section>

            {/* Billing Address */}
            <section className="bg-white rounded-2xl border border-slate-900/10 p-6 shadow-sm space-y-4">
              <h2 className="font-display text-xl font-bold mb-2">Billing Address</h2>
              <div>
                <label className={labelClass}>Street Address</label>
                <input
                  name="address"
                  type="text"
                  required
                  value={form.address}
                  onChange={handleChange}
                  placeholder="123 Main Street"
                  className={inputClass}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>City</label>
                  <input
                    name="city"
                    type="text"
                    required
                    value={form.city}
                    onChange={handleChange}
                    placeholder="Lagos"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Postal Code</label>
                  <input
                    name="postalCode"
                    type="text"
                    required
                    value={form.postalCode}
                    onChange={handleChange}
                    placeholder="100001"
                    className={inputClass}
                  />
                </div>
              </div>
              <div>
                <label className={labelClass}>Country</label>
                <input
                  name="country"
                  type="text"
                  required
                  value={form.country}
                  onChange={handleChange}
                  placeholder="Nigeria"
                  className={inputClass}
                />
              </div>
            </section>

            {/* Payment */}
            <section className="bg-white rounded-2xl border border-slate-900/10 p-6 shadow-sm space-y-4">
              <div className="flex items-center gap-3 mb-2">
                <CreditCard className="text-emerald-500" size={22} />
                <h2 className="font-display text-xl font-bold">Card Details</h2>
              </div>
              <div>
                <label className={labelClass}>Cardholder Name</label>
                <input
                  name="cardName"
                  type="text"
                  required
                  value={form.cardName}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Card Number</label>
                <div className="relative">
                  <input
                    name="cardNumber"
                    type="text"
                    inputMode="numeric"
                    required
                    value={form.cardNumber}
                    onChange={handleChange}
                    placeholder="1234 5678 9012 3456"
                    className={inputClass + " pr-12"}
                    maxLength={19}
                  />
                  <CreditCard
                    size={18}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Expiry Date</label>
                  <input
                    name="expiry"
                    type="text"
                    inputMode="numeric"
                    required
                    value={form.expiry}
                    onChange={handleChange}
                    placeholder="MM/YY"
                    className={inputClass}
                    maxLength={5}
                  />
                </div>
                <div>
                  <label className={labelClass}>CVV</label>
                  <input
                    name="cvv"
                    type="password"
                    inputMode="numeric"
                    required
                    value={form.cvv}
                    onChange={handleChange}
                    placeholder="•••"
                    className={inputClass}
                    maxLength={4}
                  />
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-500 pt-1">
                <Lock size={12} />
                <span>Your payment information is encrypted and secure.</span>
              </div>
            </section>
          </div>

          {/* RIGHT: Order Summary */}
          <div className="sticky top-32">
            <section className="bg-white rounded-2xl border border-slate-900/10 p-6 shadow-sm space-y-4">
              <h2 className="font-display text-xl font-bold mb-2">Order Summary</h2>

              <ul className="space-y-3 divide-y divide-slate-900/5">
                {cart.map((item) => (
                  <li key={item.id} className="flex justify-between items-start pt-3 first:pt-0">
                    <div>
                      <p className="font-semibold text-sm">{item.name}</p>
                      <p className="text-xs text-slate-500">Qty: {item.quantity}</p>
                    </div>
                    <span className="font-bold text-sm">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="border-t border-slate-900/10 pt-4 flex justify-between font-bold text-lg">
                <span>Total</span>
                <span className="text-emerald-600">{formatPrice(totalPrice)}</span>
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-500 text-white px-8 py-4 font-bold tracking-widest uppercase text-sm hover:bg-emerald-600 transition-all rounded-full flex items-center justify-center gap-2"
              >
                <Lock size={16} />
                Place Order
              </button>

              <Link
                href="/cart"
                className="block text-center text-sm text-slate-500 hover:text-emerald-500 transition-colors"
              >
                ← Back to Cart
              </Link>
            </section>
          </div>

        </form>
      </motion.div>
    </main>
  );
}
