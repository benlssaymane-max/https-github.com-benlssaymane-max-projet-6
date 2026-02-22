import { NextResponse } from "next/server";

export async function POST(request) {
  const body = await request.json();
  const { email } = body;

  return NextResponse.json({
    ok: true,
    message: `Connexion réussie pour ${email}.`
  });
}
