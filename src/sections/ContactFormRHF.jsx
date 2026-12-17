import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigateCountdown } from '../hooks/useNavigateCountdown';

export default function ContactFormRHF() 
{
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const endpoint = 'https://jsonplaceholder.typicode.com/posts';
  const { startCountdown } = useNavigateCountdown();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    defaultValues: { name: '', email: '', message: '' },
    mode: 'onSubmit',
  });

  async function onValid(data) 
  {
    setStatus('loading');
    setError('');

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const errJson = await res.json().catch(() => ({}));
        throw new Error(errJson?.message || `HTTP ${res.status}`);
      }

      const json = await res.json();
      console.log('JSONPlaceholder:', json);
      setStatus('success');
      reset();

      startCountdown(5, "/", {
        replace: true,
        state: { from: "contact-success" },
      });
    } catch (e) {
      setError(e.message || 'Network error');
      setStatus('error');
    }
  }

  function onInvalid(formErrors) 
  {
    console.warn('Form errors:', formErrors);
  }

  return (
    <form
      className="space-y-4"
      onSubmit={handleSubmit(onValid, onInvalid)}
      noValidate
    >
      <div className="flex flex-col gap-1.5">
        <label htmlFor="rhf-name" className="text-sm font-semibold text-text">
          ПІБ
        </label>
        <input
          id="rhf-name"
          placeholder="Ваше ПІБ"
          className="w-full rounded-lg border border-border bg-background px-4 py-2 text-sm text-text placeholder:text-muted focus:border-link focus:outline-none"
          {...register('name', {
            required: 'Вкажіть ПІБ',
            minLength: { value: 2, message: 'Мінімум 2 символи' },
          })}
        />
        {errors.name && (
          <small className="text-xs text-red-500">{errors.name.message}</small>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="rhf-email" className="text-sm font-semibold text-text">
          Email
        </label>
        <input
          id="rhf-email"
          type="email"
          placeholder="you@example.com"
          className="w-full rounded-lg border border-border bg-background px-4 py-2 text-sm text-text placeholder:text-muted focus:border-link focus:outline-none"
          {...register('email', {
            required: "Email обов'язковий",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: 'Некоректний email',
            },
          })}
        />
        {errors.email && (
          <small className="text-xs text-red-500">{errors.email.message}</small>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="rhf-msg" className="text-sm font-semibold text-text">
          Повідомлення
        </label>
        <textarea
          id="rhf-msg"
          rows={4}
          placeholder="Ваше повідомлення"
          className="w-full rounded-lg border border-border bg-background px-4 py-2 text-sm text-text placeholder:text-muted focus:border-link focus:outline-none"
          {...register('message', {
            required: 'Вкажіть повідомлення',
            minLength: { value: 10, message: 'Щонайменше 10 символів' },
          })}
        />
        {errors.message && (
          <small className="text-xs text-red-500">
            {errors.message.message}
          </small>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={isSubmitting || status === 'loading'}
          className="rounded-full bg-slate-900 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-800 disabled:opacity-50 dark:bg-slate-700 dark:hover:bg-slate-600"
        >
          Надіслати (JSON)
        </button>

        {(isSubmitting || status === 'loading') && (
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