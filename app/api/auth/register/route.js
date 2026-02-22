import { NextResponse } from "next/server";

export async function POST(request) {
  const body = await request.json();
  const { name, email } = body;

  return NextResponse.json({
    ok: true,
    message: `Compte créé: ${name || "Coach"} (${email}).`
  });
}
