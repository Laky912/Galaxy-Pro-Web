import { NextRequest, NextResponse } from "next/server";
import { saveSession, unseal } from "@/lib/session";

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const saved = request.cookies.get("galaxy_oauth_state")?.value;
  const expected = saved ? unseal<{ state: string }>(saved)?.state : null;
  if (!code || !state || !expected || state !== expected) return NextResponse.redirect(new URL("/login?error=oauth_state", request.url));

  const clientId = process.env.DISCORD_CLIENT_ID;
  const clientSecret = process.env.DISCORD_CLIENT_SECRET;
  const redirectUri = process.env.DISCORD_REDIRECT_URI;
  if (!clientId || !clientSecret || !redirectUri) return NextResponse.redirect(new URL("/login?error=oauth_config", request.url));

  const tokenResponse = await fetch("https://discord.com/api/v10/oauth2/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: clientId, client_secret: clientSecret, grant_type: "authorization_code",
      code, redirect_uri: redirectUri
    }),
    cache: "no-store"
  });
  if (!tokenResponse.ok) return NextResponse.redirect(new URL("/login?error=oauth_token", request.url));
  const token = await tokenResponse.json();
  const userResponse = await fetch("https://discord.com/api/v10/users/@me", {
    headers: { Authorization: `Bearer ${token.access_token}` }, cache: "no-store"
  });
  if (!userResponse.ok) return NextResponse.redirect(new URL("/login?error=oauth_user", request.url));
  const user = await userResponse.json();
  await saveSession({
    id: user.id, username: user.username, global_name: user.global_name, avatar: user.avatar,
    access_token: token.access_token, refresh_token: token.refresh_token,
    expires_at: Math.floor(Date.now() / 1000) + Number(token.expires_in || 604800)
  });
  const response = NextResponse.redirect(new URL("/servers", request.url));
  response.cookies.set("galaxy_oauth_state", "", { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 0 });
  return response;
}