import Link from "next/link";

const errors: Record<string,string> = {
  oauth_state: "La sesión de acceso caducó o no coincide. Inténtalo de nuevo.",
  oauth_config: "Falta configurar Discord OAuth en las variables de entorno.",
  oauth_token: "Discord no pudo validar el acceso. Revisa el Client ID, Client Secret y Redirect URI.",
  oauth_user: "No se pudo obtener tu perfil de Discord."
};

export default async function Login({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return <main className="page-wrap wrap"><div className="topline"><Link href="/" className="brand"><span className="brand-mark">✦</span> GALAXY <b>PRO</b></Link><Link className="back" href="/">← Volver al inicio</Link></div>
    <div style={{maxWidth:460,margin:"90px auto 0"}} className="panel">
      <div className="feature-icon">✦</div><div className="eyebrow">GALAXY PRO DASHBOARD</div><h1 style={{fontSize:36,letterSpacing:-1,margin:"14px 0"}}>Bienvenido de vuelta.</h1>
      <p className="muted" style={{fontSize:13,lineHeight:1.7}}>Inicia sesión con Discord para ver tus servidores y administrar Galaxy Pro. Solo aparecerán servidores donde tengas permisos de administración.</p>
      {error && <div className="notice error" style={{margin:"20px 0"}}>{errors[error] || "No se pudo iniciar sesión. Inténtalo otra vez."}</div>}
      <a className="btn btn-primary" style={{width:"100%",marginTop:20}} href="/api/auth/login">Continuar con Discord <span>↗</span></a>
      <p className="muted" style={{fontSize:10,margin:"18px 0 0",textAlign:"center"}}>Al continuar, autorizas a Galaxy Pro a identificar tu cuenta y consultar tus servidores.</p>
    </div></main>;
}