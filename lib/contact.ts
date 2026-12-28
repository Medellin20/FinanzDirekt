export function contactPhones(number: string) {
  return [{ label: "Teléfono", value: number, href: `tel:${number.replace(/\s/g, "")}` }];
}

export function whatsappUrl(number: string) {
  return `https://wa.me/${number.replace(/\D/g, "")}`;
}
