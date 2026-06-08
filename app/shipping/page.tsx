"use client";

import { motion } from "framer-motion";

export default function ShippingPage() {
  return (
    <main className="bg-slate-50 text-slate-900 min-h-screen pt-32 pb-24 px-6 font-body">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-4xl mx-auto"
      >
        <h1 className="font-display text-4xl md:text-5xl font-bold mb-4 leading-tight">
          Shipping & Delivery Policy
        </h1>
        <p className="text-slate-500 text-sm mb-10">
          <strong>Effective Date:</strong> May 14, 2025
        </p>

        <div className="space-y-8 text-slate-700 text-base leading-relaxed">

          <p>
            Pisire currently sells digital products that are delivered electronically. This policy explains how your products are delivered after a successful purchase, what to do if you experience a delivery issue, and our approach to physical shipments where applicable.
          </p>

          <h2 className="font-display text-2xl font-bold text-emerald-500 mt-10">1. Digital Delivery</h2>
          <p>
            The majority of products in the Pisire shop are digital downloads — guides, handbooks, and reference materials delivered in PDF and/or EPUB format. Upon successful payment, you will receive two forms of access: an on-screen confirmation page containing your download link(s), and a backup email sent to the address you provided at checkout. The delivery email is typically sent within two minutes of payment. If you have not received it within 30 minutes, please check your spam or junk folder before contacting support.
          </p>

          <h2 className="font-display text-2xl font-bold text-emerald-500 mt-10">2. File Formats and Compatibility</h2>
          <p>
            Digital products are provided in PDF format as standard, with EPUB format included where the title has been formatted for e-readers. PDF files are compatible with all modern devices including Windows, macOS, iOS, Android, and Kindle (via the Kindle app). EPUB files are compatible with Apple Books, Kobo, and any EPUB-supported reader. We recommend using the latest version of Adobe Acrobat Reader for the optimal PDF experience. If you need a specific format not listed, please contact us before purchasing.
          </p>

          <h2 className="font-display text-2xl font-bold text-emerald-500 mt-10">3. Download Access and Expiry</h2>
          <p>
            Download links are active for <strong>30 days</strong> from the date of purchase and can be accessed up to five times per link. If your link has expired or your download was interrupted, please contact us at{" "}
            <a href="mailto:info@pisire.com" className="text-emerald-600 hover:underline">
              info@pisire.com
            </a>{" "}
            with your order number. We will verify your purchase and issue a new link promptly. We strongly recommend saving your downloaded files to a secure location such as cloud storage or an external drive after receipt.
          </p>

          <h2 className="font-display text-2xl font-bold text-emerald-500 mt-10">4. Physical Products</h2>
          <p>
            Where Pisire offers physical editions of its publications — such as printed books or bundled physical packages — these are shipped via registered courier to your billing address. Shipping timelines vary by destination: within Nigeria, delivery typically takes 3–7 business days. International shipments to West African countries typically take 7–14 business days, and all other international orders 10–21 business days. A tracking number will be provided by email once your physical order has been dispatched. Pisire is not responsible for delays caused by customs, postal services, or circumstances beyond our control.
          </p>

          <h2 className="font-display text-2xl font-bold text-emerald-500 mt-10">5. Delivery Issues</h2>
          <p>
            If you have not received your digital delivery email within 30 minutes of purchase, please first check your spam folder. If the issue persists, contact us at{" "}
            <a href="mailto:info@pisire.com" className="text-emerald-600 hover:underline">
              info@pisire.com
            </a>{" "}
            with your order number, and we will resend the delivery email within one business day. For physical orders that arrive damaged or are lost in transit, please notify us within 7 days of the expected delivery date. We will arrange a replacement or refund as appropriate.
          </p>

          <h2 className="font-display text-2xl font-bold text-emerald-500 mt-10">6. Shipping Fees</h2>
          <p>
            Digital delivery is always <strong>free</strong> — there are no shipping charges on any digital purchase. For physical products, shipping fees are calculated at checkout based on the delivery destination and package weight. Any applicable customs duties or import taxes for international shipments are the responsibility of the recipient.
          </p>

          <h2 className="font-display text-2xl font-bold text-emerald-500 mt-10">7. Contact</h2>
          <p>
            For any delivery-related enquiries, please reach us at{" "}
            <a href="mailto:info@pisire.com" className="text-emerald-600 hover:underline">
              info@pisire.com
            </a>{" "}
            or call{" "}
            <a href="tel:+2348171077143" className="text-emerald-600 hover:underline">
              +234 817 107 7143
            </a>{" "}
            during business hours (Monday – Friday, 9:00 AM – 6:00 PM WAT).
          </p>
        </div>
      </motion.div>
    </main>
  );
}
