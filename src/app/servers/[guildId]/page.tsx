import Link from "next/link";
import { notFound } from "next/navigation";
import { getSession } from "@/lib/session";
import { getGuildSettings } from "@/lib/bot-api";
import { discordFetch, canManageGuild, type DiscordGuild } from "@/lib/discord";
import { getBotGuilds } from "@/lib/bot-api";
import SettingsEditor from "@/components/settings-editor";

export const dynamic = "force-dynamic";

export default async function GuildDashboard({ params }: { params: Promise<{guildId:string}> }) {
  const {guildId}=await params;
  const session=await getSession();
  if(!session) return <div className="page-wrap wrap"><Link href="/login">Inicia sesión con Discord</Link></div>;
  try {
    const [discordResponse, botGuilds, settings]=await Promise.all([
      discordFetch("/users/@me/guilds",session.access_token),getBotGuilds(),getGuildSettings(guildId)
    ]);
    const guilds=await discordResponse.json() as DiscordGuild[];
    const guild=guilds.find(g=>g.id===guildId);
    const installed=botGuilds.some((g:any)=>String(g.id??g.guild_id??"")===guildId);
    if(!guild||!canManageGuild(guild)||!installed) notFound();
    return <main className="page-wrap wrap"><div className="topline"><Link href="/" className="brand"><span className="brand-mark">✦</span> GALAXY <b>PRO</b></Link><Link className="back" href="/servers">← Todos los servidores</Link></div>
      <div className="page-head"><div className="eyebrow">DASHBOARD / SERVIDOR</div><h1>{guild.name}</h1><p>Administra los módulos y preferencias de Galaxy Pro.</p></div>
      <div className="module-grid" style={{marginBottom:22}}>{[["⛨","Moderación","Acciones y reglas"],["⌁","AutoMod","Filtros y protección"],["✦","Bienvenida","Mensajes y despedidas"],["▤","Logs","Registro de actividad"],["♙","Autoroles","Roles automáticos"],["◇","Comunidad","Sugerencias y encuestas"],["◷","Niveles","Experiencia y ranking"],["▣","Tickets","Soporte y atención"],["♧","Sorteos","Eventos y premios"]].map(([icon,name,desc])=><div className="module-card" key={name}><div style={{color:"#ad9bff",fontSize:22,marginBottom:13}}>{icon}</div><h3>{name}</h3><p>{desc}</p></div>)}</div>
      <SettingsEditor guildId={guildId} initialSettings={settings}/>
    </main>;
  } catch {
    notFound();
  }
}