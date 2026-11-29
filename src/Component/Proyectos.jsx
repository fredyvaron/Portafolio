import React from "react";
import Ryckmorty from "../assets/Capture_rick_and_morty.png";
import Country from "../assets/capture_app_country.png";

const projects = [
  {
    title: "DiagramLab",
    period: "2026",
    tech: ["Java", "Spring Boot 4.2", "JPA/Hibernate", "PostgreSQL", "React", "TypeScript", "Docker"],
    description:
      "API REST y editor web para modelado de diagramas. Incluye seguridad con roles, WebSocket/STOMP, pruebas con JUnit, Vitest y Playwright, CI en GitHub Actions y containerización con Docker Compose.",
    repo: "https://github.com/fredyvaron/DiagramLab",
  },
  {
    title: "Credit Platform",
    period: "2026",
    tech: ["Java 26", "Spring Boot 4.1", "JWT", "PostgreSQL", "Liquibase", "Angular", "Docker"],
    description:
      "Plataforma de crédito con microservicios, autenticación JWT y autorización por roles. Cubre el flujo completo desde la solicitud hasta el desembolso, con pruebas de backend y frontend.",
    repo: "https://github.com/fredyvaron/Credit-Platform-plataforma-de-cr-dito",
  },
  {
    title: "Portapapeles macOS",
    period: "2026",
    tech: ["Swift", "SwiftUI", "SwiftData", "AppKit", "CoreGraphics"],
    description:
      "Aplicación nativa para macOS con desarrollo asistido por IA y revisión manual. Incluye persistencia local, deduplicación, filtros, vista previa, atajos globales y auditoría de UX/accesibilidad.",
    repo: "https://github.com/fredyvaron/portapapeles-macos",
  },
];

const previousProjects = [
  {
    title: "Rick and Morty",
    period: "Proyecto anterior",
    tech: ["React", "API REST"],
    description:
      "Aplicación web para consultar información de la API de Rick and Morty, con búsquedas y filtrados desde endpoints.",
    repo: "https://github.com/fredyvaron/RickAndMorty",
    demo: "https://rick-and-morty-self-eight.vercel.app/",
    image: Ryckmorty,
    imageAlt: "Captura del proyecto Rick and Morty",
  },
  {
    title: "Countries App",
    period: "Proyecto anterior",
    tech: ["Node.js", "Express", "React", "PostgreSQL"],
    description:
      "Aplicación para explorar países, ordenar y filtrar datos consumidos desde una API, y crear actividades asociadas a cada país.",
    repo: "https://github.com/fredyvaron/PI-Countries-main",
    image: Country,
    imageAlt: "Captura del proyecto Countries App",
  },
];

function GitHubIcon() {
  return (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="flex flex-col bg-gray-50 rounded-lg border border-gray-200 shadow-sm dark:bg-gray-800 dark:border-gray-700 overflow-hidden">
      {project.image && (
        <img
          src={project.image}
          alt={project.imageAlt || `Captura del proyecto ${project.title}`}
          className="w-full h-48 object-cover"
          loading="lazy"
        />
      )}
      <div className="p-6 flex flex-col h-full">
        <div className="flex items-start justify-between gap-4 mb-3">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{project.title}</h3>
          <span className="text-sm text-gray-500 dark:text-gray-400 shrink-0">{project.period}</span>
        </div>
        <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed flex-grow">{project.description}</p>
        <ul className="flex flex-wrap gap-2 mb-5" aria-label={`Tecnologías usadas en ${project.title}`}>
          {project.tech.map((item) => (
            <li
              key={item}
              className="px-2.5 py-1 text-xs font-medium rounded bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-200"
            >
              {item}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-4">
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-blue-700 dark:text-blue-400 hover:underline font-medium w-fit"
            aria-label={`Ver repositorio de ${project.title} en GitHub (se abre en una nueva pestaña)`}
          >
            <GitHubIcon />
            <span>Repositorio</span>
          </a>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-blue-700 dark:text-blue-400 hover:underline font-medium w-fit"
              aria-label={`Ver demo de ${project.title} (se abre en una nueva pestaña)`}
            >
              <span>Demo</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function Proyectos() {
  return (
    <section id="proyectos" name="proyectos" className="bg-white dark:bg-gray-900">
      <div className="py-16 px-4 mx-auto max-w-screen-lg lg:py-20 lg:px-6">
        <div className="mx-auto max-w-screen-sm text-center mb-12">
          <h2 className="mb-4 text-4xl tracking-tight font-extrabold text-gray-900 dark:text-white">
            Proyectos
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Proyectos recientes y trabajos anteriores que reflejan mi evolución en desarrollo de software.
          </p>
        </div>

        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Proyectos recientes</h3>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-14">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>

        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Proyectos anteriores</h3>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {previousProjects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Proyectos;
