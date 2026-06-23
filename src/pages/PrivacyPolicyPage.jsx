import React from 'react';
import LegalPage from './LegalPage';

export default function PrivacyPolicyPage() {
  return (
    <LegalPage title="Privacy Policy" effectiveDate="2026-06-22">
      <section className="space-y-6">
        <p>
          This Privacy Policy describes how MODULA Interiors (“we”, “us”, “our”) collects, uses,
          and shares information when you visit our website or request quotes.
        </p>

        <div className="space-y-3">
          <h2 className="text-xl font-bold text-stone-900">1. Information We Collect</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Contact details</strong> you provide (e.g., name, phone number, email, city/address).
            </li>
            <li>
              <strong>Project/interests</strong> information (e.g., modular kitchen/wardrobe requirements).
            </li>
            <li>
              <strong>Usage data</strong> such as pages viewed and approximate device/browser information.
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-bold text-stone-900">2. How We Use Information</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>To respond to quote/enquiry requests and schedule consultations.</li>
            <li>To communicate updates about your inquiry and project.</li>
            <li>To improve our website and customer experience.</li>
          </ul>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-bold text-stone-900">3. Legal Basis</h2>
          <p>
            Where applicable, we process personal data based on consent, legitimate interests, and/or
            to perform services requested by you.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-bold text-stone-900">4. Sharing of Information</h2>
          <p>
            We may share information with service providers that help us operate our business (e.g.,
            analytics, lead management, or communication services) and with contractors involved in
            fulfilling your request.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-bold text-stone-900">5. Data Retention</h2>
          <p>
            We keep personal information for as long as necessary to fulfill the purposes described in
            this policy, unless a longer retention period is required or permitted by law.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-bold text-stone-900">6. Security</h2>
          <p>
            We use reasonable administrative, technical, and physical safeguards designed to protect
            personal information. However, no method of transmission over the internet is 100% secure.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-bold text-stone-900">7. Your Choices</h2>
          <p>
            You can request access to or correction of your information, and you may be able to
            withdraw consent where applicable.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-bold text-stone-900">8. Contact Us</h2>
          <p>
            For questions about this Privacy Policy, contact us at <strong>design@modula.com</strong>.
          </p>
        </div>

        <p className="text-xs text-stone-500">
          Note: This is a starter template for demonstration purposes. Replace with your actual legal text.
        </p>
      </section>
    </LegalPage>
  );
}

