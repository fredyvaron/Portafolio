import React from "react";
import imageprofolio from "../assets/portfolioimg.svg";
import { Link } from "react-scroll";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";

function Home() {
  return (
    <section id="home" name="home" className="w-full bg-white dark:bg-gray-900">
      <div className="max-w-screen-lg mx-auto flex flex-col-reverse items-center justify-center gap-10 px-4 py-20 md:flex-row md:py-28">
        <div className="flex flex-col justify-center max-w-xl">
          <p className="text-sm font-semibold tracking-wide text-blue-700 dark:text-blue-400 uppercase mb-3">
            Backend · Java · Spring Boot · GeneXus
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white leading-tight">
            Fredy Alberto Varón Guzmán
          </h1>
          <p className="text-gray-700 dark:text-gray-300 py-5 text-lg leading-relaxed">
            Ingeniero de Sistemas con más de 2 años de experiencia en desarrollo backend
            para banca y educación. Construyo APIs REST, soluciones con microservicios y
            sistemas empresariales con enfoque en calidad, mantenibilidad y trabajo en equipo.
          </p>
          <p className="text-gray-600 dark:text-gray-400 text-base">
            Estudiante de Maestría en Ingeniería de Software en la Universidad de los Andes.
          </p>
          <div className="flex flex-wrap gap-4 pt-8">
            <Link
              to="proyectos"
              smooth
              duration={500}
              offset={-80}
              className="group text-white w-fit px-6 py-3 flex items-center rounded-md bg-blue-700 hover:bg-blue-800 focus-visible:outline-none cursor-pointer"
              href="#proyectos"
            >
              Ver proyectos
              <span className="group-hover:translate-x-1 duration-300" aria-hidden="true">
                <MdOutlineKeyboardArrowRight size={25} className="ml-1" />
              </span>
            </Link>
            <Link
              to="contactame"
              smooth
              duration={500}
              offset={-80}
              className="w-fit px-6 py-3 flex items-center rounded-md border border-gray-300 text-gray-800 hover:bg-gray-100 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-800 cursor-pointer"
              href="#contactame"
            >
              Contáctame
            </Link>
          </div>
        </div>
        <div className="flex-shrink-0">
          <img
            src={imageprofolio}
            alt="Ilustración de Fredy Varón trabajando en desarrollo de software"
            className="rounded-2xl mx-auto w-64 sm:w-80 md:w-96 max-w-full"
          />
        </div>
      </div>
    </section>
  );
}

export default Home;
