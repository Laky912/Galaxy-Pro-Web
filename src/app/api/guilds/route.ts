import { NextResponse } from "next/server";
import { getSession } from "@/lib/session";
import { canManageGuild, discordFetch, type DiscordGuild } from "@/lib/discord";
import { getBotGuilds } from "@/lib/bot-api";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  try {
    const [discordResponse, botGuilds] = await Promise.all([
      discordFetch("/users/@me/guilds", session.access_token),
      getBotGuilds()
    ]);
    if (!discordResponse.ok) return NextResponse.json({ error: "No se pudieron consultar tus servidores de Discord." }, { status: 502 });
    const discordGuilds = await discordResponse.json() as DiscordGuild[];
    const botIds = new Set(botGuilds.map((g: any) => String(g.id ?? g.guild_id ?? "")));
    const manageable = discordGuilds.filter(canManageGuild);
    return NextResponse.json(manageable.map(g => ({
      id: g.id, name: g.name, icon: g.icon,
      botInstalled: botIds.has(g.id)
    })));
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Error consultando el bot." }, { status: 503 });
  }
}