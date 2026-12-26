export default function PhoneNumber({ value }: { value: string }) {
  const groups = value.split(" ");
  if (groups.length !== 4 || !["+34", "+598"].includes(groups[0])) {
    return <span className="whitespace-nowrap tabular-nums">{value}</span>;
  }

  return (
    <span className="inline-grid grid-cols-[4.2ch_3ch_3ch_3ch] gap-x-1 whitespace-nowrap tabular-nums">
      {groups.map((group, index) => (
        <span key={index}>{index > 0 && " "}{group}</span>
      ))}
    </span>
  );
}
