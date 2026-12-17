import { useState } from 'react';
import ContactFormBasic from '../sections/ContactFormBasic.jsx';
import ContactFormRHF from '../sections/ContactFormRHF.jsx';

export default function Contacts() {
  const [mode, setMode] = useState('basic');

  return (
    <main className="w-full min-h-full bg-background text-text transition-colors duration-200">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-2xl font-bold text-text">Контакти</h2>

        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => setMode('basic')}
            disabled={mode === 'basic'}
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-800 disabled:cursor-default disabled:opacity-50 dark:bg-slate-700 dark:hover:bg-slate-600"
          >
            React FormData
          </button>
          <button
            type="button"
            onClick={() => setMode('rhf')}
            disabled={mode === 'rhf'}
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-800 disabled:cursor-default disabled:opacity-50 dark:bg-slate-700 dark:hover:bg-slate-600"
          >
            RHF JSON
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-lg rounded-xl border border-border bg-surface p-6 shadow-sm">
        {mode === 'basic' ? <ContactFormBasic /> : <ContactFormRHF />}
      </div>
    </main>
  );
}