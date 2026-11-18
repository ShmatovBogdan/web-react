import Card from './Card.jsx';

export default function CardGrid({ items, compact = false }) {
  return (
    <section className="w-full bg-background transition-colors duration-200">
      <h2 className="mb-6 text-2xl font-bold text-text">
        Останні новини
      </h2>

      <div
        className={`grid grid-cols-1 gap-6 sm:grid-cols-2 ${
          compact
            ? 'lg:grid-cols-2 gap-4'
            : 'lg:grid-cols-3'
        }`}
      >
        {items.map((it) => (
          <Card key={it.id} item={it} />
        ))}
      </div>
    </section>
  );
}