import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Expansion OS — AI Upsell Pipeline Companion',
  description: 'Proactive, signal-driven expansion motion for Account Managers',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-sf-gray">
        {/* Salesforce Lightning Top Nav */}
        <header className="bg-sf-navy h-12 flex items-center px-4 gap-3 fixed top-0 left-0 right-0 z-50 shadow-md">
          {/* App switcher icon */}
          <div className="flex items-center gap-1 mr-2 cursor-pointer hover:opacity-80">
            <div className="grid grid-cols-3 gap-0.5">
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="w-1 h-1 bg-white rounded-sm opacity-70" />
              ))}
            </div>
          </div>

          {/* Cloud logo area */}
          <div className="flex items-center gap-2 border-r border-white/20 pr-4">
            <div className="bg-sf-blue rounded px-2 py-0.5 flex items-center gap-1">
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9.5 3A6.5 6.5 0 0 1 16 9.5c0 1.61-.59 3.09-1.56 4.23l.27.27h.79l5 5-1.5 1.5-5-5v-.79l-.27-.27A6.516 6.516 0 0 1 9.5 16 6.5 6.5 0 0 1 3 9.5 6.5 6.5 0 0 1 9.5 3m0 2C7 5 5 7 5 9.5S7 14 9.5 14 14 12 14 9.5 12 5 9.5 5z"/>
              </svg>
              <span className="text-white text-xs font-bold tracking-wide">EOS</span>
            </div>
            <span className="text-white/80 text-xs font-medium">Expansion OS</span>
          </div>

          {/* Nav items */}
          <nav className="flex items-center gap-0 ml-2">
            {['Accounts', 'Pipeline', 'Signals', 'Reports'].map((item) => (
              <button
                key={item}
                className={`text-xs px-3 py-1 rounded text-white/80 hover:text-white hover:bg-white/10 transition-colors ${
                  item === 'Accounts' ? 'text-white bg-white/10 font-semibold' : ''
                }`}
              >
                {item}
              </button>
            ))}
          </nav>

          {/* Right side */}
          <div className="ml-auto flex items-center gap-3">
            <button className="text-white/70 hover:text-white transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </button>
            <div className="w-7 h-7 rounded-full bg-sf-blue flex items-center justify-center text-white text-xs font-bold">
              AF
            </div>
          </div>
        </header>

        {/* Page content (offset for fixed nav) */}
        <main className="pt-12">
          {children}
        </main>
      </body>
    </html>
  );
}
