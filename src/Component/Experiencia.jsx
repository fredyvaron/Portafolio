import React from "react";

const experiences = [
  {
    role: "Desarrollador GeneXus (Backend)",
    company: "Ideartechcorp",
    period: "Oct 2025 – Presente",
    details: [
      "Desarrollo del sistema de gestión del Consultorio Jurídico de la Universidad Católica de Colombia con GeneXus 18.",
      "Diseño e implementación de módulos transaccionales bajo arquitectura de microservicios y APIs REST para procesos críticos de atención financiera de Bancamía.",
      "Creación de paneles web y reportes para monitoreo en tiempo real y trazabilidad de procesos.",
      "Colaboración con analistas, arquitectos y QA en equipos Scrum.",
    ],
    tech: "GeneXus 18, K2B, REST, SQL, PostgreSQL, Git, Scrum, Apache Tomcat",
  },
  {
    role: "Programador GeneXus – Sector bancario",
    company: "SAMTEL (cliente: Bancamía)",
    period: "Jun 2024 – Oct 2025",
    details: [
      "Desarrollo de paneles, reportes, procesos y transacciones para una operación bancaria con más de 1.5 millones de clientes.",
      "Gestión de políticas de la mesa de otorgamiento de créditos en Bantotal, en coordinación con el área de riesgos.",
      "Desarrollo de scripts SQL para rollback y migración de datos entre ambientes DEV, QA y PRD.",
      "Optimización de la gestión y análisis de datos, reduciendo tiempos de respuesta en la evaluación de solicitudes de crédito.",
    ],
    tech: "GeneXus, Bantotal, SQL, bases de datos relacionales, CI/CD",
  },
  {
    role: "Desarrollador Junior GeneXus",
    company: "Redes Humanas (cliente: Bancamía)",
    period: "Jun 2023 – Jun 2024",
    details: [
      "Desarrollo de módulos del core bancario: paneles, reportes y transacciones con mentoría del equipo senior.",
      "Elaboración de documentación técnica y funcional de más de 10 módulos.",
      "Ejecución de pruebas funcionales y resolución de incidencias reportadas por usuarios finales.",
    ],
    tech: "GeneXus, Bantotal, SQL, metodologías ágiles",
  },
];

function Experiencia() {
  return (
    <section id="experiencia" name="experiencia" className="bg-white dark:bg-gray-900">
      <div className="py-16 px-4 mx-auto max-w-screen-lg lg:py-20 lg:px-6">
        <h2 className="mb-12 text-4xl tracking-tight font-extrabold text-gray-900 dark:text-white text-center">
          Experiencia profesional
        </h2>
        <div className="space-y-8">
          {experiences.map((exp) => (
            <article
              key={`${exp.role}-${exp.company}`}
              className="bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 shadow-sm"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">{exp.role}</h3>
                  <p className="text-blue-700 dark:text-blue-400 font-medium">{exp.company}</p>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 md:text-right whitespace-nowrap">
                  <span className="sr-only">Periodo: </span>{exp.period}
                </p>
              </div>
              <ul className="list-disc pl-5 space-y-2 text-gray-700 dark:text-gray-300 mb-4">
                {exp.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                <span className="font-semibold text-gray-800 dark:text-gray-200">Tecnologías: </span>
                {exp.tech}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experiencia;
