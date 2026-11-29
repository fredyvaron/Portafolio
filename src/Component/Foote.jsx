import React from "react";
import Githubsvg from "../assets/Footer/code-github-hosting-svgrepo-com.svg";
import Curriculosvg from "../assets/Footer/curriculum-portfolio-svgrepo-com.svg";
import Linkedinsvg from "../assets/Footer/linkedin-icon-svgrepo-com.svg";
import Cv from "../assets/Footer/CV-Fredy-Varon-Java-Backend.pdf";

function Foote() {
  return (
    <footer className="p-4 bg-white border-t border-gray-200 md:p-6 dark:bg-gray-800 dark:border-gray-700">
      <div className="max-w-screen-lg mx-auto md:flex md:items-center md:justify-between gap-4">
        <p className="text-sm text-gray-600 dark:text-gray-400 text-center md:text-left">
          © 2026 Fredy Alberto Varón Guzmán. Bogotá, Colombia.
        </p>
        <ul className="flex justify-center items-center mt-4 gap-5 md:mt-0">
          <li>
            <a
              href="https://www.linkedin.com/in/fredyalbertovaronguzman/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-md p-1 hover:bg-gray-100 dark:hover:bg-gray-700"
              aria-label="LinkedIn de Fredy Varón (se abre en una nueva pestaña)"
            >
              <img className="w-8 h-8" src={Linkedinsvg} alt="" aria-hidden="true" />
            </a>
          </li>
          <li>
            <a
              href="https://github.com/fredyvaron"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-md p-1 hover:bg-gray-100 dark:hover:bg-gray-700"
              aria-label="GitHub de Fredy Varón (se abre en una nueva pestaña)"
            >
              <img className="w-8 h-8" src={Githubsvg} alt="" aria-hidden="true" />
            </a>
          </li>
          <li>
            <a
              href={Cv}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-md p-1 hover:bg-gray-100 dark:hover:bg-gray-700"
              aria-label="Descargar hoja de vida en PDF (se abre en una nueva pestaña)"
            >
              <img className="w-8 h-8" src={Curriculosvg} alt="" aria-hidden="true" />
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}

export default Foote;