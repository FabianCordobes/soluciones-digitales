const experience = [
  "Full Medios",
  "TAMMS",
  "MILPOS",
  "Strong Fitness",
  "Brush Fest",
  "Movia",
  "Escuela de Música de Zárate",
  "Canal 13",
  "ISCmga",
  "EdClub",
  "BuildVision",
  "OMN",
  "Social Wave",
  "FlowOps",
];

const services = [
  {
    number: "01",
    title: "Estrategia & comunicación",
    description:
      "Damos dirección a las ideas: identidad, mensajes, contenido y experiencias de marca con objetivos claros.",
    tags: ["Estrategia", "Branding", "Contenido", "Comunicación"],
  },
  {
    number: "02",
    title: "Presencia & desarrollo digital",
    description:
      "Diseñamos y desarrollamos sitios, plataformas y experiencias digitales pensadas para personas y negocios.",
    tags: ["Websites", "UX/UI", "Aplicaciones", "E-commerce"],
  },
  {
    number: "03",
    title: "Sistemas & gestión",
    description:
      "Conectamos información y operaciones con herramientas digitales que ordenan el trabajo y facilitan decisiones.",
    tags: ["Sistemas", "Integraciones", "Paneles", "APIs"],
  },
  {
    number: "04",
    title: "Automatización inteligente",
    description:
      "Identificamos tareas repetitivas y diseñamos flujos para ahorrar tiempo, reducir fricción y ganar consistencia.",
    tags: ["Automatizaciones", "IA aplicada", "Workflows", "Procesos"],
  },
];

const faqs = [
  {
    q: "¿Trabajan con empresas pequeñas o emprendimientos?",
    a: "Sí. Adaptamos el alcance a la etapa y a las necesidades de cada proyecto. Podemos empezar por una mejora puntual y construir sobre una base preparada para crecer.",
  },
  {
    q: "¿Puedo contratar estrategia y desarrollo por separado?",
    a: "Sí. Cada área puede abordarse de forma independiente o integrarse en una solución completa. Primero entendemos el objetivo y después proponemos el alcance adecuado.",
  },
  {
    q: "¿Cómo es el proceso de trabajo?",
    a: "Comenzamos con una conversación de diagnóstico, definimos prioridades y alcance, presentamos una propuesta y avanzamos por etapas con revisiones y entregas claras.",
  },
  {
    q: "¿Trabajan de forma remota?",
    a: "Sí. Podemos trabajar de manera remota con equipos y organizaciones de Argentina y de otros países. La dinámica se define según el proyecto.",
  },
  {
    q: "¿Realizan mantenimiento y acompañamiento?",
    a: "Podemos contemplar soporte, evolución y mejoras como parte del alcance acordado. La modalidad se define según las necesidades de cada solución.",
  },
];

function Arrow() {
  return <span aria-hidden="true" className="arrow">↗</span>;
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#inicio" aria-label="Estudio digital, inicio">
          <span className="brand-symbol"><i /><i /><i /></span>
          <span>ESTUDIO<span className="wordmark-light"> / DIGITAL</span></span>
        </a>
        <nav className="desktop-nav" aria-label="Navegación principal">
          <a href="#servicios">Servicios</a>
          <a href="#metodo">Método</a>
          <a href="#experiencia">Experiencia</a>
          <a href="#faq">FAQ</a>
        </nav>
        <a className="header-cta" href="mailto:fabianarielcordobes@gmail.com?subject=Consulta%20por%20proyecto">
          Hablemos <Arrow />
        </a>
      </header>

      <section className="hero section-shell" id="inicio">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> ESTRATEGIA · COMUNICACIÓN · TECNOLOGÍA</div>
          <h1>Ideas que conectan.<br /><em>Soluciones que</em><br />hacen avanzar.</h1>
          <p className="hero-lead">
            Integramos pensamiento estratégico, comunicación y desarrollo tecnológico para crear experiencias, sistemas y procesos digitales con sentido.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="mailto:fabianarielcordobes@gmail.com?subject=Quiero%20conversar%20sobre%20un%20proyecto">Conversemos <Arrow /></a>
            <a className="text-link" href="#servicios">Explorar capacidades <span>↓</span></a>
          </div>
          <div className="hero-note"><span className="note-line" /> Un equipo multidisciplinario. Una visión integrada.</div>
        </div>

        <div className="visual-stage" aria-label="Composición abstracta tridimensional">
          <div className="stage-grid" />
          <div className="orbital orbital-one" />
          <div className="orbital orbital-two" />
          <div className="orbital orbital-three" />
          <div className="core">
            <div className="core-shine" />
            <div className="core-ring" />
          </div>
          <div className="float-card float-card-top"><span className="mini-icon">✳</span><span><b>Visión integral</b><small>De la idea al impacto</small></span></div>
          <div className="float-card float-card-bottom"><span className="signal"><i /><i /><i /></span><span><b>Conexiones inteligentes</b><small>Personas · procesos · tecnología</small></span></div>
          <div className="stage-caption">FIG. 01 — CONVERGENCIA</div>
        </div>
        <div className="hero-index"><span>01</span><span className="index-rule" /><span>04</span></div>
      </section>

      <section className="trust-band" id="experiencia">
        <div className="trust-intro"><span>EXPERIENCIA EN DISTINTOS</span><b>PROYECTOS Y ENTORNOS</b></div>
        <div className="ticker-window" aria-label="Experiencia previa del equipo">
          <div className="ticker-track">
            {[0, 1].map((copy) => (
              <div className="ticker-group" key={copy} aria-hidden={copy === 1}>
                {experience.map((name) => <span className="ticker-name" key={name}>{name}<i>✳</i></span>)}
              </div>
            ))}
          </div>
        </div>
        <p className="trust-disclaimer">Referencias de experiencia previa de integrantes del equipo; no representan una cartera de clientes de esta nueva iniciativa.</p>
      </section>

      <section className="intro-section section-shell">
        <div className="section-kicker">01 / LO QUE NOS MUEVE</div>
        <div className="intro-content">
          <h2>No pensamos en piezas aisladas. <em>Pensamos en todo lo que las conecta.</em></h2>
          <div className="intro-aside">
            <p>Una marca necesita comunicar. Un negocio necesita operar. Una plataforma necesita resolver. Diseñamos cada parte entendiendo cómo convive con las demás.</p>
            <a className="text-link" href="#metodo">Conocer nuestro enfoque <span>↓</span></a>
          </div>
        </div>
        <div className="principles">
          <div><span>01</span><b>Entender</b><p>Escuchamos antes de proponer.</p></div>
          <div><span>02</span><b>Conectar</b><p>Unimos disciplinas y oportunidades.</p></div>
          <div><span>03</span><b>Construir</b><p>Convertimos ideas en soluciones reales.</p></div>
          <div><span>04</span><b>Evolucionar</b><p>Medimos, aprendemos y mejoramos.</p></div>
        </div>
      </section>

      <section className="services-section" id="servicios">
        <div className="section-shell">
          <div className="section-heading">
            <div><div className="section-kicker">02 / QUÉ HACEMOS</div><h2>Capacidades que<br /><em>trabajan en conjunto.</em></h2></div>
            <p>Desde el primer concepto hasta la implementación, combinamos estrategia, creatividad y tecnología según lo que cada proyecto necesita.</p>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.number}>
                <div className="service-top"><span>{service.number}</span><span className="service-cross">↗</span></div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className="tag-list">{service.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="method-section section-shell" id="metodo">
        <div className="section-kicker">03 / CÓMO LO HACEMOS</div>
        <div className="method-layout">
          <div><h2>Proceso claro.<br /><em>Avance real.</em></h2><p className="method-lead">Cada proyecto tiene su particularidad. Nuestro método aporta claridad sin limitar las posibilidades.</p></div>
          <div className="steps">
            <div className="step"><span>01</span><div><h3>Exploración</h3><p>Conversamos, escuchamos y entendemos el contexto, los objetivos y las oportunidades.</p></div><b>↘</b></div>
            <div className="step"><span>02</span><div><h3>Dirección</h3><p>Priorizamos, definimos alcance y trazamos una hoja de ruta compartida.</p></div><b>↘</b></div>
            <div className="step"><span>03</span><div><h3>Desarrollo</h3><p>Diseñamos, producimos e implementamos con comunicación y validaciones por etapas.</p></div><b>↘</b></div>
            <div className="step"><span>04</span><div><h3>Continuidad</h3><p>Revisamos resultados y definimos próximos pasos para seguir evolucionando.</p></div><b>↗</b></div>
          </div>
        </div>
      </section>

      <section className="statement-section">
        <div className="statement-glow" />
        <div className="section-shell statement-inner">
          <div className="section-kicker">UNA FORMA DISTINTA DE TRABAJAR</div>
          <p>La tecnología potencia.<br /><em>La estrategia orienta.</em><br />La comunicación conecta.</p>
          <span>Y todo funciona mejor cuando forma parte de la misma visión.</span>
        </div>
      </section>

      <section className="faq-section section-shell" id="faq">
        <div className="section-heading faq-heading">
          <div><div className="section-kicker">04 / PREGUNTAS FRECUENTES</div><h2>Lo que querés<br /><em>saber antes de empezar.</em></h2></div>
          <p>Si tu consulta no está acá, escribinos. Nos interesa conocer qué estás pensando.</p>
        </div>
        <div className="faq-list">
          {faqs.map((item, index) => (
            <details className="faq-item" key={item.q}>
              <summary><span className="faq-number">0{index + 1}</span><span>{item.q}</span><i>+</i></summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="contact-section section-shell" id="contacto">
        <div className="contact-orbit" />
        <div className="section-kicker">¿TENÉS UNA IDEA EN MENTE?</div>
        <h2>Hagamos que<br /><em>algo suceda.</em></h2>
        <p>Contanos qué querés crear, mejorar o transformar. El primer paso es una conversación.</p>
        <a className="button button-primary button-large" href="mailto:fabianarielcordobes@gmail.com?subject=Hablemos%20de%20un%20proyecto">Iniciar conversación <Arrow /></a>
        <span className="contact-email">fabianarielcordobes@gmail.com</span>
      </section>

      <footer className="site-footer">
        <a className="wordmark" href="#inicio"><span className="brand-symbol"><i /><i /><i /></span><span>ESTUDIO<span className="wordmark-light"> / DIGITAL</span></span></a>
        <span>ESTRATEGIA · COMUNICACIÓN · TECNOLOGÍA</span>
        <a href="mailto:fabianarielcordobes@gmail.com">Contacto <Arrow /></a>
        <small>© {new Date().getFullYear()} · Una iniciativa en construcción.</small>
      </footer>
    </main>
  );
}