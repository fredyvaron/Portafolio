import React from "react";
import { Navbar, Button } from "flowbite-react";
import Logo from "../assets/Logo.svg";
import { Link } from "react-scroll";
import useDarkMode from "../Hooks/UseDarkMode";

function Nav() {
  const [colorTheme, setTheme] = useDarkMode();
  const isDark = colorTheme === "light";

  const navItems = [
    { to: "home", label: "Inicio" },
    { to: "sobremi", label: "Sobre mí" },
    { to: "experiencia", label: "Experiencia" },
    { to: "skill", label: "Habilidades" },
    { to: "proyectos", label: "Proyectos" },
    { to: "educacion", label: "Educación" },
    { to: "contactame", label: "Contáctame" },
  ];

  return (
    <header className="sticky top-0 z-50">
      <Navbar fluid={true} rounded={false} aria-label="Navegación principal">
        <Navbar.Brand href="#home">
          <img src={Logo} className="mr-3 h-6 sm:h-9" alt="Logo de Fredy Varón" />
          <span className="self-center whitespace-nowrap text-xl font-semibold dark:text-white">
            Fredy Varón
          </span>
        </Navbar.Brand>
        <div className="flex md:order-2 gap-2">
          <Button
            color="gray"
            onClick={() => setTheme(colorTheme)}
            aria-label={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
            title={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
          >
            {colorTheme === "dark" ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            )}
          </Button>
          <Navbar.Toggle aria-label="Abrir menú de navegación" />
        </div>
        <Navbar.Collapse>
          {navItems.map((item) => (
            <Navbar.Link key={item.to} as="div">
              <Link
                to={item.to}
                smooth
                duration={500}
                offset={-80}
                className="cursor-pointer block py-1"
                href={`#${item.to}`}
              >
                {item.label}
              </Link>
            </Navbar.Link>
          ))}
        </Navbar.Collapse>
      </Navbar>
    </header>
  );
}

export default Nav;
