export default function NotFound() {
    return (
        <main className="container py-4">
            <h1 className="mb-4">Livre non trouvé</h1>
            <p>Le livre que vous recherchez n'existe pas.</p>
            <p>
                <a href="/livres" className="btn btn-primary">Retour au catalogue</a>
            </p>
        </main>
    );
}