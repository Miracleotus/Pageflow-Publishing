"use client";

import React from "react";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { motion } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { useCurrency } from "@/context/CurrencyContext";

export default function CartPage() {
  const { cart, removeFromCart, clearCart, totalPrice } = useCart();
  const { formatPrice } = useCurrency();

  if (cart.length === 0) {
    return (
      <main className="bg-slate-50 text-slate-900 min-h-screen pt-32 pb-24 px-6 font-body">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="font-display text-4xl font-bold mb-4">Your Cart</h1>
          <p className="text-slate-600 mb-8">You haven&apos;t added anything yet.</p>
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

  return (
    <main className="bg-slate-50 text-slate-900 min-h-screen pt-32 pb-24 px-6 font-body">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-3xl mx-auto"
      >
        <h1 className="font-display text-4xl font-bold mb-8">Your Cart</h1>

        <div className="flex flex-col gap-4 mb-8">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between border border-slate-900/10 rounded-2xl p-5 bg-white shadow-sm"
            >
              <div>
                <h2 className="font-semibold text-slate-900">{item.name}</h2>
                <p className="text-slate-500 text-sm">{item.sku}</p>
                <p className="text-slate-600 text-sm mt-1">
                  Qty: {item.quantity} × {formatPrice(item.price)}
                </p>
              </div>
              <div className="flex items-center gap-6">
                <span className="font-bold text-slate-900">
                  {formatPrice(item.price * item.quantity)}
                </span>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-slate-400 hover:text-red-500 transition-colors"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-slate-900/10 pt-6">
          <div>
            <p className="text-slate-500 text-sm">Order Total</p>
            <p className="text-2xl font-bold text-slate-900">{formatPrice(totalPrice)}</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={clearCart}
              className="border border-slate-900/20 text-slate-700 text-sm px-5 py-3 rounded-full hover:bg-slate-900/5 transition font-semibold"
            >
              Clear Cart
            </button>
            <Link
              href="/checkout"
              className="bg-emerald-500 text-white font-bold px-8 py-3 rounded-full hover:bg-emerald-600 transition uppercase tracking-widest text-sm"
            >
              Checkout
            </Link>
          </div>
        </div>
      </motion.div>
    </main>
  );
}
