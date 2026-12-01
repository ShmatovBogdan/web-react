export default function Card({ item }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-border bg-surface transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">

      <img
        className="h-48 w-full object-cover"
        src={item.img}
        alt={item.title}
        loading="lazy"
      />

      <div className="flex flex-1 flex-col p-5">
        <span className="mb-2 text-xs font-medium text-link">
          {item.category}
        </span>

        <h3 className="mb-3 text-lg font-semibold text-text">
          {item.title}
        </h3>

        <p className="mb-5 flex-1 text-sm leading-relaxed text-muted">
          {item.excerpt}
        </p>

        <div className="flex items-center justify-between gap-3 border-t border-border pt-4 text-sm">
          <span className="text-muted">
            {new Date(item.date).toLocaleDateString('uk-UA')}
          </span>

          <a
            href="#"
            className="font-medium text-link transition-colors hover:text-link-hover hover:underline"
          >
            Читати далі →
          </a>
        </div>
      </div>
    </article>
  );
}