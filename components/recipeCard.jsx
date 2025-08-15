import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { db, auth } from '@/firebase/firebaseConfig';
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  query,
  where,
  getDocs,
} from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';

export default function RecipeCard({ receta }) {
  if (!receta) return <p>No se encontró receta.</p>;

  const { id, imagenUrl, titulo, tiempo, dificultad, descripcion } = receta;
  const [isHovered, setIsHovered] = useState(false);
  const [isLiked, setIsLiked] = useState(false); // Estado para el 'me gusta'
  const [currentUser, setCurrentUser] = useState(null); // Estado para el usuario

  // Efecto para escuchar el estado de autenticación y verificar si la receta tiene 'me gusta'
  useEffect(() => {
    // Escucha los cambios de autenticación
    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
    });

    // Si hay un usuario, comprueba si ya le dio 'me gusta' a la receta
    const checkLikedStatus = async () => {
      if (currentUser && id) {
        try {
          const likesRef = collection(db, 'likes');
          const q = query(
            likesRef,
            where('recipeId', '==', id),
            where('userId', '==', currentUser.uid)
          );
          const querySnapshot = await getDocs(q);
          setIsLiked(!querySnapshot.empty); // Si el snapshot no está vacío, la receta tiene 'me gusta'
        } catch (error) {
          console.error('Error al verificar el estado de "me gusta":', error);
        }
      }
    };

    checkLikedStatus();
    
    // Limpieza de suscripciones
    return () => {
      unsubscribeAuth();
    };
  }, [id, currentUser]);

  const handleLike = async (e) => {
    e.stopPropagation();
    if (!currentUser) {
      console.log('Debes iniciar sesión para dar "me gusta"');
      // Podrías mostrar un modal o redirigir a la página de login aquí
      return;
    }

    const likesRef = collection(db, 'likes');
    const q = query(
      likesRef,
      where('recipeId', '==', id),
      where('userId', '==', currentUser.uid)
    );

    try {
      const querySnapshot = await getDocs(q);

      if (isLiked) {
        // La receta ya tiene 'me gusta', así que la eliminamos
        querySnapshot.forEach(async (doc) => {
          await deleteDoc(doc.ref);
        });
        setIsLiked(false);
      } else {
        // La receta no tiene 'me gusta', así que la agregamos
        await addDoc(likesRef, {
          recipeId: id,
          userId: currentUser.uid,
          createdAt: new Date(),
        });
        setIsLiked(true);
      }
    } catch (error) {
      console.error('Error al manejar el "me gusta":', error);
    }
  };

  return (
    <Link href={`/receta/${id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          border: '1px solid #ddd',
          padding: '1rem',
          borderRadius: '10px',
          position: 'relative',
          cursor: 'pointer',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <img
          src={imagenUrl || 'defaultImage.jpg'}
          alt={titulo || 'Receta sin título'}
          style={{
            height: '200px',
            width: '100%',
            borderRadius: '10px',
          }}
        />
        
        <h3>{titulo || 'Título no disponible'}</h3>
        <div className="flex gap-*">
          <p>⏱ {tiempo || 'Tiempo no disponible'}</p>
          <p>{dificultad || 'Dificultad no disponible'}</p>
        </div>
        
        {/* Contenedor de la descripción (se muestra al hacer hover) */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0, 0, 0, 0.75)', // Fondo semitransparente
            color: 'white',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '1rem',
            boxSizing: 'border-box',
            opacity: isHovered ? 1 : 0, // Transición de opacidad
            transition: 'opacity 0.3s ease-in-out',
            pointerEvents: 'none',
            borderRadius: '10px',
          }}
        >
          <p>{descripcion || 'Descripción no disponible.'}</p>
        </div>

        {/* SVG del marcador */}
        <span
          onClick={handleLike}
          style={{
            position: 'absolute',
            top: '10px',
            right: '10px',
            cursor: 'pointer',
            zIndex: 10,
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            width="30"
            height="30"
            style={{
              fill: isLiked ? 'green' : 'transparent', // Relleno condicional basado en el estado
              stroke: 'black',
              strokeWidth: 2,
            }}
          >
            <path d="M18 2H6a2 2 0 0 0-2 2v18l8-4 8 4V4a2 2 0 0 0-2-2z" />
          </svg>
        </span>
      </div>
    </Link>
  );
}