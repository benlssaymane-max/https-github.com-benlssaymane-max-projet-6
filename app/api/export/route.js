import { NextResponse } from "next/server";
import { clients, chartData } from "@/lib/data";

export async function GET() {
  const lastData = chartData[chartData.length - 1];
  const headers = ["id", "nom", "objectif", "programme", "progression", "poids_kg", "reps", "progres_global"];
  const rows = clients.map((client) => [
    client.id,
    client.name,
    client.goal,
    client.plan,
    `${client.progress}%`,
    lastData.poids,
    lastData.reps,
    `${lastData.progres}%`
  ]);

  const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": "attachment; filename=clients_performances.csv"
    }
  });
}
