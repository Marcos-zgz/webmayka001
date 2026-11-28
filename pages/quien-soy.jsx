import React from 'react';
import Head from 'next/head';
import Nav from "../components/nav";
import Link from "next/link";

export default function QuienSoy() {
  const formacion = [
    {
      t: "Formación Superior en Enfoque Transpersonal (Associate, Bachelor y Máster)",
      e: "Institut A.M.I. (Mataró) · Titulación expedida por Open University of Advanced Sciences Inc. (Florida, EE. UU.). Formación privada no reglada en España.",
      a: "2016 – 2017"
    },
    {
      t: "Liderazgo de Base Segura: Claves para la Gestión de Equipos",
      e: "Universidad Nacional de Educación a Distancia (UNED) · Cursos de Verano (20 h · 1 crédito ECTS, título propio)",
      a: "2026"
    },
    {
      t: "Detección, Prevención y Gestión del Estrés",
      e: "Formación Profesional para el Empleo (SEPE · 40 h) · Interlang Servicios de Idiomas",
      a: "2026"
    },
    {
      t: "Desarrollo Organizacional y Coaching de Equipos",
      e: "Instituto Aragonés de Empleo (INAEM · Formación para el Empleo de Aragón, 25 h)",
      a: "2020"
    },
    {
      t: "Organización de Eventos, Protocolo y Economía Circular",
      e: "Formación Profesional para el Empleo (SEPE · 65 h) · Alfa Formación y Consultoría",
      a: "2026"
    },
    {
      t: "Inside LVMH Certificate (Creation & Branding, Operations & Supply Chain)",
      e: "Certificación internacional en ecosistema de marca, creación y operaciones · LVMH",
      a: "2026"
    }
  ];

  const tarjetaEstilo = {
    padding: '28px 24px',
    borderRadius: '20px',
    border: '2px solid #FFFFFF',
    backgroundColor: 'transparent',
    boxShadow: 'inset 0 0 0 1000px #EBF8FF, 0 15px 35px rgba(0,0,0,0.05)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between'
  };

  return (
    <div style={{ backgroundColor: '#F5E1D7', minHeight: '100vh', color: '#1A1A1A', margin: 0, padding: 0, fontFamily: 'sans-serif', scrollBehavior: 'smooth' }}>
      <Head>
        <title>Quién soy y Formación | Mayka Menacho</title>
      </Head>

      <Nav />

      <main style={{ maxWidth: '900px', margin: '0 auto', paddingTop: '160px', paddingLeft: '20px', paddingRight: '20px', paddingBottom: '100px' }}>

        {/* TÍTULO PRINCIPAL */}
        <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', textAlign: 'center', marginBottom: '50px', letterSpacing: '2px' }}>
          Te cuento sobre mi...
        </h1>

        {/* CONTENEDOR DE TEXTO OPTIMIZADO PARA MÓVIL */}
        <div style={{
          padding: '40px 25px',
          borderRadius: '30px',
          border: '2px solid #FFFFFF',
          backgroundColor: 'transparent',
          boxShadow: 'inset 0 0 0 1000px #EBF8FF, 0 15px 35px rgba(0,0,0,0.05)',
          lineHeight: '1.8',
          fontSize: '1.05rem',
          textAlign: 'left',
          maxWidth: '100%',
          wordBreak: 'break-word'
        }}>

          <p style={{ marginBottom: '25px' }}>
            Soy <strong>Mayka Menacho López</strong>, terapeuta transpersonal y coach holístico y organizacional, canalizadora y acompañante en procesos de transformación interior. Desde hace más de dos décadas guío a personas que buscan comprender su propósito, sanar heridas emocionales y reencontrarse con la voz sabia que habita en su interior.
          </p>

          <p style={{ marginBottom: '25px' }}>
            Mi trabajo une la espiritualidad, la ciencia y la psicología profunda, demostrando que una no anula a la otra, sino que se complementan para ofrecer una visión más amplia y amorosa del ser humano. A través de mis conferencias, talleres y retiros, ayudo a quienes me escuchan a vivir con más verdad, unidad y sentido, comprendiendo que mente, cuerpo y alma forman parte de un mismo tejido.
          </p>

          <p style={{ marginBottom: '25px' }}>
            He dedicado gran parte de mi vida a investigar la conexión entre los seres queridos que ya partieron y quienes aún caminamos aquí, especialmente a través de los sueños y la vibración del alma. En mis acompañamientos en procesos de duelo, ofrezco un espacio seguro para transformar el dolor en comprensión, y la ausencia en una nueva forma de presencia.
          </p>

          <p style={{ marginBottom: '25px', fontStyle: 'italic', color: '#444', borderLeft: '3px solid #BDE0FE', paddingLeft: '15px' }}>
            Creo profundamente que el amor no muere, solo se transforma, y que los lazos invisibles que nos unen pueden sentirse, comprenderse y honrarse con el apoyo tanto de la ciencia como de la espiritualidad.
          </p>

          <p style={{ marginBottom: '25px' }}>
            Mi camino personal también ha sido un viaje de sanación: aprendí a transformar el dolor en sabiduría, la sensibilidad en fortaleza y la búsqueda en presencia. Hoy acompaño a jóvenes y adultos que desean reconciliarse con su historia, despertar su consciencia y recordar que la paz interior no se busca fuera, sino dentro.
          </p>

          <div style={{ marginTop: '40px', textAlign: 'center', borderTop: '1px solid rgba(0,0,0,0.1)', paddingTop: '30px' }}>
            <p style={{ fontSize: '1.2rem', fontWeight: '600', marginBottom: '10px' }}>Bienvenido/a a este espacio.</p>
            <p style={{ fontSize: '1.1rem', color: '#555', lineHeight: '1.4' }}>Aquí no vienes a aprender algo nuevo, sino a recordar lo que tu alma ya sabe.</p>
          </div>
        </div>

        {/* BOTÓN ESTILO SERVICIOS */}
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
          <Link href="/#contacto" style={{
            backgroundColor: '#BDE0FE',
            color: '#1A1A1A',
            padding: '12px 35px',
            borderRadius: '50px',
            textDecoration: 'none',
            fontSize: '0.8rem',
            fontWeight: '700',
            letterSpacing: '1px',
            display: 'inline-block',
            boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
            textTransform: 'uppercase'
          }}>
            TRABAJEMOS JUNTOS
          </Link>
        </div>

        {/* SECCIÓN FORMACIÓN */}
        {formacion.length > 0 && (
          <section id="formacion" style={{ marginTop: '90px' }}>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '15px', textAlign: 'center', letterSpacing: '2px' }}>
              FORMACIÓN Y CERTIFICACIONES
            </h2>
            <p style={{ fontSize: '0.95rem', color: '#555', textAlign: 'center', maxWidth: '680px', margin: '0 auto 40px', lineHeight: '1.6' }}>
              Un recorrido que combina enfoque transpersonal, liderazgo y gestión de equipos, prevención del estrés y desarrollo organizacional.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px' }}>
              {formacion.map((f, i) => (
                <div key={i} style={tarjetaEstilo}>
                  <div>
                    {f.a && (
                      <span style={{
                        display: 'inline-block',
                        fontSize: '0.75rem',
                        fontWeight: '700',
                        backgroundColor: '#BDE0FE',
                        color: '#1A1A1A',
                        padding: '4px 12px',
                        borderRadius: '50px',
                        marginBottom: '14px'
                      }}>
                        {f.a}
                      </span>
                    )}
                    <h3 style={{ fontSize: '1rem', marginBottom: '10px', fontWeight: 'bold', lineHeight: '1.4' }}>
                      {f.t}
                    </h3>
                  </div>
                  <p style={{ fontSize: '0.88rem', lineHeight: '1.55', color: '#444', margin: 0 }}>
                    {f.e}
                  </p>
                </div>
              ))}
            </div>

            <p style={{ fontSize: '0.78rem', color: '#555', textAlign: 'center', maxWidth: '760px', margin: '28px auto 0', lineHeight: '1.5' }}>
              Las titulaciones mostradas corresponden a formación especializada, universitaria propia y formación para el empleo en el ámbito del desarrollo personal, el liderazgo y el coaching; no habilitan para el ejercicio de profesiones sanitarias reguladas.
            </p>
          </section>
        )}
      </main>

      <footer style={{ padding: '60px 20px', textAlign: 'center', opacity: 0.5, fontSize: '0.8rem' }}>
        &copy; 2026 Mayka Menacho
      </footer>
    </div>
  );
}
