import Link from "next/link";

export default function Premium(){return <main className="page-wrap wrap"><div className="topline"><Link href="/" className="brand"><span className="brand-mark">✦</span> GALAXY <b>PRO</b></Link><Link className="back" href="/">← Inicio</Link></div>
  <div className="page-head" style={{textAlign:"center"}}><div className="eyebrow">GALAXY PRO PREMIUM</div><h1>Una capa extra de protección.</h1><p>Seguridad avanzada para comunidades que necesitan controles más estrictos.</p></div>
  <div className="panel" style={{maxWidth:650,margin:"0 auto",borderColor:"#9b82ff55",background:"radial-gradient(ellipse at 90% 0%,#8b72ff20,transparent 55%),#111725"}}>
    <div className="eyebrow">PLAN MENSUAL</div><div className="premium-price">$1 <small>USD / mes</small></div><p className="muted" style={{fontSize:13}}>Protección avanzada para tu servidor de Discord.</p>
    <ul className="premium-list"><li>Anti-Raid avanzado y detección de entradas masivas.</li><li>Anti-Links con lista de dominios permitidos.</li><li>Detección avanzada de spam y menciones masivas.</li><li>Detección de cuentas sospechosas y actividad automatizada.</li><li>Registros de seguridad y acciones automáticas.</li><li>Configuración avanzada de límites, excepciones y respuestas.</li></ul>
    <div className="notice" style={{marginTop:24}}>La suscripción y el cobro todavía no están habilitados. Esta página presenta las ventajas del plan; no se realizará ningún cargo.</div>
    <Link className="btn btn-ghost" style={{marginTop:20}} href="/support">Consultar disponibilidad</Link>
  </div></main>}