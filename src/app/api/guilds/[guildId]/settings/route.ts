import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/session";
import { canManageGuild, discordFetch, type DiscordGuild } from "@/lib/discord";
import { getBotGuilds, getGuildSettings, patchGuildSettings } from "@/lib/bot-api";

export const dynamic = "force-dynamic";

async function authorize(guildId: string) {
  const session = await getSession();
  if (!session) return { error: NextResponse.json({ error: "unauthorized" }, { status: 401 }) };
  const [discordResponse, botGuilds] = await Promise.all([
    discordFetch("/users/@me/guilds", session.access_token),
    getBotGuilds()
  ]);
  if (!discordResponse.ok) return { error: NextResponse.json({ error: "No se pudo verificar tu cuenta de Discord." }, { status: 502 }) };
  const guilds = await discordResponse.json() as DiscordGuild[];
  const guild = guilds.find(g => g.id === guildId);
  if (!guild || !canManageGuild(guild)) return { error: NextResponse.json({ error: "No tienes permiso para administrar este servidor." }, { status: 403 }) };
  const botPresent = botGuilds.some((g: any) => String(g.id ?? g.guild_id ?? "") === guildId);
  if (!botPresent) return { error: NextResponse.json({ error: "Galaxy Pro no está añadido a este servidor." }, { status: 404 }) };
  return { session };
}

export async function GET(_request: NextRequest, context: { params: Promise<{ guildId: string }> }) {
  const { guildId } = await context.params;
  try {
    const auth = await authorize(guildId);
    if ("error" in auth) return auth.error;
    return NextResponse.json(await getGuildSettings(guildId));
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "No se pudieron cargar los ajustes." }, { status: 503 });
  }
}

export async function PATCH(request: NextRequest, context: { params: Promise<{ guildId: string }> }) {
  const { guildId } = await context.params;
  try {
    const auth = await authorize(guildId);
    if ("error" in auth) return auth.error;
    const body = await request.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) return NextResponse.json({ error: "El formato de ajustes no es válido." }, { status: 400 });
    const result = await patchGuildSettings(guildId, body);
    return NextResponse.json({ ok: true, result });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "No se pudieron guardar los ajustes." }, { status: 503 });
  }
}