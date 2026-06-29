export function normalizePhone(phone: string) {
  return phone.replace(/[^\d+]/g, "").trim();
}

export function cleanText(value: string) {
  return value.replace(/\s+/g, " ").trim();
}

export function cleanSearch(value: string) {
  return cleanText(value).replace(/[%_,]/g, "");
}

export function validateRegistration(input: { name?: unknown; phone?: unknown }) {
  const name = typeof input.name === "string" ? cleanText(input.name) : "";
  const phone = typeof input.phone === "string" ? normalizePhone(input.phone) : "";

  if (name.length < 2) {
    return { ok: false as const, message: "Escribe un nombre válido." };
  }

  if (phone.length < 10) {
    return { ok: false as const, message: "Escribe un WhatsApp válido." };
  }

  return { ok: true as const, data: { name, phone } };
}
