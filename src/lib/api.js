const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";
// Renvoie le tableau de tous les livres
export async function getLivres() {
//appeler `${BASE_URL}/api/livres` avec l'option { cache: "nostore" }
const response = await fetch(`${BASE_URL}/api/livres`, { cache: "no-store" });
//si la réponse n'est pas ok, lever une erreur avec un messageexplicite
if (!response.ok) {
throw new Error(`Erreur lors de la récupération des livres : ${response.status} ${response.statusText}`);
}

//renvoyer les données JSON
return await response.json();
}
// Renvoie un livre, ou null s'il n'existe pas
export async function getLivre(id) {
//appeler `${BASE_URL}/api/livres/${id}` avec { cache: "no-store" }
const response = await fetch(`${BASE_URL}/api/livres/${id}`, { cache: "no-store" });
//si le statut vaut 404, renvoyer null
if (response.status === 404) {
return null;
}
//pour toute autre erreur, lever une exception
if (!response.ok) {
throw new Error(`Erreur lors de la récupération du livre ${id} : ${response.status} ${response.statusText}`);
}

//sinon, renvoyer le livre
return await response.json();
}
