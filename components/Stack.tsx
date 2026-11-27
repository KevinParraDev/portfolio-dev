export default function Stack({ items }: { items: string[] }) {
  return (
    <ul className="stack" aria-label="Stack">
      {items.map((s) => (
        <li key={s}>{s}</li>
      ))}
    </ul>
  );
}
