import React, { useState } from "react";
import Swal from "sweetalert2";

function Contacteme() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const sendEmail = async (e) => {
    e.preventDefault();
    const form = e.target;
    const accessKey = import.meta.env.VITE_APP_WEB3FORMS_KEY;

    if (!accessKey) {
      Swal.fire({
        icon: "error",
        title: "Configuración faltante",
        text: "Falta configurar la clave de Web3Forms. Agrega VITE_APP_WEB3FORMS_KEY en el archivo .env y reinicia el servidor.",
      });
      return;
    }

    setIsSubmitting(true);
    const formData = new FormData(form);
    formData.append("access_key", accessKey);
    formData.append("subject", "Nuevo mensaje desde el portafolio");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();

      if (data.success) {
        Swal.fire("Mensaje enviado", "Pronto estaré en contacto contigo.", "success");
        form.reset();
      } else {
        throw new Error(data.message || "Error al enviar");
      }
    } catch {
      Swal.fire({
        icon: "error",
        title: "No se pudo enviar el mensaje",
        text: "Intenta nuevamente o escríbeme directamente por correo o LinkedIn.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contactame" name="contactame" className="bg-white dark:bg-gray-900">
      <div className="py-16 px-4 mx-auto max-w-screen-md lg:py-20 lg:px-6">
        <h2 className="mb-4 text-4xl tracking-tight font-extrabold text-center text-gray-900 dark:text-white">
          Contáctame
        </h2>
        <p className="mb-10 text-center text-gray-600 dark:text-gray-400">
          ¿Quieres hablar sobre un proyecto, una vacante o una colaboración? Envíame un mensaje.
        </p>

        <form onSubmit={sendEmail} className="space-y-6" aria-label="Formulario de contacto">
          <div>
            <label htmlFor="name" className="block mb-2 text-sm font-medium text-gray-900 dark:text-gray-300">
              Nombre
            </label>
            <input
              type="text"
              id="name"
              autoComplete="name"
              className="block p-3 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
              placeholder="Tu nombre"
              name="name"
              required
            />
          </div>
          <div>
            <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-900 dark:text-gray-300">
              Correo electrónico
            </label>
            <input
              type="email"
              id="email"
              autoComplete="email"
              className="shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-3 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
              placeholder="nombre@correo.com"
              name="email"
              required
            />
          </div>
          <div>
            <label htmlFor="message" className="block mb-2 text-sm font-medium text-gray-900 dark:text-gray-300">
              Mensaje
            </label>
            <textarea
              id="message"
              rows="6"
              className="block p-3 w-full text-sm text-gray-900 bg-gray-50 rounded-lg shadow-sm border border-gray-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
              placeholder="Escribe tu mensaje..."
              name="message"
              required
            />
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="py-3 px-5 text-sm font-medium text-center bg-blue-700 text-white rounded-lg hover:bg-blue-800 focus-visible:outline-none disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Enviando..." : "Enviar mensaje"}
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contacteme;
