"use client";

import { useState } from "react";
import LivreCard from "@/components/LivreCard";

// Props : livres (tableau de livres)
export default function LivreList({ livres }) {
  const [recherche, setRecherche] = useState("");
  const [categorie, setCategorie] = useState("Toutes");
  const [dispoSeulement, setDispoSeulement] = useState(false);

  // "Toutes" + les catégories présentes, sans doublons
  const categories = ["Toutes", ...new Set(livres.map((l) => l.categorie))];

  // Les trois filtres combinés
  const terme = recherche.trim().toLowerCase();
  const livresAffiches = livres.filter((livre) => {
    const okRecherche =
      livre.titre.toLowerCase().includes(terme) ||
      livre.auteur.toLowerCase().includes(terme);
    const okCategorie = categorie === "Toutes" || livre.categorie === categorie;
    const okDispo = !dispoSeulement || livre.disponible;
    return okRecherche && okCategorie && okDispo;
  });

  return (
    <>
      <div className="row g-3 mb-4">
        <div className="col-md-6">
          <input
            type="search"
            className="form-control"
            placeholder="Rechercher un titre ou un auteur..."
            aria-label="Rechercher"
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
          />
        </div>
        <div className="col-md-4">
          <select
            className="form-select"
            aria-label="Catégorie"
            value={categorie}
            onChange={(e) => setCategorie(e.target.value)}
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div className="col-md-2 d-flex align-items-center">
          <div className="form-check">
            <input
              type="checkbox"
              className="form-check-input"
              id="dispoSeulement"
              checked={dispoSeulement}
              onChange={(e) => setDispoSeulement(e.target.checked)}
            />
            <label className="form-check-label" htmlFor="dispoSeulement">
              Disponibles
            </label>
          </div>
        </div>
      </div>

      <p className="text-body-secondary">{livresAffiches.length} livre(s)</p>

      {livresAffiches.length === 0 ? (
        <div className="alert alert-info">Aucun livre ne correspond à votre recherche.</div>
      ) : (
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">
          {livresAffiches.map((livre) => (
            <LivreCard key={livre.id} livre={livre} />
          ))}
        </div>
      )}
    </>
  );
}