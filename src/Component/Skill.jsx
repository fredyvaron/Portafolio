import React from "react";

const skillGroups = [
  {
    title: "Backend y lenguajes",
    items: ["Java", "Spring Boot", "GeneXus (v8, v18)", "Python", "SQL", "JavaScript", "Hibernate/JPA (en formación)", "Maven (en formación)"],
  },
  {
    title: "APIs y arquitectura",
    items: ["REST APIs", "Microservicios", "SOLID", "Patrones de diseño", "UML", "K2B"],
  },
  {
    title: "Bases de datos",
    items: ["PostgreSQL", "SQL Server", "MySQL", "MariaDB", "Consultas SQL y optimización básica"],
  },
  {
    title: "DevOps y herramientas",
    items: ["Git", "GitHub", "Docker", "CI/CD", "Linux", "IBM Cloud", "Apache Tomcat", "Postman"],
  },
  {
    title: "Calidad y pruebas",
    items: ["Pruebas funcionales", "JUnit (básico)", "Revisión de código", "Depuración", "Documentación técnica"],
  },
  {
    title: "IA y metodologías",
    items: ["Asistentes de código", "Prompt engineering", "Pruebas asistidas por IA", "Scrum", "Kanban"],
  },
];

function Skill() {
  return (
    <section id="skill" name="skill" className="bg-gray-50 dark:bg-gray-800">
      <div className="py-16 px-4 mx-auto max-w-screen-lg lg:py-20 lg:px-6">
        <div className="max-w-screen-sm mx-auto text-center mb-12">
          <h2 className="mb-4 text-4xl tracking-tight font-extrabold text-gray-900 dark:text-white">
            Habilidades técnicas
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Tecnologías y prácticas que aplico en el desarrollo de soluciones backend y empresariales.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <article
              key={group.title}
              className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700 p-6 shadow-sm"
            >
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">{group.title}</h3>
              <ul className="flex flex-wrap gap-2" aria-label={group.title}>
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="px-3 py-1 text-sm rounded-full bg-blue-50 text-blue-800 dark:bg-blue-900/40 dark:text-blue-200 border border-blue-100 dark:border-blue-800"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skill;