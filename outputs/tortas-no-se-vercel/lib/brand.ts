export const business = {
  name: "Tortas No Se",
  displayName: "Tortas No Sé",
  slogan: "Cuando no sabes qué comer",
  city: "Mérida, Yucatán",
  phone: "9996441712",
  whatsappUrl: "https://wa.me/529996441712"
};

export function getSiteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "http://localhost:3000";
}

export function getCustomerUrl(code: string) {
  return `${getSiteUrl()}/cliente/${encodeURIComponent(code)}`;
}
