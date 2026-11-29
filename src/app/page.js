import Link from "next/link";

export default function Home() {
  return (
    <main className="container py-5">
      <div className="p-5 bg-white rounded-3">
        <h1 className="text-dark display-5 fw-bold">Bibliothèque LibraNext</h1>
        <p className="text-dark">Bienvenue dans la bibliothèque LibraNext</p>
        <Link className="btn btn-primary" href="/livres">Accéder au catalogue</Link>
      </div>
    </main>
  );
}
