import Link from "next/link";
import { botInviteUrl } from "@/lib/discord";

export default function Home() {
  return (
    <main>
      <nav className="nav wrap">
        <Link href="/" className="brand"><span className="brand-mark">✦</span> GALAXY <b>PRO</b></Link>
        <div className="nav-links"><Link href="/commands">Funciones</Link><Link href="/premium">Premium</Link><Link href="/docs">Documentación</Link></div>
        <div className="nav-actions"><Link className="btn btn-ghost" href="/login">Iniciar sesión</Link><a className="btn btn-primary" href={botInviteUrl()}>Invitar bot <span>↗</span></a></div>
      </nav>
      <section className="hero wrap">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse" /> BOT DE DISCORD · SEGURIDAD Y CONTROL</div>
          <h1>Tu comunidad.<br /><span>Tu universo.</span></h1>
          <p className="hero-text">Una forma más clara de administrar tu servidor. Configura tus herramientas, automatiza tareas y mantén tu comunidad protegida desde un solo panel.</p>
          <div className="hero-buttons"><a className="btn btn-primary btn-large" href={botInviteUrl()}>Añadir a Discord <span>↗</span></a><Link className="btn btn-ghost btn-large" href="/login">Abrir dashboard <span>→</span></Link></div>
          <div className="hero-note"><span className="avatar-stack"><i>G</i><i>✦</i><i>+</i></span> Configuración sencilla · Control desde cualquier lugar</div>
        </div>
        <div className="hero-visual">
          <div className="orb orb-one" /><div className="orb orb-two" />
          <div className="preview-card">
            <div className="preview-top"><span className="window-dots">● ● ●</span><span>GALAXY CONTROL</span><span className="live"><i /> ONLINE</span></div>
            <div className="preview-main"><div className="preview-icon">✦</div><div><small>VISTA GENERAL</small><h3>Tu servidor, en orden.</h3><p>Todo lo importante en un mismo sitio.</p></div></div>
            <div className="preview-stats"><div><small>PROTECCIÓN</small><b>Activa</b><span className="green-dot" /></div><div><small>MÓDULOS</small><b>Configurables</b></div></div>
            <div className="preview-bars"><span style={{width:"86%"}} /><span style={{width:"63%"}} /><span style={{width:"74%"}} /></div>
            <div className="preview-footer"><span>✦ Galaxy Pro</span><span>Panel de control</span></div>
          </div>
          <div className="floating-tag tag-top">⌁ Seguridad avanzada</div><div className="floating-tag tag-bottom">✦ Hecho para comunidades</div>
        </div>
      </section>
      <section className="trust-strip"><div className="wrap trust-inner"><span>UNA PLATAFORMA</span><b>MODERACIÓN</b><b>AUTOMATIZACIÓN</b><b>SEGURIDAD</b><b>PERSONALIZACIÓN</b></div></section>
      <section className="section wrap"><div className="section-heading"><div className="eyebrow">TODO EN UN SOLO PANEL</div><h2>Menos trabajo manual.<br /><span>Más comunidad.</span></h2><p>Herramientas para gestionar tu servidor sin perderte entre comandos y configuraciones.</p></div>
        <div className="feature-grid"><article className="feature-card"><div className="feature-icon">⌘</div><h3>Moderación</h3><p>Administra acciones y reglas de convivencia desde un panel centralizado.</p></article><article className="feature-card"><div className="feature-icon">◈</div><h3>Automatización</h3><p>Configura bienvenida, despedidas, autoroles, logs y herramientas de comunidad.</p></article><article className="feature-card"><div className="feature-icon">⛨</div><h3>Protección</h3><p>Activa controles para reducir spam, enlaces no deseados y comportamientos abusivos.</p></article></div>
      </section>
      <section className="cta wrap"><div><div className="eyebrow">EMPIEZA EN UNOS MINUTOS</div><h2>Tu servidor merece<br />un mejor centro de control.</h2></div><a className="btn btn-primary btn-large" href={botInviteUrl()}>Invitar Galaxy Pro ↗</a></section>
      <footer className="footer wrap"><Link href="/" className="brand"><span className="brand-mark">✦</span> GALAXY <b>PRO</b></Link><span>© {new Date().getFullYear()} Galaxy Pro. Hecho para comunidades.</span><div><Link href="/support">Soporte</Link><Link href="/premium">Premium</Link></div></footer>
    </main>
  );
}