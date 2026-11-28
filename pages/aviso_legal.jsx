import React from 'react';
import Head from 'next/head';
import Nav from "../components/nav";

// ─────────────────────────────────────────────────────────────
// ANTES DE PUBLICAR: sustituir todo lo que ponga [COMPLETAR ...]
// por los datos reales y revisar el texto con la gestoría o un abogado.
// Mientras quede algún [COMPLETAR], la página se marca como "noindex"
// y, en desarrollo, muestra un aviso rojo.
// ─────────────────────────────────────────────────────────────

const fechaActualizacion = "noviembre de 2026";

const datos = [
  ["Titular", "Mayka Menacho López"],
    ["Correo electrónico", "maykamenacholopez@gmail.com"],
  ["Teléfono / WhatsApp", "+34 644 267 361"],
  ["Sitio web", "https://www.maykamenacho.com"],
  ["Actividad", "Servicios de acompañamiento personal y espiritual, coaching personal y consultoría organizacional."]
];

const secciones = [
  {
    t: "1. Objeto y aceptación",
    p: [
      "Este aviso legal regula el acceso y uso del sitio web www.maykamenacho.com (en adelante, «la web»), cuya titular es la persona identificada arriba. La web ofrece información sobre los servicios de la titular y facilita el contacto para solicitarlos.",
      "El acceso y uso de la web atribuye la condición de usuario e implica la aceptación de este aviso legal. Si no estás de acuerdo con su contenido, te pedimos que no uses la web."
    ]
  },
  {
    t: "2. Naturaleza de los servicios",
    p: [
      "Los servicios que se ofrecen en la web son de acompañamiento personal y espiritual, coaching y consultoría organizacional. No constituyen un tratamiento médico, psicológico ni psiquiátrico, ni sustituyen la atención de profesionales de la salud.",
      "Prácticas como la canalización, los registros akáshicos, las regresiones o el análisis de sueños se ofrecen como experiencias espirituales y de exploración personal, basadas en la vivencia y las creencias de quien las vive. No se garantiza ningún resultado concreto, no se pretende demostrarlas científicamente y no incluyen diagnósticos, predicciones ni consejos médicos, legales o financieros.",
      "La formación de la titular en Master en Terapia Transpersonal a traveś del Instituto Ami de Barcelona y la universisdad de Florida de Open University of Advanced Sciences Inc. formación no reglada en España.",
      "Los servicios están dirigidos a personas adultas. En el caso de menores de edad, es necesaria la autorización de sus representantes legales.",
      "Si atraviesas un momento de malestar intenso o una crisis, contacta con tu médico o psicólogo, con el 112 o con el 024 (línea de atención a la conducta suicida)."
    ]
  },
  {
    t: "3. Precios y contratación",
    p: [
      "Las sesiones y servicios se solicitan por WhatsApp o por correo electrónico. Antes de la sesión se acordará con la persona interesada el servicio, la fecha, la modalidad y el precio.",
      "Los precios publicados se indican en euros e incluyen los impuestos aplicables, salvo que se indique lo contrario."
    ]
  },
  {
    t: "4. Propiedad intelectual e industrial",
    p: [
      "Los textos, imágenes, logotipos, vídeos y demás contenidos de la web son titularidad de Mayka Menacho López o se utilizan con la debida autorización, y están protegidos por la normativa de propiedad intelectual e industrial.",
      "Queda prohibida su reproducción, distribución o transformación sin autorización expresa de la titular, salvo para uso personal y no comercial."
    ]
  },
  {
    t: "5. Responsabilidad y enlaces a terceros",
    p: [
      "La titular procura que la información de la web sea correcta y esté actualizada, pero no garantiza la ausencia de errores ni la disponibilidad continua del sitio.",
      "La web contiene enlaces a servicios de terceros, como Skool, YouTube, Instagram, TikTok o WhatsApp. Esos servicios se rigen por sus propias condiciones y políticas de privacidad, y la titular no se responsabiliza de su contenido ni de su funcionamiento."
    ]
  },
  {
    t: "6. Protección de datos",
    p: [
      "Los datos personales que facilites al contactar se tratarán conforme al Reglamento (UE) 2016/679 (RGPD) y a la Ley Orgánica 3/2018 (LOPDGDD), en los términos de la política de privacidad."
    ],
    enlace: { href: "/privacidad", texto: "Consulta la política de privacidad" }
  },
  {
    t: "7. Legislación aplicable y jurisdicción",
    p: [
      "Este aviso legal se rige por la legislación española. Si eres consumidor o usuario, se aplicarán los fueros que te reconozca la normativa de consumo. En los demás casos, serán competentes los juzgados y tribunales que correspondan conforme a la ley."
    ]
  },
  {
    t: "8. Modificaciones",
    p: [
      "La titular puede modificar este aviso legal para adaptarlo a cambios normativos o de los servicios. Las modificaciones serán efectivas desde su publicación en la web."
    ]
  }
];

export default function AvisoLegal() {
  const pendiente = JSON.stringify([datos, secciones]).includes("[COMPLETAR");
  const esDesarrollo = process.env.NODE_ENV !== "production";

  return (
    <div style={{ backgroundColor: '#F5E1D7', minHeight: '100vh', color: '#1A1A1A', margin: 0, padding: 0, fontFamily: 'sans-serif' }}>
      <Head>
        <title>Aviso legal | Mayka Menacho</title>
        <meta name="description" content="Aviso legal del sitio web de Mayka Menacho: datos identificativos, naturaleza de los servicios, propiedad intelectual y condiciones de uso." />
        {/* Mientras haya datos pendientes de completar, la página no se indexa */}
        <meta name="robots" content={pendiente ? "noindex, nofollow" : "index, follow"} />
        <link rel="canonical" href="https://www.maykamenacho.com/aviso-legal" />
      </Head>

      <Nav />

      <main style={{ maxWidth: '800px', margin: '0 auto', padding: '140px 20px 80px' }}>
        {pendiente && esDesarrollo && (
          <div style={{ backgroundColor: '#FDE2E2', border: '2px solid #D33', borderRadius: '8px', padding: '14px 18px', marginBottom: '30px', fontSize: '0.9rem', lineHeight: '1.5' }}>
            <strong>Atención (solo visible en desarrollo):</strong> quedan datos marcados como [COMPLETAR]. Rellénalos antes de publicar.
          </div>
        )}

        <h1 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '10px', letterSpacing: '1px' }}>Aviso legal</h1>
        <p style={{ fontSize: '0.85rem', color: '#555', marginBottom: '40px' }}>Última actualización: {fechaActualizacion}</p>

        <section style={{ backgroundColor: '#FFFFFF', borderRadius: '8px', padding: '30px 25px', boxShadow: '0 10px 20px rgba(0,0,0,0.05)', marginBottom: '30px' }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '18px' }}>Datos identificativos</h2>
          <p style={{ fontSize: '0.9rem', color: '#555', marginBottom: '18px', lineHeight: '1.6' }}>
            En cumplimiento de la Ley 34/2002 de servicios de la sociedad de la información y de comercio electrónico (LSSI-CE):
          </p>
          <dl style={{ margin: 0 }}>
            {datos.map(([k, v], i) => (
              <div key={i} style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', padding: '8px 0', borderTop: i === 0 ? 'none' : '1px solid #F0E0D6' }}>
                <dt style={{ fontWeight: '700', minWidth: '170px', fontSize: '0.95rem' }}>{k}</dt>
                <dd style={{ margin: 0, fontSize: '0.95rem', lineHeight: '1.5', flex: '1', minWidth: '200px' }}>{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        {secciones.map((s, i) => (
          <section key={i} style={{ marginBottom: '32px' }}>
            <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '12px' }}>{s.t}</h2>
            {s.p.map((texto, j) => (
              <p key={j} style={{ fontSize: '0.98rem', lineHeight: '1.75', margin: '0 0 12px' }}>{texto}</p>
            ))}
            {s.enlace && (
              <p style={{ fontSize: '0.98rem', margin: 0 }}>
                <a href={s.enlace.href} style={{ color: '#1A1A1A', fontWeight: '600', textDecoration: 'underline' }}>{s.enlace.texto}</a>
              </p>
            )}
          </section>
        ))}

        <p style={{ marginTop: '40px' }}>
          <a href="/" style={{ color: '#1A1A1A', fontWeight: '600', textDecoration: 'underline' }}>Volver al inicio</a>
        </p>
      </main>
    </div>
  );
}
