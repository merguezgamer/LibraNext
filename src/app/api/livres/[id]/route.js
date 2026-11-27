import { NextResponse } from "next/server";
import livres from "@/data/livres.json";
export async function GET(_request, { params }) {
const { id } = await params;
// TODO : retrouver le livre dont l'identifiant correspond à id
const livre = livres.find((l) => l.id === parseInt(id));
// TODO : s'il n'existe pas, renvoyer { message: "Livre introuvable" } avecle statut 404
if (!livre) {
return NextResponse.json({ message: "Livre introuvable" }, { status: 404 });
}
// TODO : sinon, renvoyer le livre
return NextResponse.json(livre);

}
