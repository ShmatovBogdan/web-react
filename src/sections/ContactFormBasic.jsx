import { useState } from 'react';
import { useNavigateCountdown } from "../hooks/useNavigateCountdown";

export default function ContactFormBasic()
{
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const { startCountdown } = useNavigateCountdown();

  const endpoint = '/echo/post';

  async function onSubmit(e) 
  {
    e.preventDefault();
    setStatus('loading');
    setError('');

    const form = e.target;
    const fd = new FormData(form);

    try {
      const res = await fetch(endpoint, { method: 'POST', body: fd });

      if (!res.ok) {
        const errJson = await res.json().catch(() => ({}));
        throw new Error(errJson?.message || `HTTP ${res.status}`);
      }

      const json = await res.json();
      console.log(json);

      setStatus('success');
      form.reset();

      startCountdown(5, "/", { replace: true, state: { from: "contact-success" }, });
    } catch (e) {
      setError(e.message || 'Network error');
      setStatus('error');
    }
  }

  return (
    <form className="space-y-4" onSubmit={onSubmit} noValidate>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="name" className="text-sm font-semibold text-text">
          ПІБ
        </label>
        <input
          id="name"
          name="name"
          required
          placeholder="Ваше ПІБ"
          className="w-full rounded-lg border border-border bg-background px-4 py-2 text-sm text-text placeholder:text-muted focus:border-link focus:outline-none"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="email" className="text-sm font-semibold text-text">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          placeholder="you@example.com"
          className="w-full rounded-lg border border-border bg-background px-4 py-2 text-sm text-text placeholder:text-muted focus:border-link focus:outline-none"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="msg" className="text-sm font-semibold text-text">
          Повідомлення
        </label>
        <textarea
          id="msg"
          name="message"
          rows={4}
          minLength={10}
          placeholder="Ваше повідомлення"
          className="w-full rounded-lg border border-border bg-background px-4 py-2 text-sm text-text placeholder:text-muted focus:border-link focus:outline-none"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={status === 'loading'}
          className="rounded-full bg-slate-900 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-800 disabled:opacity-50 dark:bg-slate-700 dark:hover:bg-slate-600"
        >
          Надіслати (FormData)
        </button>

        {status === 'loading' && (
          <small className="text-sm text-blue-500">Надсилання...</small>
        )}
        {status === 'error' && (
          <small className="text-sm text-red-500">Помилка: {error}</small>
        )}
        {status === 'success' && (
          <small className="text-sm text-green-600">
            Надіслано!
          </small>
        )}
      </div>
    </form>
  );
}