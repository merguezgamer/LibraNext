'use client'
export default function Error({ reset }) {
    return (
        <div className="alert alert-danger" role="alert">
            Une erreur est survenue lors du chargement des livres.
            <button type="button" className="btn btn-link" onClick={reset}>
                Réessayer
            </button>
        </div>
    )
}