import { NextResponse } from "next/server";

import { setSessionCookie } from "@/lib/auth";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const password = body?.password;

  if (!process.env.APP_PASSWORD) {
    return NextResponse.json(
      { error: "APP_PASSWORD não está configurada no ambiente." },
      { status: 500 }
    );
  }

  if (!password || password !== process.env.APP_PASSWORD) {
    return NextResponse.json({ error: "Senha inválida." }, { status: 401 });
  }

  await setSessionCookie();

  return NextResponse.json({ success: true });
}
