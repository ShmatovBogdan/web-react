import { useEffect } from "react";
import { NavLink } from "react-router";
import { useSelector, useDispatch } from "react-redux";
import { toggleTheme } from "../features/theme/themeSlice";

export default function Header({ labName }) {
  const mode = useSelector((state) => state.theme.mode);
  const dispatch = useDispatch();
  const isDark = mode === 'dark';

  useEffect(() => {
    document.documentElement.dataset.theme = mode;
    document.documentElement.classList.toggle('dark', mode === 'dark');
  }, [mode]);

  const baseClass = "nav__link";

  function getNavLinkClass({ isActive, isPending }) {
    let classes = baseClass;
    if (isPending) {
      classes += " nav__link--pending";
    }
    if (isActive) {
      classes += " nav__link--active";
    }
    return classes;
  }

  return (
    <header className="header flex flex-wrap items-center justify-between gap-4 bg-header px-6 py-4 text-header-text">
      <h1 className="header__title m-0 text-xl font-bold">
        {labName}
      </h1>
      <div className="header__actions flex items-center gap-5">
        <nav className="navigation" aria-label="Головна навігація">
          <ul className="navigation__list flex flex-wrap items-center gap-5">
            <li>
              <NavLink
                to="/"
                end
                className={getNavLinkClass}
              >
                Головна
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/about"
                className={getNavLinkClass}
              >
                Про нас
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/contacts"
                className={getNavLinkClass}
              >
                Контакти
              </NavLink>
            </li>
          </ul>
        </nav>
        <button
          type="button"
          onClick={() => dispatch(toggleTheme())}
          aria-label="Змінити тему"
          aria-pressed={isDark}
          title="Змінити тему"
          className="nav__link nav__link--cta flex h-10 items-center justify-center gap-2 rounded-lg border border-border px-3 transition hover:bg-table-heading"
        >
          {isDark ? 'Світла' : 'Темна'}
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