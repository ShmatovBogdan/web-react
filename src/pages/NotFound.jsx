import { Link, useLocation } from "react-router";

export default function NotFound() {
  const location = useLocation();

  return (
    <section className="space-y-4">
      <h2 className="main__title text-2xl font-bold text-text">
        Сторінку не знайдено (404)
      </h2>

      <div className="space-y-2 text-sm text-text">
        <p>
          На жаль, сторінки з адресою{" "}
          <code className="rounded bg-slate-200 px-1.5 py-0.5 font-mono text-xs text-red-600 dark:bg-slate-800 dark:text-red-400">
            {location.pathname}
          </code>{" "}
          не існує.
        </p>
        <p className="text-muted">
          Перевірте правильність URL або поверніться на головну сторінку.
        </p>
      </div>

      <div className="pt-2">
        <Link
          to="/"
          replace
          className="inline-block rounded-full bg-slate-900 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-800 dark:bg-slate-700 dark:hover:bg-slate-600"
        >
          На головну
        </Link>
      </div>
    </section>
  );
}