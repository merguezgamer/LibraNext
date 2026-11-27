"use client";
import { useState } from "react";
import LivreCard from "@/components/LivreCard";
// Props : livres (tableau de livres)
export default function LivreList({ livres }) {
const [recherche, setRecherche] = useState("");
const [categorie, setCategorie] = useState("Toutes");
const [dispoSeulement, setDispoSeulement] = useState(false);
const categories = ["Toutes", ...new Set(livres.map((livre) => livre.categorie))];

const termeRecherche = recherche.trim().toLocaleLowerCase();
const livresAffiches = livres.filter((livre) => {
const correspondRecherche =
!termeRecherche ||
livre.titre.toLocaleLowerCase().includes(termeRecherche) ||
livre.auteur.toLocaleLowerCase().includes(termeRecherche);
const correspondCategorie = categorie === "Toutes" || livre.categorie === categorie;
const correspondDisponibilite = !dispoSeulement || livre.disponible;

return correspondRecherche && correspondCategorie && correspondDisponibilite;
});

return (
<div>
<div className="row g-3 mb-4">
<div className="col-md-6">
<input
type="search"
className="form-control"
placeholder="Rechercher un titre ou un auteur"
aria-label="Rechercher un titre ou un auteur"
value={recherche}
onChange={(event) => setRecherche(event.target.value)}
/>
</div>
<div className="col-md-4">
<select
className="form-select"
aria-label="Filtrer par catégorie"
value={categorie}
onChange={(event) => setCategorie(event.target.value)}
>
{categories.map((option) => (
<option key={option} value={option}>{option}</option>
))}
</select>
</div>
<div className="col-md-2 d-flex align-items-center">
<div className="form-check">
<input
id="disponibles-seulement"
className="form-check-input"
type="checkbox"
checked={dispoSeulement}
onChange={(event) => setDispoSeulement(event.target.checked)}
/>
<label className="form-check-label" htmlFor="disponibles-seulement">
Disponibles
</label>
</div>
</div>
</div>
<p className="mb-0">{livresAffiches.length} livre{livresAffiches.length !== 1 ? "s" : ""}</p>
{livresAffiches.length === 0 ? (
<div className="alert alert-info" role="status">
Aucun livre ne correspond à ces filtres.
</div>
) : (
<div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">
{livresAffiches.map((livre) => (
<LivreCard key={livre.id} livre={livre} />
))}
</div>
)}

</div>
);
}