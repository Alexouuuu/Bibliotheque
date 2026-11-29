"use client";

export default function ErrorPage({ error, reset }) {
  return (
    <main className="container py-4">
      <div className="alert alert-danger" role="alert">
        <h4 className="alert-heading">Une erreur est survenue</h4>
        <p>{error.message}</p>
        <button type="button" className="btn btn-outline-danger" onClick={() => reset()}>
          Réessayer
        </button>
      </div>
    </main>
  );
}