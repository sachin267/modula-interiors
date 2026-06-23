import React from 'react';
import LegalPage from './LegalPage';

export default function TermsOfServicePage() {
  return (
    <LegalPage title="Terms of Service" effectiveDate="2026-06-22">
      <section className="space-y-6">
        <p>
          These Terms of Service (“Terms”) govern your use of the MODULA Interiors website and
          any requests you submit through it, including quote requests and consultations.
        </p>

        <div className="space-y-3">
          <h2 className="text-xl font-bold text-stone-900">1. Acceptance</h2>
          <p>
            By using the website and/or submitting an enquiry, you agree to these Terms.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-bold text-stone-900">2. Services</h2>
          <p>
            We provide modular interior design and related services. Any quotes provided are
            estimates and may be updated after site measurement and final scope confirmation.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-bold text-stone-900">3. Quotes & Orders</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              Quotes are subject to availability, specifications, and confirmation of measurements.
            </li>
            <li>
              Timelines depend on scope, material lead times, and installation conditions.
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-bold text-stone-900">4. User Responsibilities</h2>
          <p>
            You agree to provide accurate information and not misuse the website.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-bold text-stone-900">5. Intellectual Property</h2>
          <p>
            All content and materials on the website are owned by MODULA Interiors or used with
            permission and are protected by applicable intellectual property laws.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-bold text-stone-900">6. Limitation of Liability</h2>
          <p>
            To the maximum extent permitted by law, MODULA Interiors is not liable for indirect,
            incidental, special, or consequential damages.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-bold text-stone-900">7. Changes to These Terms</h2>
          <p>
            We may update these Terms from time to time. Your continued use of the website after
            changes become effective constitutes acceptance.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-bold text-stone-900">8. Contact</h2>
          <p>
            Questions about these Terms can be sent to <strong>design@modula.com</strong>.
          </p>
        </div>

        <p className="text-xs text-stone-500">
          Note: This is a starter template for demonstration purposes. Replace with your actual legal text.
        </p>
      </section>
    </LegalPage>
  );
}

