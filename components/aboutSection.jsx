import React from "react";
import styles from "../app/styles/login.module.css"

export const AboutSection = () => {
  return(
<section id="about" className="h-screen w-full flex overflow-hidden">
  <article className="flex items-center justify-center  bg-[#f5e1ce]  text-center w-1/2">
    
    <div className="h-[350px] w-[200px] bg-red-600 cardPic">
      <img class="h-full w-full object-cover" src="chef-apuntes.jpg" alt="Descripción de la imagen">
      </img>
    </div>
    <div className="h-[400px] w-[280px] cardPic">
       <img class="h-full w-full object-cover" src="/fotografiando-sarten.jpg" alt="Descripción de la imagen">
      </img>
    </div>
    <div className="h-[350px] w-[200px] cardPic">
       <img class="h-full w-full object-cover object-[25%_center]" src="/hongo-de-vista-superior-con-mosarella-en-cuencos-tenedor-en-cuchara-de-madera-de-bloc-de-notas-de-mano-femenina-en-mesa-rojo-oscuro.jpg" alt="Descripción de la imagen">
      </img>
    </div>
    
  </article>
  <div className="flex flex-col items-center justify-center text-center w-1/2">
    <h2 className="text-4xl font-bold italic mb-4">Aprende cocinando, paso a paso</h2>
    <p className="max-w-xl text-lg text-gray-600 mb-8">
      Sigue recetas guiadas con pasos claros, tiempos y fotos. Cocina mientras aprendes.
    </p>
    <div className="flex gap-8">
      <div className="flex flex-col items-center bg-white">
        <p>Timer por paso</p>
      </div>
      <div className="flex flex-col items-center bg-white">
        <p>Seguimiento de progreso</p>
      </div>
      <div className="flex flex-col items-center bg-white">
        <p>Explicaciones visuales</p>
        </div>
      </div>
    </div>
  </section>
  );
}