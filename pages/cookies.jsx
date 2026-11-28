import React from 'react';
import Head from 'next/head';
import Nav from "../components/nav";

// ─────────────────────────────────────────────────────────────
// ANTES DE PUBLICAR: sustituir todo lo que ponga [COMPLETAR ...]
// y revisar el texto con la gestoría o un abogado.
// Mientras quede algún [COMPLETAR], la página se marca "noindex"
// y, en desarrollo, muestra un aviso rojo.
// ─────────────────────────────────────────────────────────────

const fechaActualizacion = "noviembre de 2026";

const responsable = [
  ["Responsable", "Mayka Menacho López"],
  ["NIF / NIE", "[COMPLETAR: NIF o NIE]"],
  ["Domicilio", "[COMPLETAR: domicilio profesional completo]"],
  ["Correo electrónico", "maykamenacholopez@gmail.com"],
  ["Teléfono / WhatsApp", "+34 644 267 361"]
];

const tratamientos = [
  {
    t: "Atender tus consultas",
    d: "Responder a los mensajes y solicitudes de información que envías por correo electrónico, WhatsApp o redes sociales.",
    base: "Tu consentimiento y la aplicación de medidas precontractuales a petición tuya (art. 6.1.a y 6.1.b del RGPD).",
    plazo: "El tiempo necesario para atender la consulta y, después, durante los plazos legales de prescripción de posibles responsabilidades."
  },
  {
    t: "Prestar los servicios contratados",
    d: "Reservar y realizar sesiones individuales o grupales (acompañamiento, coaching, canalización, registros akáshicos, regresiones, análisis de sueños, acompañamiento en el duelo) y la consultoría para empresas. [COMPLETAR: indicar si se toman notas de las sesiones y si se guardan archivos, audios o informes entregados]",
    base: "Ejecución del contrato (art. 6.1.b). Si compartes datos de categoría especial (ver más abajo), tu consentimiento explícito (art. 9.2.a).",
    plazo: "Mientras dure la relación y, después, [COMPLETAR: plazo de conservación de notas y archivos, por ejemplo X años]. Los datos se bloquean durante los plazos legales de prescripción."
  },
  {
    t: "Cobros y facturación",
    d: "Gestionar los pagos (efectivo, Bizum, PayPal u otros medios, y Skool en las suscripciones) y emitir facturas.",
    base: "Ejecución del contrato y cumplimiento de obligaciones legales (art. 6.1.b y 6.1.c).",
    plazo: "Los plazos exigidos por la normativa fiscal y mercantil."
  },
  {
    t: "Comunidad Espacio Esencia",
    d: "Dar acceso a la comunidad privada, a los encuentros en directo y a los recursos. Los encuentros en directo pueden grabarse para que los miembros accedan después a las grabaciones. [COMPLETAR: confirmar si se graban y quién tiene acceso a ellas]",
    base: "Ejecución del contrato. Para la grabación de tu imagen o voz, tu consentimiento, que puedes retirar. Podrás participar sin activar cámara ni micrófono [COMPLETAR: confirmar].",
    plazo: "Mientras seas miembro y, después, el tiempo necesario para atender posibles reclamaciones. Las grabaciones, hasta que se retiren de la plataforma."
  },
  {
    t: "Comunicaciones informativas",
    d: "Enviarte información sobre charlas, eventos o servicios, solo si lo has aceptado. [COMPLETAR: eliminar este apartado si no se envían comunicaciones]",
    base: "Tu consentimiento (art. 6.1.a), que puedes retirar en cualquier momento.",
    plazo: "Hasta que retires tu consentimiento."
  },
  {
    t: "Funcionamiento y seguridad de la web",
    d: "Datos técnicos (dirección IP, navegador, dispositivo) necesarios para que la web funcione y sea segura. Para el uso de cookies, consulta la política de cookies.",
    base: "Interés legítimo en mantener la web segura (art. 6.1.f) y, para las cookies no técnicas, tu consentimiento.",
    plazo: "El tiempo estrictamente necesario según cada herramienta."
  }
];

const secciones = [
  {
    t: "2. Qué datos tratamos",
    p: ["Según los servicios que uses, podemos tratar:"],
    lista: [
      "Datos identificativos y de contacto: nombre, correo electrónico, teléfono y, en su caso, usuario de redes.",
      "Datos de la consulta o sesión: lo que decidas contarnos para poder acompañarte.",
      "Datos económicos y de pago necesarios para cobrar y facturar.",
      "Imagen y voz, si participas con cámara o micrófono en un encuentro en directo.",
      "Datos técnicos de navegación (IP, navegador, dispositivo)."
    ]
  },
  {
    t: "3. Datos de categoría especial",
    p: [
      "En las sesiones puedes compartir información sobre tu estado emocional, un duelo, tu salud o tus creencias religiosas o espirituales. El RGPD considera estos datos de categoría especial y los protege de forma reforzada.",
      "Nunca estás obligado/a a compartirlos. Si decides hacerlo, los trataremos solo para acompañarte en el servicio que has solicitado, sobre la base de tu consentimiento explícito, que puedes retirar en cualquier momento."
    ]
  },
  {
    t: "4. Para qué usamos tus datos",
    tratamientos: true
  },
  {
    t: "5. A quién comunicamos tus datos",
    p: [
      "No vendemos tus datos. Solo los comunicamos a proveedores que son necesarios para prestar el servicio, que actúan conforme a sus propias políticas de privacidad o como encargados de tratamiento, y a las autoridades cuando la ley lo exige:"
    ],
    lista: [
      "Skool, plataforma de la comunidad Espacio Esencia, que también gestiona las suscripciones y los pagos.",
      "Google (correo electrónico y vídeos de YouTube incrustados en la web) y Meta (WhatsApp, Instagram), cuando usas esos canales para contactar.",
      "Entidades de pago como PayPal o tu banco (por ejemplo, en pagos por Bizum).",
      "Proveedor de alojamiento de la web: [COMPLETAR: nombre del proveedor de hosting].",
      "Gestoría o asesoría fiscal, para las obligaciones contables y de facturación: [COMPLETAR: si procede].",
      "Administraciones públicas, jueces y tribunales, cuando exista una obligación legal."
    ]
  },
  {
    t: "6. Transferencias internacionales",
    p: [
      "Algunos de estos proveedores, como Skool, están establecidos fuera del Espacio Económico Europeo, por ejemplo en Estados Unidos. Esas transferencias se realizan con las garantías que cada proveedor aplica conforme al RGPD, como las cláusulas contractuales tipo o el marco de privacidad de datos UE-EE. UU. cuando corresponda. Puedes pedirnos más información escribiendo al correo indicado arriba."
    ]
  },
  {
    t: "7. Confidencialidad y seguridad",
    p: [
      "Aplicamos medidas razonables para proteger tus datos y los tratamos con confidencialidad.",
      "En las sesiones grupales y en la comunidad, los miembros aceptan unas normas de respeto y confidencialidad. Aun así, no podemos garantizar de forma absoluta que otros participantes no compartan lo que escuchan, por lo que te recomendamos compartir solo lo que te resulte cómodo."
    ]
  },
  {
    t: "8. Menores de edad",
    p: [
      "Los servicios están dirigidos a personas adultas. En España, los menores de 14 años no pueden dar su consentimiento para el tratamiento de sus datos. Para los menores de edad, es necesaria la autorización de sus padres, madres o tutores legales."
    ]
  },
  {
    t: "9. Tus derechos",
    p: [
      "Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad, así como retirar tu consentimiento en cualquier momento, escribiendo a maykamenacholopez@gmail.com e indicando el derecho que quieres ejercer. Podremos pedirte que acredites tu identidad.",
      "No se toman decisiones automatizadas ni se elaboran perfiles con tus datos.",
      "Si consideras que tus datos no se tratan correctamente, puedes presentar una reclamación ante la Agencia Española de Protección de Datos (www.aepd.es)."
    ]
  },
  {
    t: "10. Cookies",
    p: [
      "La información sobre las cookies y tecnologías similares que usa la web, incluidos los vídeos incrustados de YouTube, está en la política de cookies."
    ],
    enlace: { href: "/cookies", texto: "Consulta la política de cookies" }
  },
  {
    t: "11. Modificaciones",
    p: [
      "Podemos actualizar esta política para adaptarla a cambios normativos o de los servicios. La versión vigente es la publicada en esta página."
    ]
  }
];

export default function Privacidad() {
  const pendiente = JSON.stringify([responsable, tratamientos, secciones]).includes("[COMPLETAR");
  const esDesarrollo = process.env.NODE_ENV !== "production";

  const tarjeta = { backgroundColor: '#FFFFFF', borderRadius: '8px', padding: '22px 22px', boxShadow: '0 10px 20px rgba(0,0,0,0.05)', marginBottom: '16px' };
  const etiqueta = { fontWeight: '700' };

  return (
    <div style={{ backgroundColor: '#F5E1D7', minHeight: '100vh', color: '#1A1A1A', margin: 0, padding: 0, fontFamily: 'sans-serif' }}>
      <Head>
        <title>Política de privacidad | Mayka Menacho</title>
        <meta name="description" content="Política de privacidad de la web de Mayka Menacho: responsable, finalidades, derechos y tratamiento de datos de las consultas y de la comunidad Espacio Esencia." />
        {/* Mientras haya datos pendientes de completar, la página no se indexa */}
        <meta name="robots" content={pendiente ? "noindex, nofollow" : "index, follow"} />
        <link rel="canonical" href="https://www.maykamenacho.com/privacidad" />
      </Head>

      <Nav />

      <main style={{ maxWidth: '800px', margin: '0 auto', padding: '140px 20px 80px' }}>
        {pendiente && esDesarrollo && (
          <div style={{ backgroundColor: '#FDE2E2', border: '2px solid #D33', borderRadius: '8px', padding: '14px 18px', marginBottom: '30px', fontSize: '0.9rem', lineHeight: '1.5' }}>
            <strong>Atención (solo visible en desarrollo):</strong> quedan datos marcados como [COMPLETAR]. Rellénalos antes de publicar.
          </div>
        )}

        <h1 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '10px', letterSpacing: '1px' }}>Política de privacidad</h1>
        <p style={{ fontSize: '0.85rem', color: '#555', marginBottom: '40px' }}>Última actualización: {fechaActualizacion}</p>

        <section style={{ ...tarjeta, padding: '30px 25px', marginBottom: '30px' }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '14px' }}>1. Responsable del tratamiento</h2>
          <p style={{ fontSize: '0.95rem', color: '#555', marginBottom: '16px', lineHeight: '1.6' }}>
            Esta política explica cómo se tratan tus datos personales, conforme al Reglamento (UE) 2016/679 (RGPD) y a la Ley Orgánica 3/2018 (LOPDGDD).
          </p>
          <dl style={{ margin: 0 }}>
            {responsable.map(([k, v], i) => (
              <div key={i} style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', padding: '8px 0', borderTop: i === 0 ? 'none' : '1px solid #F0E0D6' }}>
                <dt style={{ ...etiqueta, minWidth: '170px', fontSize: '0.95rem' }}>{k}</dt>
                <dd style={{ margin: 0, fontSize: '0.95rem', lineHeight: '1.5', flex: '1', minWidth: '200px' }}>{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        {secciones.map((s, i) => (
          <section key={i} style={{ marginBottom: '32px' }}>
            <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '12px' }}>{s.t}</h2>

            {s.p && s.p.map((texto, j) => (
              <p key={j} style={{ fontSize: '0.98rem', lineHeight: '1.75', margin: '0 0 12px' }}>{texto}</p>
            ))}

            {s.lista && (
              <ul style={{ margin: '0 0 12px', paddingLeft: '22px' }}>
                {s.lista.map((item, k) => (
                  <li key={k} style={{ fontSize: '0.98rem', lineHeight: '1.7', marginBottom: '6px' }}>{item}</li>
                ))}
              </ul>
            )}

            {s.tratamientos && tratamientos.map((tr, k) => (
              <div key={k} style={tarjeta}>
                <h3 style={{ fontSize: '1rem', fontWeight: 'bold', margin: '0 0 10px' }}>{tr.t}</h3>
                <p style={{ fontSize: '0.95rem', lineHeight: '1.65', margin: '0 0 8px' }}>{tr.d}</p>
                <p style={{ fontSize: '0.9rem', lineHeight: '1.6', margin: '0 0 6px' }}><span style={etiqueta}>Base legal: </span>{tr.base}</p>
                <p style={{ fontSize: '0.9rem', lineHeight: '1.6', margin: 0 }}><span style={etiqueta}>Conservación: </span>{tr.plazo}</p>
              </div>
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
