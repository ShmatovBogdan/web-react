import { useState, useMemo, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchEmployees } from '../features/employees/employeesThunks.js';
import EmployeeCard from '../components/EmployeeCard.jsx';

export default function About() {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.employees);
  const [q, setQ] = useState('');

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchEmployees());
    }
  }, [status, dispatch]);

  const list = useMemo(() => {
    const data = Array.isArray(items) ? items : [];
    if (!q) return data;
    const n = q.toLowerCase();
    return data.filter(
      (u) =>
        u.name.toLowerCase().includes(n) ||
        (u.company?.name || '').toLowerCase().includes(n)
    );
  }, [items, q]);

  const loading = status === 'loading';
  const hasError = status === 'failed' && error;
  const noData = status === 'succeeded' && Array.isArray(list) && list.length === 0;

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
      {!loading && hasError && (
        <div
          role="alert"
          className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-500"
        >
          Помилка завантаження: {error}
        </div>
      )}
      {!loading && !hasError && noData && (
        <p className="py-8 text-center text-muted">
          Співробітників за вашим запитом не знайдено.
        </p>
      )}
      {!loading && !hasError && Array.isArray(list) && list.length > 0 && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((user) => (
            <EmployeeCard key={user.id} user={user} />
          ))}
        </div>
      )}
    </main>
  );
}