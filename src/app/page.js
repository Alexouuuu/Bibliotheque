import Link from "next/link";

export default function Home() {
  return (
    <main className="container py-5">
      <div className="p-5 bg-white rounded-3 shadow-sm">
        <h1 className="display-5 fw-bold">Bienvenue sur LibraNext</h1>
        <p className="fs-5">
          Parcourez le catalogue de la bibliothèque, recherchez un livre et consultez sa disponibilité.
        </p>
        <Link href="/livres" className="btn btn-primary btn-lg">
          Voir le catalogue
        </Link>
      </div>
    </main>
  );
}