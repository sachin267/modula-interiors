import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function LegalPage({ title, effectiveDate, children }) {
  return (
    <div className="font-sans text-stone-800 bg-stone-50 min-h-screen flex flex-col">

      {/* Top bar */}
      <header className="bg-white border-b border-stone-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link to="/" className="text-xl sm:text-2xl font-extrabold tracking-tight text-stone-900">
            MODULA<span className="text-amber-500">.</span>
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-stone-600 hover:text-amber-600 transition-colors"
          >
            <ArrowLeft size={16} /> Back to Home
          </Link>
        </div>
      </header>

      {/* Page content */}
      <main className="flex-1">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">

          <header className="mb-8 sm:mb-10">
            <div className="inline-flex items-center gap-2 text-amber-600 font-semibold text-xs sm:text-sm tracking-wide uppercase">
              <span className="w-2 h-2 rounded-full bg-amber-500" /> Legal
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-stone-900 mt-3">
              {title}
            </h1>
            {effectiveDate ? (
              <p className="text-sm text-stone-500 mt-3">Effective date: {effectiveDate}</p>
            ) : null}
            <div className="w-16 h-1 bg-amber-500 rounded-full mt-5" />
          </header>

          <article
            className="
              bg-white rounded-2xl border border-stone-200 shadow-sm
              p-6 sm:p-8 md:p-10
              text-stone-700 leading-relaxed
              [&_h2]:text-lg [&_h2]:sm:text-xl [&_h2]:font-bold [&_h2]:text-stone-900
              [&_h2]:mt-8 [&_h2]:first:mt-0
              [&_p]:text-sm [&_p]:sm:text-base
              [&_ul]:text-sm [&_ul]:sm:text-base [&_ul]:space-y-2
              [&_li]:leading-relaxed
              [&_strong]:text-stone-900 [&_strong]:font-semibold
            "
          >
            {children}
          </article>

          <div className="mt-8 text-center sm:text-left">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-amber-600 font-semibold text-sm hover:text-amber-700 transition-colors"
            >
              <ArrowLeft size={16} /> Back to Home
            </Link>
          </div>

        </div>
      </main>

      {/* Footer (matches homepage) */}
      <footer className="bg-stone-950 text-stone-400 py-12 border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-1">
              <span className="text-2xl font-extrabold tracking-tight text-white mb-4 block">
                MODULA<span className="text-amber-500">.</span>
              </span>
              <p className="text-sm leading-relaxed mb-4">
                Transforming houses into dream homes with our intelligent, aesthetic, and durable modular interior solutions.
              </p>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/" className="hover:text-amber-500 transition-colors">Home</Link></li>
                <li><Link to="/#products" className="hover:text-amber-500 transition-colors">Modular Kitchens</Link></li>
                <li><Link to="/#products" className="hover:text-amber-500 transition-colors">Wardrobes</Link></li>
                <li><Link to="/#gallery" className="hover:text-amber-500 transition-colors">Inspiration Gallery</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Support</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-amber-500 transition-colors">Warranty Info</a></li>
                <li><a href="#" className="hover:text-amber-500 transition-colors">Material Guide</a></li>
                <li><a href="#" className="hover:text-amber-500 transition-colors">Maintenance Tips</a></li>
                <li><a href="#" className="hover:text-amber-500 transition-colors">FAQs</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Newsletter</h4>
              <p className="text-sm mb-4">Subscribe for design tips and exclusive offers.</p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="bg-stone-800 border-none text-white px-4 py-2 rounded-l-md w-full focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
                <button className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-r-md transition-colors">
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-stone-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <p>&copy; {new Date().getFullYear()} Modula Interiors. All rights reserved.</p>
            <div className="flex space-x-4">
              <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link to="/terms-of-service" className="hover:text-white transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}