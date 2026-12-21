"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

type Guild = { id: string; name: string; icon: string | null; botInstalled: boolean };

export default function Servers() {
  const [guilds,setGuilds] = useState<Guild[]>([]);
  const [loading,setLoading] = useState(true);
  const [error,setError] = useState("");
  useEffect(() => { fetch("/api/guilds").then(async r => { if(r.status===401){location.href="/login";return;} const d=await r.json(); if(!r.ok) throw new Error(d.error); setGuilds(d); }).catch(e=>setError(e.message)).finally(()=>setLoading(false)); },[]);
  return <main className="page-wrap wrap"><div className="topline"><Link href="/" className="brand"><span className="brand-mark">✦</span> GALAXY <b>PRO</b></Link><form action="/api/auth/logout" method="post"><button className="btn btn-ghost">Cerrar sesión</button></form></div>
    <div className="page-head"><div className="eyebrow">CENTRO DE CONTROL</div><h1>Elige tu servidor.</h1><p>Selecciona un servidor que administras para abrir su configuración.</p></div>
    {loading && <div className="panel">Cargando tus servidores de Discord…</div>}
    {error && <div className="notice error">{error}<p style={{margin:"8px 0 0"}}>Comprueba que BOT_API_URL y DASHBOARD_API_TOKEN estén configurados y que el bot esté en línea.</p></div>}
    {!loading && !error && guilds.length===0 && <div className="panel"><h3>No encontramos servidores administrables.</h3><p className="muted">Inicia sesión con una cuenta que tenga permisos de Administrador o Gestionar servidor.</p></div>}
    <div className="grid-two">{guilds.map(g=><article className="panel server-card" key={g.id}><div className="server-icon">{g.icon?<img alt="" src={`https://cdn.discordapp.com/icons/${g.id}/${g.icon}.png?size=96`} width="48" height="48" style={{borderRadius:14}}/>:g.name.slice(0,1).toUpperCase()}</div><div><h3>{g.name}</h3><p>{g.botInstalled?"Galaxy Pro está conectado":"El bot todavía no está añadido"}</p></div>{g.botInstalled?<Link className="btn btn-primary" href={`/servers/${g.id}`}>Administrar →</Link>:<a className="btn btn-ghost" href={`https://discord.com/oauth2/authorize?client_id=${process.env.NEXT_PUBLIC_BOT_CLIENT_ID || ""}&scope=bot%20applications.commands&permissions=0&guild_id=${g.id}&disable_guild_select=true`}>Añadir bot ↗</a>}</article>)}</div>
  </main>;
}