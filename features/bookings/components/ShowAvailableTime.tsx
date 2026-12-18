type Props = {
  time: string[] | null;
};

export default function SchowAvailableTime({ time }: Props) {
  if (!time) return;
  const intervals: { start: string; end: string }[] = [];

  for (const start of time) {
    const endHour = Number(start.slice(0, 2)) + 1;
    const end = `${String(endHour).padStart(2, "0")}:00`;
    const last = intervals[intervals.length - 1];

    if (last && last.end === start) {
      last.end = end;
    } else {
      intervals.push({ start, end });
    }
  }

  return (
    <div>
      <h2>Available time:</h2>
      {intervals.map(({ start, end }) => (
        <div key={start}>
          {start}–{end}
        </div>
      ))}
    </div>
  );
}
