import { NextResponse } from "next/server";
import livres from "@/data/livres.json";

export async function GET(request) {
    const { searchParams } = new URL(request.url);
    const categorie = searchParams.get("categorie");
    
    // Simule le temps de réponse d'une API distante (utile pour voir l'état de chargement à l'étape 3)
    await new Promise((resolve) => setTimeout(resolve, 800));

    // TODO : si une catégorie est demandée, ne garder que les livres de cette catégorie
    const resultat = livres;

    return NextResponse.json(resultat);
}
