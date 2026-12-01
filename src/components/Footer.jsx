export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="w-full border-t border-border bg-surface">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-5 sm:flex-row">
        <p className="text-sm font-medium text-text">
          © {currentYear} Lab 9 by Shmatov Bogdan
        </p>
        <p className="text-sm text-muted"> Побудовано на Vite + React </p>
      </div>
    </footer>
  );
}