import Link from "next/link";
import { notFound } from "next/navigation";
import { getLivre } from "@/lib/api";
export default async function LivrePage({ params }) {
const { id } = await params;
// TODO : récupérer le livre avec getLivre(id)
const livre = await getLivre(id);


// TODO : s'il vaut null, appeler notFound()
if (!livre) {
notFound();
}

return (
<main className="container py-4">
{/* TODO : fil d'Ariane (nav > ol.breadcrumb > li.breadcrumb-item) */}
<nav aria-label="breadcrumb">
  <ol className="breadcrumb">
    <li className="breadcrumb-item"><Link href="/livres">Catalogue</Link></li>
    <li className="breadcrumb-item active" aria-current="page">{livre.titre}</li>
  </ol>
</nav   >
<div className="card shadow-sm">
<div className="card-body">
{/* TODO : titre (h1), auteur (h2), résumé */}
<h1 className="card-title">{livre.titre}</h1>
<h2 className="card-subtitle text-muted">{livre.auteur}</h2>
<p className="card-text">{livre.résumé}</p>
{/* TODO : liste group-flush : année, catégorie, note sur 5, statut
avec badge */}
<ul className="list-group list-group-flush">    
    <li className="list-group-item">Année : {livre.annee}</li>
    <li className="list-group-item">Catégorie : {livre.categorie}</li>
    <li className="list-group-item">Note : {livre.note}/5</li>
    <li className="list-group-item">Statut : {livre.disponible ? "Disponible" : "Indisponible"}</li>
</ul>
</div>
</div>
</main>
);
}
