import { NextResponse } from "next/server";

export function assertAdmin(request: Request) {
  const configuredPassword = process.env.ADMIN_PASSWORD;
  const suppliedPassword = request.headers.get("x-admin-password");

  if (!configuredPassword) {
    return NextResponse.json({ error: "Falta configurar ADMIN_PASSWORD." }, { status: 500 });
  }

  if (suppliedPassword !== configuredPassword) {
    return NextResponse.json({ error: "Contraseña incorrecta." }, { status: 401 });
  }

  return null;
}
