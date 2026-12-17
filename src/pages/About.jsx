import { useState, useMemo } from 'react';
import { useFetchEmployees } from '../hooks/useFetchEmployees.js';
import EmployeeCard from '../components/EmployeeCard.jsx';

const ENDPOINT = 'https://jsonplaceholder.typicode.com/users';

export default function About() 
{
  const { data, loading, error } = useFetchEmployees(ENDPOINT);
  const [q, setQ] = useState('');

  const list = useMemo(() => {
    const items = Array.isArray(data) ? data : [];
    if (!q) return items;
    const n = q.toLowerCase();
    return items.filter(
      (u) =>
        u.name.toLowerCase().includes(n) ||
        (u.company?.name || '').toLowerCase().includes(n)
    );
  }, [data, q]);

  return (
    <main className="w-full min-h-full bg-background text-text transition-colors duration-200">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-2xl font-bold text-text">
          Про нас – наша команда
        </h2>
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Пошук за ім'ям або компанією..."
          aria-label="Пошук співробітників"
          className="w-full max-w-xs rounded-lg border border-border bg-surface px-4 py-2 text-sm text-text placeholder:text-muted focus:border-link focus:outline-none"
        />
      </div>
      {loading && (
        <p className="py-8 text-center text-muted">
          Завантаження списку співробітників...
        </p>
      )}
      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-500"
        >
          Помилка завантаження: {error}
        </div>
      )}
      {!loading && !error && list.length === 0 && (
        <p className="py-8 text-center text-muted">
          Співробітників за вашим запитом не знайдено.
        </p>
      )}
      {!loading && !error && list.length > 0 && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((user) => (
            <EmployeeCard key={user.id} user={user} />
          ))}
        </div>
      )}
    </main>
  );
}
