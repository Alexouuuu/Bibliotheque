import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container py-5">
      <div className="p-5 bg-white rounded-3 shadow-sm text-center">
        <h1 className="mb-3">Livre introuvable</h1>
        <p className="text-body-secondary">
          Le livre que vous cherchez n'existe pas ou a été retiré du catalogue.
        </p>
        <Link href="/livres" className="btn btn-primary">
          Retour au catalogue
        </Link>
      </div>
    </main>
  );
}