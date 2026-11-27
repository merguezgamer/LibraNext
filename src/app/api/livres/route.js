import { NextResponse } from "next/server";
import livres from "@/data/livres.json";
export async function GET(request) {
const { searchParams } = new URL(request.url);
const categorie = searchParams.get("categorie");

// Simule le temps de réponse d'une API distante (utile pour voir l'état dechargement à l'étape 3)

await new Promise((resolve) => setTimeout(resolve, 800));
// TODO : si une catégorie est demandée, ne garder que les livres de cettecatégorie

const resultat = categorie ? livres.filter((livre) => livre.categorie === categorie) : livres;
return NextResponse.json(resultat);
}
