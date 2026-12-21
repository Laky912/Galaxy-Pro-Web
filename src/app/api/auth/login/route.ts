import { NextResponse } from "next/server";
import { randomBytes } from "node:crypto";
import { seal } from "@/lib/session";

export async function GET(request: Request) {
  const clientId = process.env.DISCORD_CLIENT_ID;
  const redirectUri = process.env.DISCORD_REDIRECT_URI;
  if (!clientId || !redirectUri) return NextResponse.json({ error: "Discord OAuth no está configurado. Añade DISCORD_CLIENT_ID y DISCORD_REDIRECT_URI." }, { status: 503 });
  const state = randomBytes(24).toString("base64url");
  const url = new URL("https://discord.com/oauth2/authorize");
  url.searchParams.set("client_id", clientId);
  url.searchParams.set("response_type", "code");
  url.searchParams.set("redirect_uri", redirectUri);
  url.searchParams.set("scope", "identify guilds");
  url.searchParams.set("state", state);
  const response = NextResponse.redirect(url);
  response.cookies.set("galaxy_oauth_state", seal({ state }), {
    httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 600
  });
  return response;
}