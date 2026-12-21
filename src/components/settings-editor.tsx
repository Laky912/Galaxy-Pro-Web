"use client";
import { useState } from "react";

export default function SettingsEditor({guildId,initialSettings}:{guildId:string;initialSettings:unknown}) {
  const [value,setValue]=useState(JSON.stringify(initialSettings??{},null,2));
  const [status,setStatus]=useState("");
  const [saving,setSaving]=useState(false);
  async function save(){
    let parsed:unknown;
    try{parsed=JSON.parse(value);if(!parsed||Array.isArray(parsed)||typeof parsed!=="object")throw new Error();}catch{setStatus("El contenido debe ser un objeto JSON válido.");return;}
    setSaving(true);setStatus("");
    try{const response=await fetch(`/api/guilds/${guildId}/settings`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(parsed)});
      const data=await response.json();if(!response.ok)throw new Error(data.error||"No se pudieron guardar los cambios.");
      setStatus("Ajustes enviados correctamente al bot.");}
    catch(e){setStatus(e instanceof Error?e.message:"Error al guardar.");}
    finally{setSaving(false);}
  }
  return <section className="panel" style={{marginTop:22}}><div className="eyebrow">CONFIGURACIÓN AVANZADA</div><h2 style={{font:"600 24px 'Space Grotesk'",margin:"10px 0"}}>Ajustes del servidor</h2><p className="muted" style={{fontSize:12,lineHeight:1.7}}>Aquí puedes revisar y editar el objeto de configuración que expone la API del bot. Los cambios se envían al servidor mediante una conexión privada.</p>
    <label className="form-label" htmlFor="settings-json">Configuración JSON</label><textarea id="settings-json" className="text-field" spellCheck={false} value={value} onChange={e=>setValue(e.target.value)}/>
    {status&&<div className={`notice ${status.includes("correctamente")?"success":"error"}`} style={{marginTop:13}}>{status}</div>}
    <button className="btn btn-primary" style={{marginTop:16}} disabled={saving} onClick={save}>{saving?"Guardando…":"Guardar cambios"}</button>
  </section>;
}