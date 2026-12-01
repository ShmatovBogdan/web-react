import { useState } from 'react';
import { NEWS } from '../data/news.js';
import Toggle from '../components/Toggle.jsx';
import CardGrid from '../components/CardGrid.jsx';

export default function Home() {
  const [compact, setCompact] = useState(false);

  return (
    <main className="w-full min-h-full bg-background text-text transition-colors duration-200">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-2xl font-bold text-text">
          Головна
        </h2>

        <Toggle
          pressed={compact}
          onToggle={setCompact}
          onLabel="Compact: увімкнено"
          offLabel="Compact: вимкнено"
        />
      </div>

      <CardGrid items={NEWS} compact={compact} />
    </main>
  );
}