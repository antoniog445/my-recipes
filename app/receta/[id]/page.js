// app/receta/[id]/page.js
"use client"
import { useEffect, useState } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/firebase/firebaseConfig';
import { NavBar } from '@/components/navBar';

export default function RecetaPage({ params }) { // Recibe 'params' como una prop
  const { id } = params; // Obtiene el ID directamente de params
  const [receta, setReceta] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      const fetchReceta = async () => {
        try {
          const docRef = doc(db, 'recipes', id);
          const docSnap = await getDoc(docRef);

          if (docSnap.exists()) {
            setReceta({ ...docSnap.data(), id: docSnap.id });
          } else {
            console.log('No se encontró la receta!');
          }
        } catch (error) {
          console.error('Error al obtener la receta:', error);
        } finally {
          setLoading(false);
        }
      };

      fetchReceta();
    }
  }, [id]);
              console.log(receta);


  if (loading) {
    return <p>Cargando receta...</p>;
  }

  if (!receta) {
    return <p>Receta no encontrada.</p>;
  }

  return (
    <div>
      <NavBar></NavBar>
      <div className='flex'>
      <section className='flex flex-col w-1/3'>
      <h1 className='font-bold'>{receta.titulo}</h1>
      <img className='h-[420px] max-w-[420px]' src={receta.imagenUrl} alt={receta.titulo} />
      <div className='flex space-x-4'>
      <p>Tiempo: {receta.tiempo}</p>
      <p>Dificultad: {receta.dificultad}</p>
      </div>
      <div>
        <h3>Utensilios</h3>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "10px" }}>
          {receta.utensilios && receta.utensilios.length > 0 ? (
            receta.utensilios.map((utensilio, index) => (
              <span
                key={index}
                style={{
                  backgroundColor: "#f0f0f0",
                  borderRadius: "20px",
                  padding: "5px 15px",
                  whiteSpace: "nowrap",
                  fontSize: "0.9rem",
                  fontWeight: "bold",
                  color: "#333",
                }}
              >
                {utensilio}
              </span>
            ))
          ) : (
            <p>No hay utensilios listados.</p>
          )}
        </div>
      </div>
      </section>
          <section className='w-2/3 p-4'>
            <h2 className='font-bold text-xl mb-4'>Pasos para la preparación</h2>
            <div className='grid grid-cols-2 gap-x-8 gap-y-4'>
              {receta.pasos && receta.pasos.length > 0 ? (
                receta.pasos.map((paso, index) => (
                  <div key={index} className='p-2 border-b border-gray-300'>
                    <span className='font-bold text-lg'>PASO {index + 1}:</span>
                    <p className='text-justify mt-1'>{paso}</p>
                  </div>
                ))
              ) : (
                <p>No hay pasos de preparación disponibles.</p>
              )}
            </div>
          </section>
      </div>
      </div>
  );
}