import React from 'react';
import LegalPage from './LegalPage';

export default function NotFoundPage() {
  return (
    <LegalPage title="Page Not Found">
      <div className="space-y-4">
        <p>
          The page you’re looking for doesn’t exist.
        </p>
        <p className="text-xs text-stone-500">
          Use the site footer links to access legal pages.
        </p>
      </div>
    </LegalPage>
  );
}

