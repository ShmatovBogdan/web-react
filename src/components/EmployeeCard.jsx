export default function EmployeeCard({ user }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-border bg-surface transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
      <img
        className="h-48 w-full object-cover"
        src={`https://i.pravatar.cc/300?img=${user.id}`}
        alt={user.name}
        loading="lazy"
      />
      <div className="flex flex-1 flex-col p-5">
        <span className="mb-2 text-xs font-medium text-link">
          {user.company?.name || '-'}
        </span>
        <h3 className="mb-3 text-lg font-semibold text-text">
          {user.name}
        </h3>
        <p className="mb-5 flex-1 text-sm leading-relaxed text-muted">
          {user.company?.catchPhrase || ''}
        </p>
        <div className="flex items-center justify-between gap-3 border-t border-border pt-4 text-sm">
          <span className="truncate text-muted" title={user.email}>
            {user.email}
          </span>
          <a
            href={`tel:${user.phone}`}
            className="shrink-0 font-medium text-link transition-colors hover:text-link-hover hover:underline"
          >
            Написати
          </a>
        </div>
      </div>
    </article>
  );
}