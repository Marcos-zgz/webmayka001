import React from 'react';
import Head from 'next/head';
import Nav from "../components/nav";
import Image from "next/image";

export default function Home() {
  // Orden: primero lo que más demanda tiene (duelo) y lo que mejor se explica (coaching y empresas).
  // Las rutas (p) NO cambian, para no romper enlaces ni SEO.
  const servicios = [
    { t: "ACOMPAÑAMIENTO EN EL DUELO", d: "Un espacio seguro para atravesar una pérdida o un cambio profundo, de forma individual o en grupo.", p: "/duelo" },
    { t: "CONVERSACIONES CON MAYKA", d: "Sesiones de coaching personalizadas para clarificar objetivos y desbloquear tu potencial.", p: "/conversaciones" },
    { t: "CONSULTORÍA ORGANIZACIONAL", d: "Coaching organizacional y apoyo emocional para empresas y equipos.", p: "/consultoria" },
    { t: "MENSAJES DEL MÁS ALLÁ", d: "Una sesión de canalización para sentirte acompañado/a y encontrar consuelo y sentido.", p: "/mensajes" },
    { t: "CANALIZACIÓN A DISTANCIA", d: "Recibe un mensaje canalizado en audio o informe escrito (PDF), con calma y a tu ritmo.", p: "/canalizacion" },
    { t: "REGISTROS AKÁSHICOS", d: "Una lectura simbólica para explorar tu momento vital y encontrar claridad y propósito.", p: "/registros" },
    { t: "REGRESIONES", d: "Una exploración guiada de tu historia, a través de la relajación y la imaginación.", p: "/regresiones" },
    { t: "ANÁLISIS DE SUEÑOS", d: "Explora el lenguaje simbólico de tus sueños y lo que significan para ti.", p: "/suenos" }
  ];

  // TODO: confirmar que cada persona ha dado permiso para publicar su testimonio (y, si es posible, añadir fecha).
  const testimonios = [
    { n: "Vivian", t: "Una experiencia transformadora. Mayka tiene una sensibilidad única para captar lo que no se dice." },
    { n: "Lola", t: "Me ayudó a encontrar la paz en un momento de mucho ruido mental. Su estrategia es pura magia." },
    { n: "Ana María", t: "Increíble conexión. Los mensajes que recibí me dieron la fuerza que necesitaba para avanzar." },
    { n: "Sofia", t: "El análisis de sueños fue un antes y un después en mi vida. Ahora entiendo mucho mejor mis emociones." },
    { n: "Mari Carmen", t: "Una guía maravillosa. Gracias a sus sesiones he recuperado la ilusión por mis proyectos." },
    { n: "Jose Manuel", t: "Claridad y estrategia. Mayka sabe cómo aterrizar la intuición al mundo real de forma brillante." }
  ];

  // Formación y credenciales. La sección solo se muestra si hay elementos.
  // Rellenar con datos reales (nombre, entidad, año) y descomentar. Ejemplos:
  // { t: "Máster en Terapia Transpersonal", e: "Instituto AMI (Barcelona), con titulación de universidad estadounidense. Formación no reglada en España.", a: "[año]" },
  // { t: "Certificación en Coaching Organizacional", e: "[entidad]", a: "[año]" },
  // { t: "Primeros auxilios psicológicos", e: "[entidad]", a: "[año]" },
  // { t: "Acompañamiento en el duelo", e: "[entidad]", a: "[año]" },
  const formacion = [];

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": "https://www.maykamenacho.com/#mayka",
        "name": "Mayka Menacho",
        "jobTitle": "Acompañamiento Emocional, Coaching Personal y Desarrollo Espiritual",
        "url": "https://www.maykamenacho.com",
        "image": "https://www.maykamenacho.com/assets/mayka.jpg",
        "description": "Acompañamiento en procesos de transformación personal, acompañamiento en el duelo, coaching personal y organizacional, regresiones y lectura de registros akáshicos.",
        "sameAs": [
          "https://www.instagram.com/talk_to_mayka/",
          "https://tiktok.com/@conversacionesconmayka",
          "https://www.youtube.com/@maykamenacho"
        ]
      },
      {
        "@type": "ProfessionalService",
        "@id": "https://www.maykamenacho.com/#business",
        "name": "Mayka Menacho",
        "url": "https://www.maykamenacho.com",
        "logo": "https://www.maykamenacho.com/assets/logo_mayka.png",
        "image": "https://www.maykamenacho.com/assets/mayka.jpg",
        "email": "maykamenacholopez@gmail.com",
        "telephone": "+34644267361",
        "provider": { "@id": "https://www.maykamenacho.com/#mayka" },
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Servicios de Coaching y Acompañamiento",
          "itemListElement": servicios.map((s) => ({
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": s.t,
              "description": s.d,
              "url": `https://www.maykamenacho.com${s.p}`
            }
          }))
        }
      }
    ]
  };

  const botonAzul = { backgroundColor: '#BDE0FE', color: '#1A1A1A', padding: '8px 20px', borderRadius: '50px', textDecoration: 'none', fontSize: '0.75rem', fontWeight: '700', display: 'inline-block' };

  return (
    <div style={{ backgroundColor: '#F5E1D7', minHeight: '100vh', color: '#1A1A1A', margin: 0, padding: 0, fontFamily: 'sans-serif', scrollBehavior: 'smooth' }}>
      <Head>
        <title>Mayka Menacho | Coaching, Acompañamiento en el Duelo y Desarrollo Personal</title>
        <meta name="description" content="Acompañamiento emocional y espiritual con Mayka Menacho: acompañamiento en el duelo, coaching personal y organizacional, canalización, registros akáshicos, regresiones y análisis de sueños." />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://www.maykamenacho.com" />

        {/* Open Graph para redes sociales y vistas previas */}
        <meta property="og:title" content="Mayka Menacho | Coaching y Acompañamiento Personal" />
        <meta property="og:description" content="Libera tu esencia, comprende tu historia y diseña el futuro que mereces: Cree, Crea y Crece." />
        <meta property="og:url" content="https://www.maykamenacho.com" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://www.maykamenacho.com/assets/mayka.jpg" />

        {/* Marcado estructurado para motores de búsqueda y de IA */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </Head>

      <Nav />

      <main style={{ maxWidth: '1100px', margin: '0 auto', paddingTop: '140px', paddingLeft: '20px', paddingRight: '20px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '30px' }}>

          <div style={{ width: '100%', maxWidth: '280px' }}>
            <Image
              src="/assets/logo_mayka.png"
              alt="Logo Mayka Menacho"
              width={280}
              height={280}
              priority
              style={{ borderRadius: '50%' }}
            />
          </div>

          <div style={{ maxWidth: '750px' }}>
            <h1 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '15px', color: '#1A1A1A', letterSpacing: '1px' }}>
              Mayka Menacho
            </h1>
            {/* Lema: "sana tu historia" cambiado por "comprende tu historia" para evitar promesas de curación. Es opcional. */}
            <p style={{ fontSize: '1.3rem', lineHeight: '1.6', color: '#1A1A1A', fontStyle: 'italic', margin: 0 }}>
              "Libera tu esencia, comprende tu historia y diseña el futuro que mereces: Cree, Crea y Crece"
            </p>
          </div>

          <div style={{ width: '100%', maxWidth: '500px', marginTop: '10px' }}>
            <img
              src="/assets/mayka.jpg"
              alt="Mayka Menacho, terapeuta transpersonal y coach"
              style={{ width: '100%', borderRadius: '20px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}
            />
          </div>
        </div>
      </main>

      {/* SECCIÓN SERVICIOS */}
      <section id="servicios" style={{ maxWidth: '1100px', margin: '0 auto', padding: '90px 20px' }}>
        <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '50px', textAlign: 'center', letterSpacing: '2px' }}>SERVICIOS</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '30px' }}>
          {servicios.map((s, i) => (
            <div key={i} style={{ padding: '30px 20px', backgroundColor: '#FFFFFF', borderRadius: '8px', textAlign: 'center', boxShadow: '0 10px 20px rgba(0,0,0,0.05)', border: '2px solid #FFFFFF' }}>
              <h3 style={{ fontSize: '1rem', marginBottom: '15px', fontWeight: 'bold' }}>{s.t}</h3>
              <p style={{ fontSize: '0.9rem', lineHeight: '1.5', color: '#666', marginBottom: '25px' }}>{s.d}</p>
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <a href={s.p} style={botonAzul}>SABER MÁS</a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECCIÓN FORMACIÓN (solo se muestra cuando se rellena el array "formacion") */}
      {formacion.length > 0 && (
        <section id="formacion" style={{ maxWidth: '1100px', margin: '0 auto', padding: '40px 20px 90px' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '40px', textAlign: 'center', letterSpacing: '2px' }}>FORMACIÓN</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
            {formacion.map((f, i) => (
              <div key={i} style={{ padding: '24px 20px', backgroundColor: '#FFFFFF', borderRadius: '8px', boxShadow: '0 10px 20px rgba(0,0,0,0.05)' }}>
                <h3 style={{ fontSize: '1rem', marginBottom: '8px', fontWeight: 'bold' }}>{f.t}</h3>
                <p style={{ fontSize: '0.9rem', lineHeight: '1.5', color: '#666', margin: 0 }}>{f.e}{f.a ? ` · ${f.a}` : ''}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECCIÓN ESPACIO ESENCIA */}
      <section id="espacio-esencia" style={{ maxWidth: '1100px', margin: '0 auto', padding: '40px 20px 90px' }}>
        <div style={{ padding: '40px 30px', borderRadius: '12px', border: '2px solid #FFFFFF', backgroundColor: 'transparent', boxShadow: 'inset 0 0 0 1000px #EBF8FF, 0 15px 35px rgba(0,0,0,0.1)', textAlign: 'center' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '15px', letterSpacing: '2px' }}>ESPACIO ESENCIA</h2>
          <p style={{ fontSize: '1rem', lineHeight: '1.7', maxWidth: '700px', margin: '0 auto 25px' }}>
            Una comunidad de acompañamiento y crecimiento personal guiada por Mayka: encuentros en directo, un círculo privado para compartir sin juicios y recursos como meditaciones y ejercicios.
          </p>
          <a href="https://www.skool.com/espacio-esencia-6728" target="_blank" rel="noopener noreferrer" style={botonAzul}>CONOCER ESPACIO ESENCIA</a>
        </div>
      </section>

      {/* SECCIÓN TESTIMONIOS */}
      <section id="testimonios" style={{ maxWidth: '1100px', margin: '0 auto', padding: '90px 20px' }}>
        <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '50px', textAlign: 'center', letterSpacing: '2px' }}>TESTIMONIOS</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
          {testimonios.map((t, i) => (
            <div key={i} style={{ padding: '40px 30px', borderRadius: '12px', border: '2px solid #FFFFFF', backgroundColor: 'transparent', boxShadow: 'inset 0 0 0 1000px #EBF8FF, 0 15px 35px rgba(0,0,0,0.1)' }}>
              <p style={{ fontSize: '1rem', fontStyle: 'italic', lineHeight: '1.7', marginBottom: '25px' }}>"{t.t}"</p>
              <p style={{ fontSize: '0.85rem', fontWeight: '800' }}>- {t.n}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECCIÓN CONTACTO */}
      <section id="contacto" style={{
        scrollMarginTop: '100px',
        maxWidth: '1100px',
        margin: '80px auto',
        padding: '60px 20px',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: '40px',
        justifyContent: 'center'
      }}>
        <div style={{
          flex: '1',
          minWidth: '300px',
          padding: '40px',
          borderRadius: '20px',
          border: '2px solid #FFFFFF',
          backgroundColor: 'transparent',
          boxShadow: 'inset 0 0 0 1000px #EBF8FF, 0 10px 30px rgba(0,0,0,0.05)',
          position: 'relative',
          zIndex: 1
        }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '20px', color: '#1A1A1A' }}>Contacto</h2>
          <p style={{ fontSize: '1rem', lineHeight: '1.8', color: '#1A1A1A' }}>
            ¿Quieres comenzar un nuevo proceso conmigo?<br/>
            Escríbeme directamente a:<br/><br/>
            <a href="mailto:maykamenacholopez@gmail.com" style={{
              fontWeight: '600',
              color: '#1A1A1A',
              textDecoration: 'underline'
            }}>
              maykamenacholopez@gmail.com
            </a>
          </p>
          <p style={{ marginTop: '20px' }}>
            <a
              href="https://wa.me/34644267361?text=Hola%20Mayka,%20me%20gustar%C3%ADa%20pedir%20informaci%C3%B3n"
              target="_blank"
              rel="noopener noreferrer"
              style={{ ...botonAzul, padding: '10px 24px', fontSize: '0.85rem' }}
            >
              ESCRIBIR POR WHATSAPP
            </a>
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '25px', alignItems: 'center' }}>
          <a href="https://www.instagram.com/talk_to_mayka/" target="_blank" rel="noopener noreferrer"><img src="https://upload.wikimedia.org/wikipedia/commons/e/e7/Instagram_logo_2016.svg" alt="Instagram Mayka Menacho" style={{ width: '32px' }} /></a>
          <a href="https://tiktok.com/@conversacionesconmayka" target="_blank" rel="noopener noreferrer"><img src="https://cdn-icons-png.flaticon.com/512/3046/3046121.png" alt="TikTok Mayka Menacho" style={{ width: '32px' }} /></a>
          <a href="https://www.youtube.com/@maykamenacho" target="_blank" rel="noopener noreferrer"><img src="https://upload.wikimedia.org/wikipedia/commons/0/09/YouTube_full-color_icon_%282017%29.svg" alt="YouTube Mayka Menacho" style={{ width: '35px' }} /></a>
          <a href="https://wa.me/34644267361" target="_blank" rel="noopener noreferrer"><img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp Mayka Menacho" style={{ width: '32px' }} /></a>
        </div>

        <div style={{ flex: '1', minWidth: '300px', display: 'flex', justifyContent: 'center' }}>
          <img
            src="/images/mayka2.jpg"
            alt="Mayka Menacho"
            style={{ width: '100%', maxWidth: '380px', borderRadius: '15px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}
          />
        </div>
      </section>

      {/* AVISO */}
      <section style={{ maxWidth: '800px', margin: '0 auto', padding: '0 20px 30px', textAlign: 'center' }}>
        <p style={{ fontSize: '0.8rem', lineHeight: '1.6', color: '#555', margin: 0 }}>
          Los servicios de esta web son experiencias de acompañamiento personal y espiritual. No constituyen un tratamiento médico ni psicológico ni sustituyen la atención de profesionales de la salud. Si atraviesas un momento de malestar intenso o una crisis, contacta con tu médico o psicólogo, con el 112 o con el 024.
        </p>
         <p style={{ marginBottom: '12px' }}>
          <a href="/aviso-legal" style={{ color: '#1A1A1A', margin: '0 10px' }}>Aviso legal</a>
         </p>
      </section>

      <footer style={{ padding: '30px 20px 60px', textAlign: 'center', fontSize: '0.8rem' }}>
        {/* Cuando existan las páginas legales, descomentar y crear las rutas: */}
        <p style={{ marginBottom: '12px' }}>
          <a href="/aviso-legal" style={{ color: '#1A1A1A', margin: '0 10px' }}>Aviso legal</a>
          <a href="/privacidad" style={{ color: '#1A1A1A', margin: '0 10px' }}>Política de privacidad</a>
          <a href="/cookies" style={{ color: '#1A1A1A', margin: '0 10px' }}>Cookies</a>
        </p>
        
        <span style={{ opacity: 0.5 }}>&copy; 2026 Mayka Menacho</span>
      </footer>
    </div>
  );
}
