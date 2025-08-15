import React from "react";
import styles from "../app/styles/login.module.css";
import Image from "next/image"; // Importa el componente Image de Next.js

export const TechsSection = () => {
  return (
    <section id="techs" className={`flex flex-col h-screen w-full items-center justify-center text-center`} >
      <h2 className="text-3xl font-bold mb-4">¿Que es Cook APP?</h2>
      <div className="max-w-2xl text-lg mb-8">
        <p>
          Somos CookApp, donde la pasión por la cocina cobra vida. En nuestra plataforma, puedes guardar tus recetas favoritas, conseguir logros al completar desafíos culinarios, publicar los resultados de tus creaciones y conectar con una comunidad de amantes de la gastronomía.
        </p>
        <p className="mt-2">
          ¡Únete a CookApp y lleva tus habilidades culinarias al siguiente nivel!
        </p>
      </div>

      <div className={`flex justify-center flex-wrap gap-8 ${styles.imgsContainer}`}>
        <div className="flex flex-col items-center">
          <Image
            src="https://upload.wikimedia.org/wikipedia/commons/d/d5/CSS3_logo_and_wordmark.svg"
            alt="CSS3 Logo"
            width={70}
            height={70}
          />
          <p className="text-sm mt-2 max-w-[150px]">
            Estilos y diseño de la interfaz de usuario. Animaciones y efectos visuales.
          </p>
        </div>

        <div className="flex flex-col items-center">
          <Image
            src="https://upload.wikimedia.org/wikipedia/commons/b/b6/Badge_js-strict.svg"
            alt="JavaScript Logo"
            width={70}
            height={70}
          />
          <p className="text-sm mt-2 max-w-[150px]">
            Lógica de la aplicación y manejo de la interactividad del usuario.
          </p>
        </div>

        <div className="flex flex-col items-center">
          <Image
            src="https://upload.wikimedia.org/wikipedia/commons/6/61/HTML5_logo_and_wordmark.svg"
            alt="HTML5 Logo"
            width={70}
            height={70}
          />
          <p className="text-sm mt-2 max-w-[150px]">
            Estructura de la página web. Contenido semántico de la aplicación.
          </p>
        </div>

        <div className="flex flex-col items-center">
          <Image
            src="https://upload.wikimedia.org/wikipedia/commons/c/cf/Firebase_icon.svg"
            alt="Firebase Logo"
            width={70}
            height={70}
          />
          <p className="text-sm mt-2 max-w-[150px]">
            Base de datos en tiempo real (Firestore). Autenticación de usuarios y almacenamiento de archivos.
          </p>
        </div>

        <div className="flex flex-col items-center">
          <Image
            src="https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg"
            alt="React Logo"
            width={70}
            height={70}
          />
          <p className="text-sm mt-2 max-w-[150px]">
            Creación de la interfaz de usuario con componentes reutilizables. Gestión del estado de la aplicación.
          </p>
        </div>
      </div>
    </section>
  );
};
