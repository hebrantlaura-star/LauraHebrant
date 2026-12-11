// Préfixe un chemin avec la base du site (/LauraHebrant en prod).
// À utiliser pour toute image de public/ et tout lien interne.
export function url(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}/${path.replace(/^\//, "")}`;
}
