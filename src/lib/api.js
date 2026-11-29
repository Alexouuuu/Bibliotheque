const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";

// Renvoie le tableau de tous les livres
export async function getLivres() {
  const res = await fetch(`${BASE_URL}/api/livres`, { cache: "no-store" });

  if (!res.ok) {
    throw new Error(`Impossible de charger le catalogue (statut ${res.status})`);
  }

  return res.json();
}

// Renvoie un livre, ou null s'il n'existe pas
export async function getLivre(id) {
  const res = await fetch(`${BASE_URL}/api/livres/${id}`, { cache: "no-store" });

  if (res.status === 404) {
    return null;
  }

  if (!res.ok) {
    throw new Error(`Impossible de charger le livre ${id} (statut ${res.status})`);
  }

  return res.json();
}