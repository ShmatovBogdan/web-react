export default function Sidenav() {
  return (
    <section className="w-64 min-h-screen border-r border-border bg-surface p-5">
      <aside>
        <h3 className="mb-5 px-3 text-sm font-semibold uppercase tracking-wider text-muted"> Меню </h3>
        <ul className="space-y-1">
          <li>
            <a
              href="#"
              className="block rounded-md bg-table-heading px-4 py-3 text-sm font-medium text-text transition-colors hover:bg-border"
            > Новини </a>
          </li>
          <li>
            <a
              href="#"
              className="block rounded-md px-4 py-3 text-sm text-link transition-colors hover:bg-table-heading hover:text-link-hover"
            > Довідка </a>
          </li>
          <li>
            <a
              href="#"
              className="block rounded-md px-4 py-3 text-sm text-link transition-colors hover:bg-table-heading hover:text-link-hover"
            > Налаштування </a>
          </li>
        </ul>
      </aside>
    </section>
  );
}