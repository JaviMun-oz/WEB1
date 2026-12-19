import { completion } from "@/lib/tracker";
export function Progress({
  title,
  caught,
  members,
}: {
  title: string;
  caught: Set<number>;
  members: Set<number>;
}) {
  const { count, total, percent } = completion(caught, members);
  return (
    <div className="meter">
      <div className="flex items-center justify-between gap-2">
        <strong>{title}</strong>
        <b>{percent}%</b>
      </div>
      <progress aria-label={title} value={count} max={total} />
      <div aria-live="polite">
        {count} of {total} caught
      </div>
    </div>
  );
}
