"use client";

import { motion } from "framer-motion";

export default function PrivacyPage() {
  return (
    <main className="bg-slate-50 text-slate-900 min-h-screen pt-32 pb-24 px-6 font-body">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-4xl mx-auto"
      >
        <h1 className="font-display text-4xl md:text-5xl font-bold mb-4 leading-tight">
          Privacy Policy
        </h1>
        <p className="text-slate-500 text-sm mb-10">
          <strong>Effective Date:</strong> May 14, 2025
        </p>

        <div className="prose prose-slate max-w-none space-y-8 text-slate-700 text-base leading-relaxed">

          <p>
            Pisire (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) respects your privacy and is committed to protecting your personal data. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit <strong>pisire.com</strong> or make a purchase from our shop. Please read this policy carefully. If you disagree with its terms, please discontinue use of the site.
          </p>

          <h2 className="font-display text-2xl font-bold text-emerald-500 mt-10">1. Information We Collect</h2>
          <p>
            We collect personal data that you voluntarily provide when placing an order, contacting us, or subscribing to communications. This includes your full name, email address, billing address, and payment card details (processed securely and never stored on our servers in plain text). We also automatically collect certain technical data when you visit our website, including IP address, browser type, device information, referring URLs, and pages viewed. This information is collected through standard server logs and, where applicable, analytics tools. We do not use tracking pixels or third-party advertising cookies.
          </p>

          <h2 className="font-display text-2xl font-bold text-emerald-500 mt-10">2. How We Use Your Information</h2>
          <p>
            Your personal data is used solely to fulfil the purposes for which it was collected. Specifically, we use it to process and deliver your orders, send order confirmation and download links via email, provide customer support and respond to enquiries, detect and prevent fraudulent transactions, and improve the functionality of our website. We do not use your data for targeted advertising, profiling, or any purpose unrelated to the services you requested. We will not sell, rent, or trade your personal information to any third party.
          </p>

          <h2 className="font-display text-2xl font-bold text-emerald-500 mt-10">3. Data Sharing & Disclosure</h2>
          <p>
            We may share your data with trusted service providers who assist in operating our website and processing transactions — for example, payment processors and email delivery services. These third parties are contractually bound to handle your data only as directed by us and in compliance with applicable data protection laws. We may also disclose your information if required to do so by law, a court order, or other governmental authority.
          </p>

          <h2 className="font-display text-2xl font-bold text-emerald-500 mt-10">4. Data Security</h2>
          <p>
            We implement industry-standard technical and organisational security measures to protect your personal data against unauthorised access, alteration, disclosure, or destruction. All data transmissions between your browser and our servers are encrypted via TLS/SSL. Payment card details are processed through PCI-DSS-compliant payment gateways and are not stored on Pisire servers after the transaction is complete.
          </p>

          <h2 className="font-display text-2xl font-bold text-emerald-500 mt-10">5. Data Retention</h2>
          <p>
            We retain your personal data only for as long as necessary to fulfil the purposes outlined in this policy, comply with legal obligations, resolve disputes, and enforce our agreements. Order records are typically retained for seven years to meet tax and accounting requirements. You may request deletion of your data at any time, subject to legal retention requirements.
          </p>

          <h2 className="font-display text-2xl font-bold text-emerald-500 mt-10">6. Your Rights</h2>
          <p>
            Depending on your jurisdiction, you may have rights including the right to access, correct, or delete your personal data; the right to object to or restrict its processing; and the right to data portability. To exercise any of these rights, please contact us at <a href="mailto:info@pisire.com" className="text-emerald-600 hover:underline">info@pisire.com</a>. We will respond to all legitimate requests within 30 days.
          </p>

          <h2 className="font-display text-2xl font-bold text-emerald-500 mt-10">7. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy periodically to reflect changes in our practices or applicable law. When we make material changes, we will update the effective date at the top of this page. Your continued use of our website after any changes constitutes acceptance of the updated policy. We encourage you to review this page regularly.
          </p>

          <h2 className="font-display text-2xl font-bold text-emerald-500 mt-10">8. Contact</h2>
          <p>
            If you have any questions or concerns about this Privacy Policy or our data practices, please contact us at{" "}
            <a href="mailto:info@pisire.com" className="text-emerald-600 hover:underline">
              info@pisire.com
            </a>{" "}
            or by post at 30 Olabode Aluko Street, Oworoshoki, Kosofe, Lagos, Nigeria.
          </p>
        </div>
      </motion.div>
    </main>
  );
}
