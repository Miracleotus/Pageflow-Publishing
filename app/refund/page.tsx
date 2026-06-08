"use client";

import { motion } from "framer-motion";

export default function RefundPage() {
  return (
    <main className="bg-slate-50 text-slate-900 min-h-screen pt-32 pb-24 px-6 font-body">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-4xl mx-auto"
      >
        <h1 className="font-display text-4xl md:text-5xl font-bold mb-4 leading-tight">
          Refund Policy
        </h1>
        <p className="text-slate-500 text-sm mb-10">
          <strong>Effective Date:</strong> May 14, 2025
        </p>

        <div className="space-y-8 text-slate-700 text-base leading-relaxed">

          <p>
            At Pisire, your satisfaction is our priority. We stand behind the quality of every product in our shop and offer a clear, fair refund process. Please read this policy carefully before making a purchase, as it explains your rights and the steps to take if you are not satisfied.
          </p>

          <h2 className="font-display text-2xl font-bold text-emerald-500 mt-10">1. Satisfaction Guarantee</h2>
          <p>
            We offer a <strong>14-day satisfaction guarantee</strong> on all digital purchases. If a title does not deliver the value its description promises — for example, the content does not match what was described, is significantly out of date, or is clearly incomplete — you may request a refund within 14 days of the original purchase date. To request a refund, please email us at{" "}
            <a href="mailto:info@pisire.com" className="text-emerald-600 hover:underline">
              info@pisire.com
            </a>{" "}
            with your order number and a brief explanation of why the product did not meet your expectations. We aim to respond to all refund requests within two business days.
          </p>

          <h2 className="font-display text-2xl font-bold text-emerald-500 mt-10">2. Technical Issues</h2>
          <p>
            If you are unable to access, open, or download a purchased file due to a technical fault on our end — such as a corrupt file, an incorrectly packaged download, or a broken delivery link — we will either provide a working replacement file or issue a full refund, at your preference. Please report technical issues within 30 days of purchase. We may ask you to share the error message or a screenshot to assist our investigation. We will endeavour to resolve all technical issues within one business day.
          </p>

          <h2 className="font-display text-2xl font-bold text-emerald-500 mt-10">3. Exceptions and Non-Refundable Circumstances</h2>
          <p>
            Due to the instant-access nature of digital products, we are generally unable to issue refunds in the following circumstances: the download link has been accessed and the file successfully opened more than five times; the 14-day window has expired without a refund request; the request is based on a change of mind rather than a product defect or mismatch; or the product was purchased during a sale or promotional period where terms specified no refunds. These exceptions exist to protect against misuse of the guarantee while ensuring genuine customers are always treated fairly.
          </p>

          <h2 className="font-display text-2xl font-bold text-emerald-500 mt-10">4. Duplicate Purchases</h2>
          <p>
            If you accidentally purchase the same product twice, please contact us immediately at{" "}
            <a href="mailto:info@pisire.com" className="text-emerald-600 hover:underline">
              info@pisire.com
            </a>{" "}
            with both order numbers. We will promptly refund the duplicate charge in full, provided the request is made within 30 days of the second purchase.
          </p>

          <h2 className="font-display text-2xl font-bold text-emerald-500 mt-10">5. Refund Processing</h2>
          <p>
            Approved refunds are processed to the original payment method within 5–10 business days, depending on your card issuer or bank. We are not responsible for delays caused by third-party financial institutions. You will receive an email confirmation once your refund has been initiated from our end. If you have not received your refund after 10 business days, please check with your bank before contacting us.
          </p>

          <h2 className="font-display text-2xl font-bold text-emerald-500 mt-10">6. Contact Us</h2>
          <p>
            All refund requests and enquiries should be directed to{" "}
            <a href="mailto:info@pisire.com" className="text-emerald-600 hover:underline">
              info@pisire.com
            </a>
            . Please include your order number, the product name, and a description of your issue for the fastest resolution.
          </p>
        </div>
      </motion.div>
    </main>
  );
}
