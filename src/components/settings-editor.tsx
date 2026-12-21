"use client";
import { useState } from "react";

type Settings = Record<string, any>;
const textFields: [string,string,string][] = [
  ["welcome_channel_id","Canal de bienvenida","ID del canal de Discord"],
  ["welcome_text","Mensaje de bienvenida","Admite el texto que interpreta el bot"],
  ["goodbye_channel_id","Canal de despedida","ID del canal de Discord"],
  ["goodbye_text","Mensaje de despedida","Mensaje enviado cuando alguien sale"],
  ["boost_channel_id","Canal de boosts","ID del canal de Discord"],
  ["boost_text","Mensaje de boost","Mensaje para nuevos boosts"],
  ["logs_channel_id","Canal de registros","ID del canal de Discord"],
  ["suggestions_channel_id","Canal de sugerencias","ID del canal de Discord"],
  ["automod_channel_id","Canal de AutoMod","ID del canal de avisos"],
  ["autorole_id","Rol automático","ID del rol asignado al entrar"],
  ["staff_role_id","Rol del equipo","ID del rol del staff"],
  ["embed_color","Color de embeds","Color hexadecimal, por ejemplo #8B5CF6"]
];
const switches: [string,string][] = [
  ["automod_enabled","Activar AutoMod"],["automod_words","Filtrar palabras"],["automod_invites","Bloquear invitaciones"],["automod_links","Bloquear enlaces"],
  ["invites_enabled","Seguimiento de invitaciones"],["levels_enabled","Sistema de niveles"],["economy_enabled","Economía"],["games_enabled","Minijuegos"],["ticket_ping_staff","Mencionar al equipo en tickets"]
];

export default function SettingsEditor({guildId,initialSettings}:{guildId:string;initialSettings:unknown}) {
  const [settings,setSettings]=useState<Settings>((initialSettings && typeof initialSettings==="object" ? initialSettings : {}) as Settings);
  const [advanced,setAdvanced]=useState(JSON.stringify(initialSettings??{},null,2));
  const [mode,setMode]=useState<"visual"|"json">("visual");
  const [status,setStatus]=useState("");
  const [saving,setSaving]=useState(false);
  function set(key:string,value:unknown){setSettings((old)=>({...old,[key]:value}));}
  async function save(){
    let payload:Settings=settings;
    if(mode==="json"){
      try{payload=JSON.parse(advanced);if(!payload||Array.isArray(payload)||typeof payload!=="object")throw new Error();}
      catch{setStatus("El contenido debe ser un objeto JSON válido.");return;}
    }
    if(Object.keys(payload).length>40){setStatus("La API admite hasta 40 ajustes por guardado.");return;}
    setSaving(true);setStatus("");
    try{const response=await fetch(`/api/guilds/${guildId}/settings`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
      const data=await response.json();if(!response.ok)throw new Error(data.error||"No se pudieron guardar los cambios.");
      setSettings(payload);setAdvanced(JSON.stringify(payload,null,2));setMode("visual");setStatus("Ajustes enviados correctamente al bot.");}
    catch(e){setStatus(e instanceof Error?e.message:"Error al guardar.");}
    finally{setSaving(false);}
  }
  return <section className="panel" style={{marginTop:22}}>
    <div className="topline" style={{marginBottom:10}}><div><div className="eyebrow">PERSONALIZACIÓN DEL SERVIDOR</div><h2 style={{font:"600 24px 'Space Grotesk'",margin:"10px 0"}}>Ajustes de Galaxy Pro</h2></div>
      <div style={{display:"flex",gap:7}}><button className={`btn ${mode==="visual"?"btn-primary":"btn-ghost"}`} onClick={()=>setMode("visual")}>Visual</button><button className={`btn ${mode==="json"?"btn-primary":"btn-ghost"}`} onClick={()=>{setAdvanced(JSON.stringify(settings,null,2));setMode("json");}}>Avanzado</button></div>
    </div>
    <p className="muted" style={{fontSize:12,lineHeight:1.7}}>Personaliza los canales, mensajes, roles y módulos. Para canales y roles, activa el modo desarrollador de Discord y copia sus IDs.</p>
    {mode==="visual"?<>
      <h3 style={{font:"600 15px 'Space Grotesk'",marginTop:25}}>Mensajes y canales</h3>
      <div className="grid-two">{textFields.map(([key,label,hint])=><div key={key}><label className="form-label" htmlFor={key}>{label}</label><input id={key} className="field" value={String(settings[key]??"")} placeholder={hint} onChange={e=>set(key,e.target.value)}/></div>)}</div>
      <h3 style={{font:"600 15px 'Space Grotesk'",marginTop:28}}>Módulos</h3>
      <div className="grid-two">{switches.map(([key,label])=><label key={key} className="panel" style={{padding:14,display:"flex",alignItems:"center",gap:12,fontSize:12}}><input type="checkbox" checked={Boolean(settings[key])} onChange={e=>set(key,e.target.checked)}/>{label}</label>)}</div>
      <div className="notice" style={{marginTop:18}}>Los controles disponibles corresponden a los ajustes que la API actual de Galaxy Pro acepta. Las opciones avanzadas se pueden editar en la pestaña correspondiente.</div>
    </>:<><label className="form-label" htmlFor="settings-json">Configuración JSON</label><textarea id="settings-json" className="text-field" spellCheck={false} value={advanced} onChange={e=>setAdvanced(e.target.value)}/></>}
    {status&&<div className={`notice ${status.includes("correctamente")?"success":"error"}`} style={{marginTop:13}}>{status}</div>}
    <button className="btn btn-primary" style={{marginTop:18}} disabled={saving} onClick={save}>{saving?"Guardando…":"Guardar cambios"}</button>
  </section>;
}