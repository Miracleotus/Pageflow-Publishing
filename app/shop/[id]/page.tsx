"use client";

import Image from "next/image";
import { useParams } from "next/navigation";
import { products } from "@/lib/products";
import { useCurrency } from "@/context/CurrencyContext";
import { useCart } from "@/context/CartContext";
import Link from "next/link";
import { ArrowLeft, ShoppingCart, Package } from "lucide-react";

export default function ProductPage() {
  const params = useParams();
  const productId = params.id as string;
  const product = products.find((p) => p.id === productId);
  const { addToCart } = useCart();
  const { formatPrice } = useCurrency();

  if (!product) {
    return (
      <main className="bg-slate-50 text-slate-900 min-h-screen pt-32 pb-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-display text-4xl font-bold mb-4">Product Not Found</h1>
          <p className="text-slate-600 mb-8">The product you&apos;re looking for doesn&apos;t exist.</p>
          <Link
            href="/shop"
            className="bg-emerald-500 text-white px-6 py-3 font-semibold rounded-full hover:bg-emerald-600 transition"
          >
            Back to Shop
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-slate-50 text-slate-900 min-h-screen pt-32 pb-24 px-6 font-body">
      <div className="max-w-5xl mx-auto">
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 text-slate-500 hover:text-emerald-500 mb-8 transition-colors text-sm font-semibold uppercase tracking-wider"
        >
          <ArrowLeft size={16} />
          Back to Shop
        </Link>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="relative aspect-[5/6] rounded-2xl overflow-hidden shadow-lg">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>

          <div className="space-y-6">
            <div>
              <span className="text-xs text-emerald-500 uppercase tracking-widest font-bold">
                {product.category}
              </span>
              <h1 className="font-display text-3xl md:text-4xl font-bold mt-2 mb-4">
                {product.name}
              </h1>
              <p className="text-slate-600 text-lg">{product.shortDesc}</p>
            </div>

            <div className="text-4xl font-bold text-emerald-600">
              {formatPrice(product.price)}
            </div>

            <div className="space-y-3">
              <h2 className="font-display text-xl font-bold">About This Guide</h2>
              <p className="text-slate-700 leading-relaxed">{product.fullDesc}</p>
            </div>

            <div className="flex items-center gap-3 p-4 bg-emerald-50 rounded-xl border border-emerald-100">
              <Package size={20} className="text-emerald-500 shrink-0" />
              <p className="text-sm text-slate-700">
                Instant digital delivery via email — available in PDF and EPUB formats.
              </p>
            </div>

            <div className="text-xs text-slate-400 uppercase tracking-wider">
              SKU: {product.sku}
            </div>

            <button
              onClick={() => addToCart(product)}
              className="w-full bg-emerald-500 text-white py-4 font-bold rounded-full hover:bg-emerald-600 transition flex items-center justify-center gap-2 uppercase tracking-widest text-sm"
            >
              <ShoppingCart size={20} />
              Add to Cart
            </button>

            <Link
              href="/shop"
              className="block w-full text-center border border-slate-900/20 text-slate-700 py-4 font-bold rounded-full hover:bg-slate-900/5 transition text-sm uppercase tracking-widest"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
