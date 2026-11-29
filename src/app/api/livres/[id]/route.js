import { NextResponse } from "next/server";
import livres from "@/data/livres.json";

export async function GET(_request, { params }) {
  const { id } = await params;

  const livre = livres.find((l) => l.id === Number(id));

  if (!livre) {
    return NextResponse.json({ message: "Livre introuvable" }, { status: 404 });
  }

  return NextResponse.json(livre);
}