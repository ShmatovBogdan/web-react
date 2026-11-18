export default function Header({
  labName,
  isHome,
  isAbout,
  isContacts,
  isDark,
  onThemeToggle
}) {
  return (
    <header className="header flex flex-wrap items-center justify-between gap-4 bg-header px-6 py-4 text-header-text">
      <h1 className="header__title m-0 text-xl font-bold">
        {labName}
      </h1>

      <div className="header__actions flex items-center gap-5">
        <nav className="navigation" aria-label="Головна навігація">
          <ul className="navigation__list flex flex-wrap items-center gap-5">
            <li>
              <a href="/index.html" aria-current={isHome ? 'page' : undefined}>
                Головна
              </a>
            </li>
            <li>
              <a href="/about.html" aria-current={isAbout ? 'page' : undefined}>
                Про нас
              </a>
            </li>
            <li>
              <a href="/contacts.html" aria-current={isContacts ? 'page' : undefined}>
                Контакти
              </a>
            </li>
          </ul>
        </nav>

        <button
          type="button"
          onClick={onThemeToggle}
          aria-label="Змінити тему"
          aria-pressed={isDark}
          title="Змінити тему"
          className="theme-toggle flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border transition hover:bg-table-heading"
        >
          <img
            src="/src/assets/images/sun.png"
            alt=""
            className="h-6 w-6 dark:hidden"
          />

          <img
            src="/src/assets/images/moon.png"
            alt=""
            className="hidden h-6 w-6 dark:block"
          />
        </button>
      </div>
    </header>
  );
}