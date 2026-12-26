const URUGUAY = "+59897591601";

function formatPhone(number: string) {
  return number
    .replace(/^(\+34)(\d{3})(\d{3})(\d{3})$/, "$1 $2 $3 $4")
    .replace(/^(\+598)(\d{2})(\d{3})(\d{3})$/, "$1 $2 $3 $4")
    .replace(/^(\+33)(\d)(\d{2})(\d{2})(\d{2})(\d{2})$/, "$1 $2 $3 $4 $5 $6");
}

export function contactPhones(primary: string) {
  const number = primary.replace(/[^+0-9]/g, "").replace(/^00/, "+");
  const phones = number && number !== URUGUAY ? [number, URUGUAY] : [URUGUAY];

  return phones.map((phone) => ({
    label: phone === URUGUAY ? "Teléfono · Uruguay" :
      phone.startsWith("+34") ? "Teléfono · España" : "Teléfono",
    value: /^(\+34|\+598|\+33)/.test(phone) ? formatPhone(phone) : primary.trim(),
    href: `tel:${phone}`,
  }));
}
