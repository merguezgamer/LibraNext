import Link from "next/link";
// Props : livre (objet décrit à l'étape 2)

export default function LivreCard({ livre }) {
return (
<div className="col">
<div className="card h-100 shadow-sm">
<div className="card-body">
{/* TODO : badge avec la catégorie (classes : badge text-bgsecondary) */}
<span className="badge text-bg-secondary">{livre.categorie}</span>
{/* TODO : titre du livre (card-title) */}
<h5 className="card-title">{livre.titre}</h5>
{/* TODO : auteur et année (card-subtitle text-body-secondary) */}
<h6 className="card-subtitle text-body-secondary">{livre.auteur}, {livre.annee}</h6>
</div>
<div className="card-footer d-flex justify-content-between align-items-center">
{/* TODO : badge vert "Disponible" ou rouge "Emprunté" selonlivre.disponible */}
<span className={`badge ${livre.disponible ? 'text-bg-success' : 'text-bg-danger'}`}>
{livre.disponible ? 'Disponible' : 'Emprunté'}
</span>
{/* TODO : bouton "Détails" (btn btn-sm btn-primary) qui mène à
/livres/<id> */}
<Link href={`/livres/${livre.id}`} className="btn btn-sm btn-primary">
Détails
</Link>
</div>
</div>
</div>
);
}