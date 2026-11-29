import React from "react";

const education = [
  {
    title: "Maestría en Ingeniería de Software (en curso)",
    institution: "Universidad de los Andes, Bogotá",
    period: "En curso",
    description:
      "Actualmente soy estudiante de la Maestría en Ingeniería de Software, con enfoque en arquitectura de software, patrones de diseño, calidad de software, microservicios, metodologías ágiles, accesibilidad y usabilidad.",
  },
  {
    title: "Ingeniero de Sistemas",
    institution: "Universidad Nacional Abierta y a Distancia (UNAD)",
    period: "Ago 2018 – Abr 2023",
    description: "Formación en fundamentos de ingeniería, desarrollo de software y sistemas de información.",
  },
  {
    title: "Técnico Profesional en Soluciones Web",
    institution: "ITFIP",
    period: "2013 – 2014",
    description: "Fundamentos de desarrollo web y soluciones tecnológicas.",
  },
];

const certifications = [
  "Google IT Automation with Python Professional Certificate – Coursera/Google (2025)",
  "IBM DevOps and Software Engineering Professional Certificate – Coursera/IBM (2024)",
  "Introduction to DevOps – Coursera/IBM (2024)",
  "Introduction to Cloud Computing – Coursera/IBM (2024)",
];

function Educacion() {
  return (
    <section id="educacion" name="educacion" className="bg-gray-50 dark:bg-gray-800">
      <div className="py-16 px-4 mx-auto max-w-screen-lg lg:py-20 lg:px-6">
        <h2 className="mb-12 text-4xl tracking-tight font-extrabold text-gray-900 dark:text-white text-center">
          Educación y certificaciones
        </h2>
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Formación académica</h3>
            <div className="space-y-6">
              {education.map((item) => (
                <article key={item.title} className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700 p-5">
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white">{item.title}</h4>
                  <p className="text-blue-700 dark:text-blue-400 font-medium">{item.institution}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{item.period}</p>
                  <p className="text-gray-700 dark:text-gray-300">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Certificaciones</h3>
            <ul className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700 p-5 space-y-3">
              {certifications.map((cert) => (
                <li key={cert} className="flex gap-3 text-gray-700 dark:text-gray-300">
                  <span className="text-blue-700 dark:text-blue-400 mt-1" aria-hidden="true">•</span>
                  <span>{cert}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Educacion;
