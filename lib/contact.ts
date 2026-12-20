export function contactPhones(primary: string) {
  const uruguay = "+59897591601";
  const number = primary.replace(/[^+0-9]/g, "");
  return [
    ...(number && number !== uruguay
      ? [{ label: number.startsWith("+34") ? "Teléfono · España" : "Teléfono", value: primary, href: `tel:${number}` }]
      : []),
    { label: "Teléfono · Uruguay", value: "+598 97 591 601", href: `tel:${uruguay}` },
  ];
}
