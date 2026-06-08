"use client";

import { motion } from "framer-motion";

export default function TermsPage() {
  return (
    <main className="bg-slate-50 text-slate-900 min-h-screen pt-32 pb-24 px-6 font-body">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-4xl mx-auto"
      >
        <h1 className="font-display text-4xl md:text-5xl font-bold mb-4 leading-tight">
          Terms and Conditions
        </h1>
        <p className="text-slate-500 text-sm mb-10">
          <strong>Effective Date:</strong> May 14, 2025
        </p>

        <div className="space-y-8 text-slate-700 text-base leading-relaxed">

          <p>
            These Terms and Conditions (&quot;Terms&quot;) govern your access to and use of the Pisire website at <strong>pisire.com</strong> and any purchases made through it. By accessing or using our site, you confirm that you have read, understood, and agree to be bound by these Terms. If you do not agree, you must cease use of the website immediately.
          </p>

          <h2 className="font-display text-2xl font-bold text-emerald-500 mt-10">1. Use of the Website</h2>
          <p>
            You must be at least 18 years of age to make a purchase on pisire.com. You agree to use this website only for lawful purposes and in a manner that does not infringe the rights of others. You must not use the site in any way that could damage, disable, overburden, or impair the server or networks connected to the site, or interfere with any other party&apos;s use of the site.
          </p>

          <h2 className="font-display text-2xl font-bold text-emerald-500 mt-10">2. Intellectual Property & Licence</h2>
          <p>
            All content on pisire.com — including but not limited to text, images, logos, product descriptions, frameworks, and design elements — is the exclusive property of Pisire or its contributing authors and is protected by applicable copyright and intellectual property laws. Upon completing a purchase, you receive a personal, non-transferable, non-exclusive licence to access and use the purchased digital product for personal, non-commercial purposes only. This licence does not grant you ownership of the content.
          </p>

          <h2 className="font-display text-2xl font-bold text-emerald-500 mt-10">3. Prohibited Actions</h2>
          <p>
            You expressly agree that you will not: reproduce, distribute, or resell any Pisire product; upload, share, or post our digital products to file-sharing platforms, peer-to-peer networks, or any public forum; modify, adapt, translate, or create derivative works based on our products without explicit written consent; use our content for commercial training, AI model training, or large-scale data extraction; or attempt to circumvent any digital rights management or access controls.
          </p>

          <h2 className="font-display text-2xl font-bold text-emerald-500 mt-10">4. Pricing and Payment</h2>
          <p>
            All prices listed on pisire.com are in US Dollars (USD) unless the NGN toggle is selected, in which case they are displayed as an approximate equivalent in Nigerian Naira based on live exchange rates. Prices are subject to change without notice. Payment is processed at the USD value at the time of checkout. We accept major credit and debit cards. By providing your payment details, you authorise us to charge the total amount of your order.
          </p>

          <h2 className="font-display text-2xl font-bold text-emerald-500 mt-10">5. Limitation of Liability</h2>
          <p>
            To the fullest extent permitted by applicable law, Pisire shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of, or inability to use, our website or products. Our total cumulative liability to you for any claim arising from these Terms shall not exceed the amount you paid for the product giving rise to the claim.
          </p>

          <h2 className="font-display text-2xl font-bold text-emerald-500 mt-10">6. Governing Law</h2>
          <p>
            These Terms are governed by and construed in accordance with the laws of the Federal Republic of Nigeria. Any disputes arising under or in connection with these Terms shall be subject to the exclusive jurisdiction of the courts of Lagos State, Nigeria.
          </p>

          <h2 className="font-display text-2xl font-bold text-emerald-500 mt-10">7. Changes to These Terms</h2>
          <p>
            We reserve the right to update these Terms at any time. Changes will be effective immediately upon posting to the website with the updated effective date. Your continued use of pisire.com after any changes constitutes your acceptance of the revised Terms. We encourage you to check this page periodically.
          </p>

          <h2 className="font-display text-2xl font-bold text-emerald-500 mt-10">8. Contact</h2>
          <p>
            For questions about these Terms, please contact us at{" "}
            <a href="mailto:info@pisire.com" className="text-emerald-600 hover:underline">
              info@pisire.com
            </a>
            .
          </p>
        </div>
      </motion.div>
    </main>
  );
}
