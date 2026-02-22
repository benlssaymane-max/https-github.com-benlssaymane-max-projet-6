import { NextResponse } from "next/server";

export async function POST(request) {
  const body = await request.json();
  const { provider, amount } = body;

  return NextResponse.json({
    ok: true,
    provider,
    message: `Session ${provider} simulée pour ${amount}€ créée.`
  });
}
